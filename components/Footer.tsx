"use client";

import { useState, type FormEvent, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { brand } from "@/lib/design-system";
import { customerSupport } from "@/lib/contact-data";
import {
  footerCompanyLinks,
  footerContact,
  footerCopy,
  footerExploreLinks,
  footerLegalLinks,
  footerSocialLinks,
} from "@/lib/footer-data";
import {
  goToManufacturingWithVideo,
  navigateToManufacturing,
} from "@/lib/manufacturing-video";
import { goToHomeSection, scrollToSection } from "@/lib/scroll-to-section";
import { BookDemoButton } from "@/components/BookDemoButton";
import { GetInTouchButton } from "@/components/GetInTouchButton";

function FooterNavLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const isRoute = href.startsWith("/");

  if (isExternal) {
    return (
      <a
        href={href}
        className="text-sm text-white/75 transition-colors hover:text-accent"
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {label}
      </a>
    );
  }

  return (
    <Link
      href={isRoute ? href : `/${href}`}
      onClick={onClick}
      className="text-sm text-white/75 transition-colors hover:text-accent"
    >
      {label}
    </Link>
  );
}

function SocialIcon({ id }: { id: string }) {
  const common = "h-5 w-5";
  switch (id) {
    case "linkedin":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      );
    case "instagram":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      );
    case "x":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
    case "facebook":
      return (
        <svg className={common} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );
    default:
      return null;
  }
}

export function Footer() {
  const pathname = usePathname();
  const [communityEmail, setCommunityEmail] = useState("");
  const [communityDone, setCommunityDone] = useState(false);
  const [communityError, setCommunityError] = useState<string | null>(null);

  const handleFooterLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === "/manufacturing") {
      e.preventDefault();
      if (pathname === "/manufacturing") {
        navigateToManufacturing();
      } else {
        goToManufacturingWithVideo();
      }
      return;
    }

    if (!href.startsWith("#")) return;
    e.preventDefault();
    if (pathname === "/") {
      scrollToSection(href);
    } else {
      goToHomeSection(href);
    }
  };

  const handleCommunitySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setCommunityError(null);
    const email = communityEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setCommunityError("Enter a valid email address.");
      return;
    }
    const subject = encodeURIComponent("Join Apex Sphere Community");
    const body = encodeURIComponent(
      `Please add me to the Apex Sphere community newsletter.\n\nEmail: ${email}`
    );
    window.location.href = `mailto:${customerSupport.email}?subject=${subject}&body=${body}`;
    setCommunityDone(true);
  };

  return (
    <footer className="border-t border-white/10 bg-navy-footer text-white">
      <div className="mx-auto max-w-container px-4 py-12 md:px-8 md:py-16 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,2fr)] lg:gap-14">
          <div className="max-w-md">
            <h2 className="font-display text-2xl uppercase tracking-wide text-white md:text-3xl">
              {footerCopy.communityTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {footerCopy.communityBody}
            </p>
            {communityDone ? (
              <p className="mt-5 text-sm font-medium text-accent" role="status">
                {footerCopy.communitySuccess}
              </p>
            ) : (
              <form
                onSubmit={handleCommunitySubmit}
                className="mt-5 flex flex-col gap-2 sm:flex-row"
                noValidate
              >
                <label htmlFor="footer-community-email" className="sr-only">
                  Email for community
                </label>
                <input
                  id="footer-community-email"
                  type="email"
                  required
                  value={communityEmail}
                  onChange={(e) => setCommunityEmail(e.target.value)}
                  placeholder={footerCopy.communityPlaceholder}
                  className="min-h-11 flex-1 rounded-full border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/45 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
                />
                <button
                  type="submit"
                  className="min-h-11 shrink-0 rounded-full bg-accent px-6 font-label text-sm font-bold text-white transition-colors hover:bg-accent-deep"
                >
                  {footerCopy.communitySubmit}
                </button>
              </form>
            )}
            {communityError && (
              <p className="mt-2 text-xs text-accent" role="alert">
                {communityError}
              </p>
            )}
          </div>

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            <div>
              <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5">
                {footerExploreLinks.map((link) => (
                  <li key={link.href}>
                    <FooterNavLink
                      href={link.href}
                      label={link.label}
                      onClick={(e) => handleFooterLinkClick(e, link.href)}
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Company
              </p>
              <ul className="mt-4 space-y-2.5">
                {footerCompanyLinks.map((link) =>
                  link.label === "Book a demo call" ? (
                    <li key={link.href}>
                      <BookDemoButton variant="link" />
                    </li>
                  ) : link.label === "Get in touch" ? (
                    <li key={link.href}>
                      <GetInTouchButton variant="link" />
                    </li>
                  ) : (
                    <li key={link.href}>
                      <FooterNavLink
                        href={link.href}
                        label={link.label}
                        onClick={
                          link.href.startsWith("#")
                            ? (e) => handleFooterLinkClick(e, link.href)
                            : undefined
                        }
                      />
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Contact
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li>
                  <a
                    href={`mailto:${footerContact.email}`}
                    className="transition-colors hover:text-accent"
                  >
                    {footerContact.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${footerContact.phoneTel}`}
                    className="transition-colors hover:text-accent"
                  >
                    {footerContact.phone}
                  </a>
                </li>
              </ul>
              <p className="mt-6 font-label text-xs font-bold uppercase tracking-[0.18em] text-accent">
                Follow us
              </p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {footerSocialLinks.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-[border-color,color,background] hover:border-accent hover:bg-accent/10 hover:text-accent"
                      aria-label={social.label}
                    >
                      <SocialIcon id={social.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <Link href="/#hero" className="flex items-center gap-3" onClick={(e) => handleFooterLinkClick(e, "#hero")}>
            <Image
              src={brand.logo}
              alt=""
              width={120}
              height={40}
              className="h-9 w-auto brightness-0 invert"
            />
            <span className="font-label text-xs text-white/50">{brand.taglineShort}</span>
          </Link>
          <div className="flex flex-wrap gap-4">
            {footerLegalLinks.map((link) => (
              <FooterNavLink key={link.label} href={link.href} label={link.label} />
            ))}
          </div>
          <p className="text-xs text-white/45">{footerCopy.rights}</p>
        </div>
      </div>
    </footer>
  );
}
