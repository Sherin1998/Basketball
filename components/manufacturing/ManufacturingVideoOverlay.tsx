"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  MANUFACTURING_FEATURE_VIDEO,
  manufacturingVideoCopy,
  type ManufacturingStep,
} from "@/lib/manufacturing-data";

type ManufacturingVideoOverlayProps = {
  open: boolean;
  step: ManufacturingStep;
  instantExit?: boolean;
  onClose: () => void;
  onScrollDismiss?: () => void;
};

const SCROLL_DISMISS_THRESHOLD = 12;

export function ManufacturingVideoOverlay({
  open,
  step,
  instantExit = false,
  onClose,
  onScrollDismiss,
}: ManufacturingVideoOverlayProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartY = useRef(0);
  const dismissedRef = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [needsTap, setNeedsTap] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const playVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return false;
    video.muted = true;
    video.playsInline = true;
    const attempt = video.play();
    if (attempt !== undefined) {
      void attempt
        .then(() => setNeedsTap(false))
        .catch(() => setNeedsTap(true));
    }
    return true;
  }, []);

  const dismissFromScroll = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    videoRef.current?.pause();
    (onScrollDismiss ?? onClose)();
  }, [onClose, onScrollDismiss]);

  useEffect(() => {
    if (!open) {
      dismissedRef.current = false;
      return;
    }
    setLoadError(false);
    setNeedsTap(false);
    dismissedRef.current = false;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > SCROLL_DISMISS_THRESHOLD) {
        e.preventDefault();
        dismissFromScroll();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0]?.clientY ?? 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY ?? 0;
      const delta = touchStartY.current - y;
      if (delta > 40) {
        e.preventDefault();
        dismissFromScroll();
      }
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    const timers = [80, 250, 600, 1200].map((ms) =>
      window.setTimeout(playVideo, ms)
    );

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      timers.forEach(window.clearTimeout);
      videoRef.current?.pause();
    };
  }, [open, onClose, playVideo, dismissFromScroll]);

  if (!mounted) return null;

  const exitTransition = instantExit
    ? { duration: 0 }
    : { duration: 0.2 };

  return createPortal(
    <AnimatePresence mode="sync">
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: instantExit ? 1 : 0 }}
          transition={exitTransition}
          role="dialog"
          aria-modal="true"
          aria-label={`Manufacturing video: ${step.title}`}
        >
          {loadError ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center text-white">
              <p className="font-display text-2xl uppercase">Video unavailable</p>
              <p className="max-w-md text-sm text-white/70">
                The file could not load in your browser. Open it directly or
                refresh the page.
              </p>
              <a
                href={MANUFACTURING_FEATURE_VIDEO}
                className="rounded-full bg-accent px-6 py-2.5 font-label text-sm font-bold text-white"
              >
                Open video file
              </a>
              <button
                type="button"
                onClick={onClose}
                className="font-label text-xs font-bold uppercase text-white/70"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                className="absolute inset-0 h-full w-full object-cover opacity-100"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                onLoadedData={playVideo}
                onCanPlay={playVideo}
                onError={() => setLoadError(true)}
                aria-label={`${step.title} manufacturing process video`}
              >
                <source
                  src={MANUFACTURING_FEATURE_VIDEO}
                  type="video/mp4"
                />
              </video>
              {needsTap && (
                <button
                  type="button"
                  onClick={playVideo}
                  className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent px-8 py-3 font-label text-sm font-bold uppercase text-white shadow-lg"
                >
                  Tap to play
                </button>
              )}
            </>
          )}

          <div className="absolute inset-x-0 top-0 z-10 flex items-start justify-end gap-4 p-4 md:p-6">
            <Link
              href={manufacturingVideoCopy.knowMoreHref}
              onClick={onClose}
              className="pointer-events-auto inline-flex min-h-11 items-center rounded-full bg-accent px-6 py-2.5 font-label text-sm font-bold uppercase tracking-wide text-white shadow-[0_0_24px_rgba(249,115,22,0.65)] hover:bg-accent-deep"
            >
              {manufacturingVideoCopy.knowMoreLabel}
            </Link>
          </div>

          <motion.div
            className="pointer-events-none absolute bottom-8 left-4 z-20 md:bottom-10 md:left-6"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          >
            <svg
              width="28"
              height="40"
              viewBox="0 0 28 40"
              fill="none"
              className="text-white/85"
              aria-hidden
            >
              <path
                d="M14 4v28M14 32l-8-8M14 32l8-8"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/85 via-black/50 to-transparent px-4 pb-8 pt-20 md:px-8 md:pb-10">
            <div className="w-full max-w-3xl text-center md:text-left md:pl-12">
              <p className="font-label text-[0.65rem] font-bold uppercase tracking-[0.2em] text-accent">
                {step.number > 0 ? `Step ${step.number}` : "Manufacturing"}
              </p>
              <h3 className="mt-1 font-display text-2xl uppercase tracking-wide text-white md:text-3xl">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-white/85 md:text-base">
                {step.description}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
