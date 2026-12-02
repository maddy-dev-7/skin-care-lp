"use client";

import { useState, type FormEvent } from "react";
import { CONTACT, EVENT } from "./content";
import { Accent, Container, Eyebrow, Heading } from "./ui";

const inputClass =
  "w-full border-0 border-b border-wine/25 bg-transparent px-0 py-3 text-base font-light text-ink outline-none transition-colors placeholder:text-taupe/50 focus:border-coral";
const labelClass = "block text-[10px] uppercase tracking-[0.28em] text-taupe";

function Choice({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-4 flex flex-wrap gap-3">
        {options.map((opt) => (
          <label
            key={opt}
            className="cursor-pointer rounded-full border border-wine/25 px-5 py-2 text-sm font-light text-wine transition-colors has-[:checked]:border-wine has-[:checked]:bg-wine has-[:checked]:text-ivory has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-coral"
          >
            <input type="radio" name={name} value={opt} className="sr-only" required />
            {opt}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Register() {
  const [sent, setSent] = useState(false);

  // TODO: connect to a real form backend (email service, Google Sheet, etc.)
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  return (
    <section id="register" className="scroll-mt-20 bg-sand py-20 lg:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-0">
        {/* Contact panel */}
        <div data-reveal className="flex flex-col bg-wine p-8 text-ivory sm:p-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-peach">Contact</p>
          <h2 className="mt-5 text-4xl font-light tracking-[-0.025em]">Reach Us</h2>

          <dl className="mt-10 space-y-7 text-sm font-light leading-relaxed">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] text-ivory/50">Studio</dt>
              <dd className="mt-2 text-ivory/90">{CONTACT.address}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] text-ivory/50">Phone</dt>
              <dd className="mt-2">
                <a href={CONTACT.tel} className="text-lg hover:text-peach">{CONTACT.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] text-ivory/50">Instagram</dt>
              <dd className="mt-2">
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-peach">
                  @dsmakeoverartistry
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex min-h-64 flex-1 overflow-hidden border border-ivory/15">
            <iframe
              title="Studio location on Google Maps"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&z=15&output=embed`}
              className="min-h-64 w-full flex-1 grayscale-[40%] sepia-[20%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Form */}
        <div className="bg-ivory p-8 sm:p-12 lg:p-16">
          <Eyebrow>Registration</Eyebrow>
          <Heading className="mt-6 text-3xl sm:text-4xl">
            Register for the <Accent>Workshop</Accent>
          </Heading>
          <p className="mt-4 font-light text-taupe">Fill in your details and we&apos;ll get back to you to confirm your seat.</p>

          {sent ? (
            <p role="status" className="mt-10 border border-coral/40 bg-sand p-8 text-lg font-light text-wine">
              Thank you! We&apos;ve received your details and will contact you shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
              <div>
                <label htmlFor="c-name" className={labelClass}>Full Name</label>
                <input id="c-name" name="name" required autoComplete="name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="c-email" className={labelClass}>Email</label>
                <input id="c-email" name="email" type="email" required autoComplete="email" className={inputClass} />
              </div>
              <div>
                <label htmlFor="c-phone" className={labelClass}>Mobile No.</label>
                <input id="c-phone" name="phone" type="tel" required autoComplete="tel" className={inputClass} />
              </div>
              <div>
                <label htmlFor="c-city" className={labelClass}>City</label>
                <input id="c-city" name="city" autoComplete="address-level2" className={inputClass} />
              </div>
              <div>
                <label htmlFor="c-workshop" className={labelClass}>Workshop</label>
                <select id="c-workshop" name="workshop" required defaultValue="" className={inputClass}>
                  <option value="" disabled>Select a workshop</option>
                  <option>{EVENT.title} — {EVENT.dates}</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-experience" className={labelClass}>Makeup Experience</label>
                <select id="c-experience" name="experience" required defaultValue="" className={inputClass}>
                  <option value="" disabled>Select your level</option>
                  <option>Beginner</option>
                  <option>Self-taught / Intermediate</option>
                  <option>Working Professional</option>
                </select>
              </div>
              <Choice name="kit" legend="Own makeup kit?" options={["Yes", "No"]} />
              <Choice name="certificate" legend="Need a certificate?" options={["Yes", "No"]} />
              <div className="sm:col-span-2">
                <label htmlFor="c-message" className={labelClass}>Message</label>
                <textarea id="c-message" name="message" rows={3} className={`${inputClass} resize-y`} />
              </div>
              <button
                type="submit"
                className="group inline-flex w-fit items-center gap-3 rounded-full bg-wine px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-wine-deep sm:col-span-2"
              >
                Send registration
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
