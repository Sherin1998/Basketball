"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { brand, colors, gradients } from "@/lib/design-system";
import {
  contactEmails,
  contactFormFields,
  contactPhones,
  contactSectionCopy,
  customerSupport,
  headquarters,
} from "@/lib/contact-data";
import {
  IconMail,
  IconMapPin,
  IconPhone,
} from "@/components/contact/ContactIcons";
import { ContactAccentBallCard } from "@/components/contact/ContactAccentBallCard";
import { ContactSupportPanel } from "@/components/contact/ContactSupportPanel";
import { RetailStoresGrid } from "@/components/contact/RetailStoresGrid";

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedQuery = query.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }
    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!trimmedQuery) {
      setError("Please describe your query.");
      return;
    }

    const subject = encodeURIComponent(
      `Apex Sphere inquiry from ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedQuery}`
    );
    window.location.href = `mailto:${customerSupport.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="scroll-mt-20 border-t border-border bg-white py-section outline-none md:scroll-mt-24 md:py-section-md lg:py-section-lg"
    >
      <div className="mx-auto max-w-container px-4 md:px-8 lg:px-12">
        <header className="max-w-3xl">
          <span className="inline-flex rounded-full border border-accent/25 bg-white px-3 py-1 font-label text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-accent-deep shadow-sm">
            {contactSectionCopy.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-4xl uppercase tracking-wide text-primary md:text-5xl lg:text-6xl">
            {contactSectionCopy.title}
          </h2>
          <div
            className="mt-5 h-1 w-14 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${colors.accent.DEFAULT}, ${colors.accent.deep})`,
            }}
            aria-hidden
          />
          <p className="mt-6 text-lg leading-relaxed text-secondary">
            {contactSectionCopy.intro}
          </p>
        </header>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="group relative overflow-hidden rounded-2xl border border-border shadow-[0_28px_64px_-32px_rgba(15,23,42,0.2)] md:rounded-3xl">
              <div className="relative aspect-[16/10] w-full md:aspect-[5/3]">
                <Image
                  src={headquarters.image.src}
                  alt={headquarters.image.alt}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority={false}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-footer/90 via-navy-footer/25 to-transparent"
                  aria-hidden
                />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="font-label text-[0.65rem] font-bold uppercase tracking-[0.22em] text-accent">
                    {contactSectionCopy.officeHeading}
                  </p>
                  <h3 className="mt-2 font-display text-2xl uppercase tracking-wide text-white md:text-3xl">
                    {headquarters.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/75">
                    {contactSectionCopy.officeSubtext}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-surface p-6 md:rounded-3xl md:p-8">
              <div className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                  <IconMapPin />
                </span>
                <div>
                  <h3 className="font-display text-lg uppercase tracking-wide text-primary">
                    Office location
                  </h3>
                  <address className="mt-2 not-italic text-sm leading-relaxed text-secondary">
                    {headquarters.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <p className="mt-2 text-sm text-secondary/90">
                    {headquarters.hours}
                  </p>
                  <a
                    href={headquarters.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 font-label text-xs font-bold uppercase tracking-[0.14em] text-accent-deep hover:underline"
                  >
                    Open in maps
                    <span aria-hidden>→</span>
                  </a>
                </div>
              </div>
            </div>

            <ContactAccentBallCard />
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="shrink-0 rounded-2xl border border-border bg-white p-6 shadow-sm md:rounded-3xl md:p-8">
              <h3 className="font-display text-xl uppercase tracking-wide text-primary">
                {contactSectionCopy.channelsHeading}
              </h3>
              <ul className="mt-6 space-y-5">
                {contactPhones.map((phone) => (
                  <li key={phone.id} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-deep">
                      <IconPhone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-label text-[0.65rem] font-bold uppercase tracking-[0.16em] text-secondary">
                        {phone.label}
                      </p>
                      <a
                        href={`tel:${phone.tel}`}
                        className="mt-1 block font-display text-xl uppercase tracking-wide text-primary hover:text-accent-deep"
                      >
                        {phone.display}
                      </a>
                      <p className="mt-0.5 text-xs text-secondary">
                        {phone.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid flex-1 gap-6 sm:grid-cols-2">
              <ContactSupportPanel className="h-full min-h-[18rem]" />

              <div className="flex h-full min-h-[18rem] flex-col rounded-2xl border border-border bg-white p-6 shadow-sm md:rounded-3xl md:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent-deep">
                    <IconMail />
                  </span>
                  <h3 className="font-display text-xl uppercase tracking-wide text-primary">
                    Email us
                  </h3>
                </div>
                <ul className="mt-5 flex-1 space-y-4">
                  {contactEmails.map((item) => (
                    <li key={item.id}>
                      <p className="font-label text-[0.65rem] font-bold uppercase tracking-[0.16em] text-secondary">
                        {item.label}
                      </p>
                      <a
                        href={`mailto:${item.address}`}
                        className="mt-1 block text-sm text-primary hover:text-accent-deep"
                      >
                        {item.address}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <RetailStoresGrid />

        <div className="relative mt-14 overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-white to-testimonials/10 p-6 md:rounded-3xl md:p-10">
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full opacity-60"
            style={{ background: gradients.heroBallGlow }}
            aria-hidden
          />
          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-primary">
                {contactSectionCopy.formHeading}
              </h3>
              <p className="mt-2 text-sm text-secondary">
                Prefer writing? We reply within one business day.
              </p>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-xl border border-success/30 bg-success/5 px-5 py-6"
                    role="status"
                  >
                    <p className="font-display text-lg uppercase text-primary">
                      {contactSectionCopy.successTitle}
                    </p>
                    <p className="mt-2 text-sm text-secondary">
                      {contactSectionCopy.successBody}
                    </p>
                    <a
                      href={`mailto:${customerSupport.email}`}
                      className="mt-4 inline-block text-sm font-semibold text-accent-deep hover:underline"
                    >
                      {customerSupport.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setQuery("");
                      }}
                      className="mt-4 block font-label text-xs font-bold uppercase tracking-[0.14em] text-primary hover:text-accent-deep"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-5"
                    noValidate
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={contactFormFields.name.id}
                          className="font-label text-xs font-bold uppercase tracking-[0.14em] text-primary"
                        >
                          {contactFormFields.name.label}
                        </label>
                        <input
                          id={contactFormFields.name.id}
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={contactFormFields.name.placeholder}
                          className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-primary focus:border-primary focus:ring-2 focus:ring-primary/15"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor={contactFormFields.email.id}
                          className="font-label text-xs font-bold uppercase tracking-[0.14em] text-primary"
                        >
                          {contactFormFields.email.label}
                        </label>
                        <input
                          id={contactFormFields.email.id}
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={contactFormFields.email.placeholder}
                          className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-primary focus:border-primary focus:ring-2 focus:ring-primary/15"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor={contactFormFields.query.id}
                        className="font-label text-xs font-bold uppercase tracking-[0.14em] text-primary"
                      >
                        {contactFormFields.query.label}
                      </label>
                      <textarea
                        id={contactFormFields.query.id}
                        name="query"
                        required
                        rows={4}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={contactFormFields.query.placeholder}
                        className="mt-2 w-full resize-y rounded-xl border border-border bg-white px-4 py-3 text-sm text-primary focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                    {error && (
                      <p className="text-sm text-accent-deep" role="alert">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-8 py-3 font-label text-sm font-bold text-white transition-colors hover:bg-navy-footer"
                    >
                      {contactSectionCopy.submitLabel}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            <aside className="relative rounded-2xl border border-border bg-white p-6 lg:mt-12">
              <p className="font-label text-xs font-bold uppercase tracking-[0.18em] text-accent-deep">
                Quick connect
              </p>
              <a
                href={`tel:${customerSupport.phoneTel}`}
                className="mt-4 flex items-center gap-3 font-display text-xl uppercase tracking-wide text-primary hover:text-accent-deep"
              >
                <IconPhone className="h-5 w-5 text-accent-deep" />
                {customerSupport.phoneDisplay}
              </a>
              <a
                href={`mailto:${customerSupport.email}`}
                className="mt-4 flex items-center gap-3 text-sm text-secondary hover:text-accent-deep"
              >
                <IconMail className="h-5 w-5 shrink-0 text-accent-deep" />
                {customerSupport.email}
              </a>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
