"use client";

import { useState, type FormEvent } from "react";

const contact = {
  address:
    "5/28, Natesan Nagar 2nd St, Mahalakshmi Nagar, Azhakapuri Nagar, Ramapuram, Chennai, Tamil Nadu 600089",
  phones: ["074017 88799"],
  mapQuery: "DSmakeoverartistry, Chennai",
  socials: [{ label: "Instagram", href: "https://www.instagram.com/dsmakeoverartistry" }],
};

const inputClass =
  "w-full rounded-2xl border border-neutral-900/15 bg-white px-4 py-3 text-base outline-none transition-colors focus:border-neutral-900";
const labelClass = "mb-2 block text-sm text-neutral-700";

function SocialIcon({ label }: { label: string }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true } as const;
  if (label === "Instagram")
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </svg>
    );
  if (label === "Facebook")
    return (
      <svg {...common}>
        <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" />
    </svg>
  );
}

function RadioGroup({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="flex flex-wrap gap-3">
        {options.map((opt) => (
          <label
            key={opt}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-neutral-900/15 bg-white px-4 py-2 text-sm has-[:checked]:border-neutral-900 has-[:checked]:bg-neutral-900 has-[:checked]:text-white"
          >
            <input type="radio" name={name} value={opt} className="sr-only" required />
            {opt}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  // TODO: connect to a real form backend (email service, Google Sheet, etc.)
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <section id="register" className="py-16 text-neutral-900 md:py-24">
      <div className="mx-auto w-full max-w-[1920px] px-6 sm:px-10 lg:px-16 xl:px-28">
        <div className="grid gap-12 rounded-3xl bg-cream p-6 sm:p-10 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:p-16">
          {/* Left: contact details + map */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-sm uppercase tracking-[0.15em] text-neutral-600 sm:text-base">/ Contact</p>
              <h2 className="font-beautique mt-4 text-4xl leading-tight sm:text-5xl">Reach Us</h2>
            </div>

            <ul className="flex flex-col gap-4 text-base sm:text-lg">
              <li className="flex gap-3">
                <svg className="mt-1 shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                {contact.address}
              </li>
              <li className="flex gap-3">
                <svg className="mt-1 shrink-0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
                <span className="flex flex-wrap gap-x-2">
                  {contact.phones.map((p, i) => (
                    <span key={p}>
                      {i > 0 && "| "}
                      <a href={`tel:+91${p.replace(/\s/g, "").replace(/^0/, "")}`} className="hover:underline">{p}</a>
                    </span>
                  ))}
                </span>
              </li>
            </ul>

            <div className="flex gap-3">
              {contact.socials.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white transition-colors hover:bg-neutral-900 hover:text-white"
                >
                  <SocialIcon label={label} />
                </a>
              ))}
            </div>

            <div className="flex min-h-72 flex-1 overflow-hidden rounded-3xl bg-white">
              <iframe
                title="Studio location on Google Maps"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=15&output=embed`}
                className="min-h-72 w-full flex-1"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: registration form */}
          <div className="rounded-3xl bg-white/60 p-6 sm:p-10">
            <h3 className="font-beautique text-3xl leading-tight sm:text-4xl">Register for the Workshop</h3>
            <p className="mt-2 text-neutral-700">Fill in your details and we&apos;ll get back to you to confirm your seat.</p>

            {sent ? (
              <p role="status" className="mt-8 rounded-2xl bg-white p-6 text-lg">
                Thank you! We&apos;ve received your details and will contact you shortly.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>Full Name</label>
                  <input id="name" name="name" required autoComplete="name" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>Mobile No.</label>
                  <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="city" className={labelClass}>City</label>
                  <input id="city" name="city" autoComplete="address-level2" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="workshop" className={labelClass}>Workshop</label>
                  <select id="workshop" name="workshop" required defaultValue="" className={inputClass}>
                    <option value="" disabled>Select a workshop</option>
                    <option>Pulse Diagnosis Masterclass — May 6 &amp; 7, 2027</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="experience" className={labelClass}>Makeup Experience</label>
                  <select id="experience" name="experience" required defaultValue="" className={inputClass}>
                    <option value="" disabled>Select your level</option>
                    <option>Beginner</option>
                    <option>Self-taught / Intermediate</option>
                    <option>Working Professional</option>
                  </select>
                </div>
                <RadioGroup name="kit" legend="Do you have your own makeup kit?" options={["Yes", "No"]} />
                <RadioGroup name="certificate" legend="Need a certificate?" options={["Yes", "No"]} />
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelClass}>Message</label>
                  <textarea id="message" name="message" rows={4} className={`${inputClass} resize-y`} />
                </div>
                <button
                  type="submit"
                  className="group flex w-fit items-center gap-3 rounded-full bg-neutral-900 py-2 pl-6 pr-2 text-lg text-white transition-colors hover:bg-neutral-700 sm:col-span-2"
                >
                  Send
                  <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-neutral-900 transition-transform group-hover:rotate-45">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
