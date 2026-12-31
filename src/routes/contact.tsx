import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, Copy } from "lucide-react";
import { useState, type FormEvent } from "react";
import { VEHICLE_CATALOG } from "@/lib/vehicleCatalog";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Private Concierge & Enquiries — Vantage Classics" },
      {
        name: "description",
        content:
          "Connect with the Vantage Classics private acquisition desk for curated classics, consignments, salon viewings, and archival enquiries.",
      },
      { property: "og:title", content: "Private Concierge & Enquiries — Vantage Classics" },
      {
        property: "og:description",
        content:
          "Private acquisition desk, discreet consignments, and salon viewings by appointment.",
      },
    ],
  }),
});

const ENQUIRY_TOPICS = [
  "Private Acquisition",
  "Vehicle Consignment",
  "Bespoke Restoration",
  "Salon Viewing",
  "Archive & Press",
] as const;

type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number];

const CONTACT_METHODS = ["Email", "Telephone", "Private Viewing"] as const;
type ContactMethod = (typeof CONTACT_METHODS)[number];

interface FormErrors {
  name?: string | undefined;
  email?: string | undefined;
  message?: string | undefined;
}

interface SubmittedBrief {
  reference: string;
  topic: EnquiryTopic;
  name: string;
  email: string;
  phone: string;
  vehicle: string;
  method: ContactMethod;
  message: string;
}

function generateReference(): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  return `VC-2026-${random}`;
}

