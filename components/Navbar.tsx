"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookDemoButton } from "@/components/BookDemoButton";
import { GetInTouchButton } from "@/components/GetInTouchButton";
import { navItems } from "@/lib/constants";
import { brand } from "@/lib/design-system";
import {
  goToManufacturingWithVideo,
  navigateToManufacturing,
} from "@/lib/manufacturing-video";
import { scrollToSection, goToHomeSection } from "@/lib/scroll-to-section";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function NavLink({
  href,
  label,
  onClick,
  className = "",
}: {
  href: string;
  label: string;
  onClick: (e: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative font-label text-sm font-bold text-black transition-colors hover:text-black ${className}`}
    >
      <motion.span
        className="relative inline-block"
        whileHover={reducedMotion ? undefined : { y: -1 }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      >
        {label}
      </motion.span>
      <motion.span
        className="absolute -bottom-1 left-0 h-0.5 w-full origin-left rounded-full bg-accent"
        initial={{ scaleX: 0 }}
        whileHover={reducedMotion ? undefined : { scaleX: 1 }}
        transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
        aria-hidden
      />
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    setMenuOpen(false);

    if (href === "/manufacturing") {
      e.preventDefault();
      setMenuOpen(false);
      if (pathname === "/manufacturing") {
        navigateToManufacturing();
      } else {
        goToManufacturingWithVideo();
      }
      return;
    }

    if (pathname === "/") {
      scrollToSection(href);
    } else if (href.startsWith("#")) {
      goToHomeSection(href);
    }
  };

  return (
    <motion.header
      initial={reducedMotion ? false : { y: -100, opacity: 0 }}
      animate={mounted ? { y: 0, opacity: 1 } : undefined}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-[box-shadow,border-color,background] duration-500 ${
        scrolled
          ? "border-border shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)]"
          : "border-transparent shadow-none"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-container items-center justify-between gap-4 px-4 md:h-20 md:px-8 lg:px-12"
        aria-label="Main navigation"
      >
        <motion.div
          whileHover={reducedMotion ? undefined : { scale: 1.03 }}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
        >
          <Link
            href="/#hero"
            className="group/logo relative flex shrink-0 items-center rounded-lg py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={(e) => handleNavClick(e, "#hero")}
            aria-label={`${brand.name} — ${brand.taglineShort}`}
          >
            <span
              className="pointer-events-none absolute inset-0 -inset-x-1 rounded-lg opacity-0 blur-xl transition-opacity duration-300 group-hover/logo:opacity-100"
              style={{
                background:
                  "radial-gradient(circle, rgba(249, 115, 22, 0.65) 0%, rgba(251, 146, 60, 0.35) 45%, transparent 70%)",
              }}
              aria-hidden
            />
            <Image
              src={brand.logo}
              alt=""
              width={280}
              height={280}
              priority
              quality={100}
              unoptimized
              className="relative h-11 w-auto object-contain object-left transition-[filter] duration-300 group-hover/logo:[filter:drop-shadow(0_0_6px_#FF6B00)_drop-shadow(0_0_14px_#F97316)_drop-shadow(0_0_28px_rgba(249,115,22,0.9))_drop-shadow(0_0_42px_rgba(251,146,60,0.55))] md:h-[3.25rem]"
            />
          </Link>
        </motion.div>

        <motion.ul
          className="hidden items-center gap-6 lg:flex xl:gap-8"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={mounted ? { opacity: 1 } : undefined}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {navItems.map((item, index) => (
            <motion.li
              key={item.href}
              initial={reducedMotion ? false : { opacity: 0, y: -8 }}
              animate={mounted ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.4, delay: 0.2 + index * 0.06 }}
            >
              <NavLink
                href={item.href}
                label={item.label}
                onClick={(e) => handleNavClick(e, item.href)}
              />
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={mounted ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="hidden items-center gap-2 lg:flex"
        >
          <BookDemoButton onNavigate={() => setMenuOpen(false)} />
          <GetInTouchButton onNavigate={() => setMenuOpen(false)} />
        </motion.div>

        <motion.button
          type="button"
          className="group/menu flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-border text-black transition-[border-color,box-shadow,color] duration-300 hover:border-accent/60 hover:text-accent-deep hover:shadow-[0_0_12px_rgba(249,115,22,0.85),0_0_24px_rgba(251,146,60,0.5),inset_0_0_12px_rgba(249,115,22,0.15)] lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
          whileTap={reducedMotion ? undefined : { scale: 0.92 }}
        >
          <span className="sr-only">Menu</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden
            className="transition-[transform,filter] duration-300 group-hover/menu:[filter:drop-shadow(0_0_4px_#F97316)_drop-shadow(0_0_10px_rgba(249,115,22,0.9))]"
            style={{ transform: menuOpen ? "rotate(90deg)" : "rotate(0deg)" }}
          >
            {menuOpen ? (
              <path
                d="M4 4l12 12M16 4L4 16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="transition-colors duration-300 group-hover/menu:stroke-[#F97316]"
              />
            ) : (
              <path
                d="M3 6h14M3 10h14M3 14h14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="transition-colors duration-300 group-hover/menu:stroke-[#F97316]"
              />
            )}
          </svg>
        </motion.button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={reducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden border-t border-border bg-white lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <motion.ul
              className="flex flex-col gap-1 px-4 py-4"
              initial={reducedMotion ? false : "hidden"}
              animate={reducedMotion ? undefined : "show"}
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06 } },
              }}
            >
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: -12 },
                  show: { opacity: 1, x: 0 },
                }}
              >
                <Link
                  href="/#hero"
                  className="block min-h-11 py-3 font-label text-base font-bold text-black"
                  onClick={(e) => handleNavClick(e, "#hero")}
                >
                  Home
                </Link>
              </motion.li>
              {navItems.map((item) => (
                <motion.li
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, x: -12 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    href={item.href}
                    className="block min-h-11 py-3 font-label text-base font-bold text-black transition-colors hover:text-accent-deep"
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  show: { opacity: 1, y: 0 },
                }}
                className="mt-2 flex flex-col gap-2"
              >
                <BookDemoButton
                  className="w-full"
                  onNavigate={() => setMenuOpen(false)}
                />
                <GetInTouchButton
                  className="w-full justify-center"
                  onNavigate={() => setMenuOpen(false)}
                />
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
