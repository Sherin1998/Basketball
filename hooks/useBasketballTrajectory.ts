"use client";

import { useEffect, useRef, useState } from "react";
import {
  buildSegments,
  calibrateCourt,
  impactSquash,
  sampleSegment,
  typewriterProgressFromBounce,
  shadowFromProximity,
  type CourtCalibration,
  type MotionSample,
  type TrajectorySegment,
} from "@/lib/basketball-physics";

const IMPACT_MS = 100;
const BASE_ROTATION_SPEED = 0.14;

export interface BasketballMotionState {
  x: number;
  y: number;
  ballSize: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  shadowX: number;
  shadowY: number;
  shadowScaleX: number;
  shadowScaleY: number;
  shadowOpacity: number;
  wordProgress: [number, number, number];
  activeWordIndex: number;
  visible: boolean;
}

const INITIAL: BasketballMotionState = {
  x: 0,
  y: 0,
  ballSize: 140,
  scaleX: 1,
  scaleY: 1,
  rotation: 0,
  shadowX: 0,
  shadowY: 0,
  shadowScaleX: 1,
  shadowScaleY: 0.4,
  shadowOpacity: 0.2,
  wordProgress: [0, 0, 0],
  activeWordIndex: 0,
  visible: false,
};

export function useBasketballTrajectory(
  stageRef: React.RefObject<HTMLDivElement | null>,
  enabled: boolean
): BasketballMotionState {
  const [state, setState] = useState<BasketballMotionState>(INITIAL);
  const rotationRef = useRef(0);
  const segmentIndexRef = useRef(0);
  const segmentStartRef = useRef(0);
  const impactStartRef = useRef<number | null>(null);
  const calRef = useRef<CourtCalibration | null>(null);
  const segmentsRef = useRef<TrajectorySegment[]>([]);
  const wordProgressRef = useRef<[number, number, number]>([0, 0, 0]);

  useEffect(() => {
    if (!enabled) return;

    const stage = stageRef.current;
    if (!stage) return;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width < 50 || rect.height < 50) return null;
      const cal = calibrateCourt(rect.width, rect.height);
      calRef.current = cal;
      segmentsRef.current = buildSegments(cal);
      return cal;
    };

    const applyCalibration = () => {
      const c = measure();
      if (!c) return null;
      const seg = segmentsRef.current[0];
      if (seg) {
        const s = sampleSegment(seg, 0, c);
        rotationRef.current = 0;
        wordProgressRef.current = [0, 0, 0];
        setState({
          x: s.x,
          y: s.y,
          ballSize: c.ballSize,
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          shadowX: s.x,
          shadowY: c.floorY + 8,
          shadowScaleX: 1.1,
          shadowScaleY: 0.5,
          shadowOpacity: 0.28,
          wordProgress: [0, 0, 0],
          activeWordIndex: 0,
          visible: true,
        });
      }
      return c;
    };

    let cal = applyCalibration();
    const ro = new ResizeObserver(() => {
      cal = applyCalibration() ?? cal;
    });
    ro.observe(stage);

    let raf = 0;

    const tick = (now: number) => {
      if (!calRef.current || segmentsRef.current.length === 0) {
        raf = requestAnimationFrame(tick);
        return;
      }

      const segments = segmentsRef.current;
      const calibration = calRef.current;

      if (segmentStartRef.current === 0) {
        segmentStartRef.current = now;
      }

      const seg = segments[segmentIndexRef.current];
      const elapsed = now - segmentStartRef.current;
      let t = elapsed / seg.durationMs;

      let atImpact = false;
      let sample: MotionSample;

      if (t >= 1) {
        atImpact = true;
        impactStartRef.current = now;
        sample = sampleSegment(seg, 1, calibration, true);
        const nextIndex = (segmentIndexRef.current + 1) % segments.length;
        segmentIndexRef.current = nextIndex;
        segmentStartRef.current = now;
        wordProgressRef.current = [0, 0, 0];
      } else {
        sample = sampleSegment(seg, t, calibration, false);
      }

      const speed = Math.hypot(sample.vx, sample.vy);
      const direction = sample.vx >= 0 ? 1 : -1;
      rotationRef.current +=
        direction * (BASE_ROTATION_SPEED + (speed / 1200) * 0.25);

      let squash = { scaleX: 1, scaleY: 1 };
      if (impactStartRef.current !== null) {
        const impactT = (now - impactStartRef.current) / IMPACT_MS;
        if (impactT <= 1) {
          squash = impactSquash(impactT);
        } else {
          impactStartRef.current = null;
        }
      }

      const shadow = shadowFromProximity(sample.groundProximity);
      const wi = sample.wordIndex;

      const wp: [number, number, number] = [0, 0, 0];
      const tw = typewriterProgressFromBounce(sample.t, sample.groundProximity);
      if (atImpact) {
        wp[wi] = 1;
      } else {
        wp[wi] = tw;
      }

      wordProgressRef.current = wp;

      setState({
        x: sample.x,
        y: sample.y,
        ballSize: calibration.ballSize,
        scaleX: squash.scaleX,
        scaleY: squash.scaleY,
        rotation: rotationRef.current,
        shadowX: sample.x,
        shadowY: calibration.floorY + 8,
        shadowScaleX: shadow.scaleX,
        shadowScaleY: shadow.scaleY,
        shadowOpacity: shadow.opacity,
        wordProgress: wp,
        activeWordIndex: wi,
        visible: true,
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      segmentStartRef.current = 0;
      segmentIndexRef.current = 0;
      impactStartRef.current = null;
    };
  }, [enabled, stageRef]);

  return state;
}