function ContactPage() {
  const [topic, setTopic] = useState<EnquiryTopic>("Private Acquisition");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [vehicle, setVehicle] = useState("General Archive Enquiry");
  const [method, setMethod] = useState<ContactMethod>("Email");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedBrief | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("concierge@vantageclassics.com");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyBrief = async () => {
    if (!submitted) return;
    const text = [
      `VANTAGE CLASSICS — PRIVATE ENQUIRY BRIEF`,
      `Reference: ${submitted.reference}`,
      `Purpose: ${submitted.topic}`,
      `Vehicle: ${submitted.vehicle}`,
      `Name: ${submitted.name}`,
      `Email: ${submitted.email}`,
      ...(submitted.phone ? [`Telephone: ${submitted.phone}`] : []),
      `Preferred Contact: ${submitted.method}`,
      `Message: ${submitted.message}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = "Please provide your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (trimmedMessage.length < 12) {
      nextErrors.message = "Please share a brief note regarding your enquiry.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      reference: generateReference(),
      topic,
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim(),
      vehicle,
      method,
      message: trimmedMessage,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setVehicle("General Archive Enquiry");
    setMethod("Email");
    setTopic("Private Acquisition");
    setErrors({});
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#000000] text-[#f5f3ee]">
      {/* Minimal Architectural Header */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#000000]/95">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-6 md:px-12">
          <Link
            to="/"
            className="group inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.26em] text-[#c9cbd1] transition-colors hover:text-white"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 text-[#c6a77a] transition-transform duration-200 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Archive</span>
          </Link>

          <Link
            to="/"
            className="hidden items-baseline gap-2.5 sm:flex"
            aria-label="Vantage Classics Home"
          >
            <span className="font-serif text-lg italic text-[#f5f3ee]">Vantage</span>
            <span className="text-[9.5px] uppercase tracking-[0.36em] text-[#8b8e96]">
              Classics
            </span>
          </Link>

          <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.26em] text-[#8b8e96]">
            Private Desk
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-6 py-14 md:px-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* LEFT COLUMN — EDITORIAL BRAND & CONCIERGE DESK */}
          <div className="lg:col-span-5 lg:pt-4">
            <p className="text-[10px] uppercase tracking-[0.34em] text-[#c6a77a]">
              Private Concierge <span className="mx-2 text-white/25">/</span> Est. 1968
            </p>
            <h1 className="mt-4 font-sans text-[clamp(2.5rem,5vw,4.35rem)] font-light uppercase leading-[1.02] tracking-[0.015em] text-[#f5f3ee]">
              Private{" "}
              <span className="block font-serif text-[1.08em] font-normal italic normal-case text-[#c7cbd3]">
                Enquiries
              </span>
            </h1>
            <p className="mt-6 max-w-md text-[14px] leading-[1.82] text-[#a6a9b1]">
              Whether sourcing a rare chassis, arranging a private viewing, or discussing a discreet
              consignment, our archive specialists respond directly and in complete confidence.
            </p>

            {/* Hairline Concierge Ledger */}
            <dl className="mt-12 divide-y divide-white/[0.09] border-y border-white/[0.09]">
              <div className="flex items-baseline justify-between gap-4 py-5">
                <dt className="text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]">
                  Direct Desk
                </dt>
                <dd className="text-right">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="group inline-flex cursor-pointer items-center gap-2 text-[13.5px] text-[#f5f3ee] transition-colors hover:text-[#c6a77a]"
                  >
                    <span>concierge@vantageclassics.com</span>
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-[#c6a77a]" aria-hidden="true" />
                    ) : (
                      <Copy
                        className="h-3 w-3 text-[#8b8e96] transition-colors group-hover:text-[#c6a77a]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <dt className="text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]">
                  Viewing Salon
                </dt>
                <dd className="text-right text-[13.5px] text-[#f5f3ee]">By Private Appointment</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <dt className="text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]">Hours</dt>
                <dd className="text-right text-[13.5px] text-[#f5f3ee] tabular-nums">
                  Mon – Sat · 09:00 – 18:00
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <dt className="text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]">
                  Response
                </dt>
                <dd className="text-right text-[13.5px] text-[#f5f3ee]">Within One Business Day</dd>
              </div>
            </dl>

            <blockquote className="mt-10 border-l border-[#c6a77a]/55 pl-5">
              <p className="font-serif text-[1.15rem] italic leading-[1.6] text-[#d6d4ce]">
                &ldquo;Every enduring automobile begins with a quiet conversation between
                custodians.&rdquo;
              </p>
              <footer className="mt-2 text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]">
                Vantage Classics Curatorial Desk
              </footer>
            </blockquote>
          </div>

          {/* RIGHT COLUMN — SCULPTURAL 2026 ENQUIRY FRAME (matching focused overhead 3D grey spotlight) */}
          <div className="lg:col-span-7">
            <div
              className="relative w-full rounded-[26px] p-[1px]"
              style={{
                background:
                  "radial-gradient(32% 64px at 50% 0%, rgba(242,245,250,0.92) 0%, rgba(188,194,204,0.5) 38%, rgba(78,82,90,0.26) 72%, rgba(44,47,52,0.32) 100%), linear-gradient(180deg, rgba(132,138,148,0.28) 0%, rgba(46,49,56,0.2) 42%, rgba(36,38,44,0.26) 100%)",
                boxShadow: "0 28px 80px rgba(0,0,0,0.96), 0 0 0 1px rgba(108,114,124,0.14)",
              }}
            >
              <div className="relative overflow-hidden rounded-[25px] bg-[#08090b] p-7 shadow-[inset_0_1px_0_rgba(232,237,245,0.28),inset_0_2px_8px_rgba(206,214,224,0.05),inset_0_-1px_0_rgba(68,72,80,0.2)] sm:p-10 lg:p-12">
                {/* Focused ceiling-spot filament */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-0 h-[2px] w-[30%] max-w-[240px] -translate-x-1/2"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(184,190,200,0.32) 22%, rgba(246,248,252,0.96) 50%, rgba(184,190,200,0.32) 78%, transparent 100%)",
                    boxShadow: "0 1px 6px rgba(226,232,240,0.38)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-0 h-20 w-[38%] max-w-[320px] -translate-x-1/2"
                  style={{
                    background:
                      "radial-gradient(ellipse 64% 100% at 50% 0%, rgba(222,228,236,0.14) 0%, rgba(154,160,172,0.04) 50%, transparent 82%)",
                  }}
                />

                {submitted ? (
                  <div className="relative z-10 py-6">
                    <div className="flex items-center justify-between gap-4 border-b border-white/[0.09] pb-6">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.32em] text-[#c6a77a]">
                          Brief Prepared
                        </p>
                        <h2 className="mt-2 font-serif text-3xl font-normal text-[#f5f3ee]">
                          Thank you, {submitted.name.split(" ")[0]}
                        </h2>
                      </div>
                      <span className="border border-[#c6a77a]/45 px-3 py-1.5 text-[10px] tabular-nums uppercase tracking-[0.22em] text-[#e5cfa6]">
                        {submitted.reference}
                      </span>
                    </div>

                    <p className="mt-5 text-[13.5px] leading-[1.75] text-[#a6a9b1]">
                      Your private enquiry dossier has been formatted and recorded in this session.
                      Copy the brief below to share directly with our desk at{" "}
                      <span className="text-[#f5f3ee]">concierge@vantageclassics.com</span>.
                    </p>

                    <dl className="mt-7 divide-y divide-white/[0.08] border-y border-white/[0.08] text-[13px]">
                      <div className="flex justify-between gap-4 py-3.5">
                        <dt className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                          Purpose
                        </dt>
                        <dd className="text-[#f5f3ee]">{submitted.topic}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3.5">
                        <dt className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                          Vehicle
                        </dt>
                        <dd className="text-right text-[#f5f3ee]">{submitted.vehicle}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3.5">
                        <dt className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                          Preferred Contact
                        </dt>
                        <dd className="text-[#f5f3ee]">{submitted.method}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-3.5">
                        <dt className="text-[9.5px] uppercase tracking-[0.24em] text-[#8b8e96]">
                          Email
                        </dt>
                        <dd className="text-[#f5f3ee]">{submitted.email}</dd>
                      </div>
                    </dl>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#c6a77a]/70 bg-[#c6a77a]/10 px-6 text-[10px] font-medium uppercase tracking-[0.26em] text-[#f5f3ee] transition-colors hover:bg-[#c6a77a]/20"
                      >
                        {copiedBrief ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#c6a77a]" aria-hidden="true" />
                            <span>Brief Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5 text-[#c6a77a]" aria-hidden="true" />
                            <span>Copy Enquiry Brief</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] cursor-pointer items-center border border-white/[0.14] px-6 text-[10px] uppercase tracking-[0.24em] text-[#c9cbd1] transition-colors hover:border-white/35 hover:text-white"
                      >
                        New Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-8">
                    <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] pb-5">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-[#8b8e96]">
                          Dossier Form
                        </p>
                        <h2 className="mt-1 font-serif text-[1.85rem] font-normal text-[#f5f3ee]">
                          Initiate a Conversation
                        </h2>
                      </div>
                      <span className="hidden text-[9.5px] uppercase tracking-[0.26em] text-[#c6a77a] sm:inline">
                        Confidential
                      </span>
                    </div>

                    {/* Topic Selector */}
                    <div>
                      <span className="block text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]">
                        01 · Nature of Enquiry
                      </span>
                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {ENQUIRY_TOPICS.map((item) => {
                          const active = topic === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setTopic(item)}
                              className={`cursor-pointer border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                                active
                                  ? "border-[#c6a77a]/80 bg-[#c6a77a]/12 text-[#f5f3ee]"
                                  : "border-white/[0.1] bg-transparent text-[#8b8e96] hover:border-white/25 hover:text-[#e2e0d9]"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name & Email */}
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]"
                        >
                          02 · Full Name <span className="text-[#c6a77a]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                          }}
                          placeholder="Julian Mercer"
                          className="mt-2.5 w-full border-b border-white/[0.16] bg-transparent pb-3 text-[14.5px] text-[#f5f3ee] placeholder:text-[#4e525a] transition-colors focus:border-[#c6a77a] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-2 text-[11px] text-[#e09f96]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]"
                        >
                          03 · Email Address <span className="text-[#c6a77a]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                          }}
                          placeholder="name@domain.com"
                          className="mt-2.5 w-full border-b border-white/[0.16] bg-transparent pb-3 text-[14.5px] text-[#f5f3ee] placeholder:text-[#4e525a] transition-colors focus:border-[#c6a77a] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-2 text-[11px] text-[#e09f96]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    {/* Telephone & Vehicle of Interest */}
                    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]"
                        >
                          04 · Telephone <span className="text-[#5d616b]">(Optional)</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+44 20 0000 0000"
                          className="mt-2.5 w-full border-b border-white/[0.16] bg-transparent pb-3 text-[14.5px] text-[#f5f3ee] placeholder:text-[#4e525a] tabular-nums transition-colors focus:border-[#c6a77a] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-vehicle"
                          className="block text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]"
                        >
                          05 · Vehicle of Interest
                        </label>
                        <select
                          id="contact-vehicle"
                          value={vehicle}
                          onChange={(e) => setVehicle(e.target.value)}
                          className="mt-2.5 w-full cursor-pointer border-b border-white/[0.16] bg-[#08090b] pb-3 text-[14.5px] text-[#f5f3ee] transition-colors focus:border-[#c6a77a] focus:outline-none"
                        >
                          <option value="General Archive Enquiry">General Archive Enquiry</option>
                          {VEHICLE_CATALOG.map((car) => {
                            const label = `${car.year} ${car.maker} ${car.displayModel}`;
                            return (
                              <option key={car.id} value={label}>
                                {label}
                              </option>
                            );
                          })}
                        </select>
                      </div>
                    </div>

                    {/* Preferred Contact Method */}
                    <div>
                      <span className="block text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]">
                        06 · Preferred Contact Method
                      </span>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {CONTACT_METHODS.map((item) => {
                          const active = method === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setMethod(item)}
                              className={`min-h-[40px] cursor-pointer border px-2 text-center text-[10px] uppercase tracking-[0.2em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a] ${
                                active
                                  ? "border-[#c6a77a]/75 bg-white/[0.04] text-[#f5f3ee]"
                                  : "border-white/[0.1] text-[#8b8e96] hover:border-white/25 hover:text-[#e2e0d9]"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[9.5px] uppercase tracking-[0.26em] text-[#8b8e96]"
                      >
                        07 · Message &amp; Notes <span className="text-[#c6a77a]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                        }}
                        placeholder="Share preferred viewing dates, specific chassis provenance questions, or consignment details..."
                        className="mt-2.5 w-full resize-none border-b border-white/[0.16] bg-transparent pb-3 text-[14px] leading-[1.7] text-[#f5f3ee] placeholder:text-[#4e525a] transition-colors focus:border-[#c6a77a] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-2 text-[11px] text-[#e09f96]">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit Row */}
                    <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
                      <p className="text-[11px] text-[#787c85]">
                        Discreet handling · Prepared directly as your private enquiry brief.
                      </p>
                      <button
                        type="submit"
                        className="group inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2.5 border border-[#c6a77a]/75 bg-[#c6a77a]/10 px-7 text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#f5f3ee] transition-colors hover:border-[#e5cfa6] hover:bg-[#c6a77a]/22 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c6a77a]"
                      >
                        <span>Submit Enquiry</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#c6a77a] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/[0.08] bg-[#000000]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-6 md:px-12">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#787c85]">
            Vantage Classics · Private Automotive Archive
          </span>
          <Link
            to="/"
            className="text-[10px] uppercase tracking-[0.24em] text-[#c9cbd1] transition-colors hover:text-[#c6a77a]"
          >
            Return to Homepage
          </Link>
        </div>
      </footer>
    </div>
  );
}
