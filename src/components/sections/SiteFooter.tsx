import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUp, Check, Copy, X } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import footerClassicRear from "@/assets/images/footer_classic_rear_1797982262041.jpg";

const ENQUIRY_TOPICS = [
  "General Enquiry",
  "Vehicle Viewing",
  "Specifications & Photographs",
  "International Enquiry",
] as const;

type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number];

interface NavLinkItem {
  readonly label: string;
  readonly href?: string;
  readonly enquiryTopic?: EnquiryTopic;
  readonly socialName?: string;
}

interface NavColumn {
  readonly title: string;
  readonly ariaLabel: string;
  readonly links: readonly NavLinkItem[];
}

const FOOTER_COLUMNS: readonly NavColumn[] = [
  {
    title: "Collection",
    ariaLabel: "Collection links",
    links: [
      { label: "Our Collection", href: "#complete-archive" },
      { label: "Popular Cars", href: "#our-collection" },
      { label: "Featured Vehicles", href: "#collection" },
    ],
  },
  {
    title: "Services",
    ariaLabel: "Services links",
    links: [
      { label: "Vehicle Acquisition", enquiryTopic: "General Enquiry" },
      { label: "Private Viewing", enquiryTopic: "Vehicle Viewing" },
      { label: "Automotive Consultancy", enquiryTopic: "Specifications & Photographs" },
    ],
  },
  {
    title: "The Archive",
    ariaLabel: "The Archive links",
    links: [
      { label: "Our Heritage", href: "#heritage" },
      { label: "Automotive Legacy", href: "#heritage" },
      { label: "Our Story", href: "#heritage" },
    ],
  },
  {
    title: "Support",
    ariaLabel: "Support links",
    links: [
      { label: "Frequently Asked Questions", href: "#faq" },
      { label: "Contact Us", href: "#contact" },
      { label: "Enquiries", enquiryTopic: "General Enquiry" },
    ],
  },
  {
    title: "Connect",
    ariaLabel: "Social links",
    links: [
      { label: "Instagram", socialName: "Instagram profile coming soon." },
      { label: "Facebook", socialName: "Facebook page coming soon." },
      { label: "YouTube", socialName: "YouTube channel coming soon." },
    ],
  },
];

function VantageMonogram() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-12 w-12 shrink-0"
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer chamfered octagonal emblem frame */}
      <polygon
        points="20,3 44,3 61,20 61,44 44,61 20,61 3,44 3,20"
        stroke="rgba(200,181,148,0.52)"
        strokeWidth="1"
      />
      {/* Fine inner hairline frame */}
      <polygon
        points="22,7 42,7 57,22 57,42 42,57 22,57 7,42 7,22"
        stroke="rgba(242,237,228,0.16)"
        strokeWidth="0.7"
      />
      {/* Refined top & bottom registration ticks */}
      <line x1="32" y1="3" x2="32" y2="7" stroke="rgba(200,181,148,0.75)" strokeWidth="0.9" />
      <line x1="32" y1="57" x2="32" y2="61" stroke="rgba(200,181,148,0.75)" strokeWidth="0.9" />
      {/* Interlocked serif VC monogram */}
      <text
        x="26.5"
        y="40.5"
        textAnchor="middle"
        fill="#f2ede4"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="24"
        fontStyle="italic"
        fontWeight="400"
      >
        V
      </text>
      <text
        x="38.5"
        y="41.5"
        textAnchor="middle"
        fill="#c8b594"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="23"
        fontWeight="400"
      >
        C
      </text>
    </svg>
  );
}

export function SiteFooter() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState<string | null>(null);
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<EnquiryTopic>(ENQUIRY_TOPICS[0]);
  const [vehicle, setVehicle] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [briefReady, setBriefReady] = useState(false);

  useEffect(() => {
    if (!enquiryOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setEnquiryOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enquiryOpen]);

  useEffect(() => {
    if (!socialNotice) return;
    const timer = window.setTimeout(() => setSocialNotice(null), 3200);
    return () => window.clearTimeout(timer);
  }, [socialNotice]);

  const openEnquiry = (nextTopic?: EnquiryTopic) => {
    if (nextTopic) {
      setTopic(nextTopic);
    }
    setEnquiryOpen(true);
  };

  const handleNewsletterSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterError("Please enter a valid email address.");
      setNewsletterSubmitted(false);
      return;
    }
    setNewsletterError(null);
    setNewsletterSubmitted(true);
    setNewsletterEmail("");
  };

  const buildBrief = () => {
    const lines = [
      "Vantage Classics Enquiry",
      `Topic: ${topic}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      ...(vehicle.trim() ? [`Vehicle of Interest: ${vehicle.trim()}`] : []),
      ...(message.trim() ? [`Message: ${message.trim()}`] : []),
    ];
    return lines.join("\n");
  };

  const handlePrepareBrief = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setFormError("Please enter your name.");
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setFormError(null);
    setBriefReady(true);

    try {
      await navigator.clipboard.writeText(buildBrief());
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2600);
    } catch {
      setCopiedBrief(false);
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBrief());
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2600);
    } catch {
      setCopiedBrief(false);
    }
  };

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const linkClassName =
    "inline-flex min-h-[30px] items-center text-[13px] font-normal leading-snug text-[#a5aab3] transition-colors duration-200 hover:text-[#f2ede4] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8b594]/70";

  return (
    <footer
      id="contact"
      aria-label="Vantage Classics footer"
      className="relative scroll-mt-16 overflow-x-clip bg-[#000000] text-[#f2ede4]"
    >
      {/* Top editorial hairline divider with restrained champagne glint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.14) 24%, rgba(200,181,148,0.42) 50%, rgba(255,255,255,0.14) 76%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8 md:pt-20 md:pb-12 lg:px-12 lg:pt-24">
        {/* SECTION 1: Cinematic Editorial Newsletter Band */}
        <div className="grid grid-cols-1 gap-10 pb-14 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-14 lg:pb-20">
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-[#c8b594]/65" />
              <p className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#c8b594]">
                Private Dispatch
              </p>
            </div>

            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-normal leading-[1.08] tracking-[0.01em] text-[#f2ede4] [text-wrap:balance]">
              Join the <span className="italic text-[#d9ccb4]">Vantage Classics</span> archive.
            </h2>

            <p className="mt-4 max-w-md text-[14px] leading-[1.72] text-[#9ea3ad]">
              Receive quiet seasonal notes highlighting newly documented automobiles, studio
              monographs, and private viewing invitations.
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="mt-8 max-w-md"
              aria-label="Archive newsletter subscription"
            >
              <div className="flex flex-col gap-3 border-b border-white/18 pb-2.5 transition-colors duration-300 focus-within:border-[#c8b594]/70 sm:flex-row sm:items-center sm:gap-4">
                <label htmlFor="vc-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="vc-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(event) => {
                    setNewsletterEmail(event.target.value);
                    if (newsletterError) setNewsletterError(null);
                    if (newsletterSubmitted) setNewsletterSubmitted(false);
                  }}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  className="h-10 min-w-0 flex-1 bg-transparent text-[13.5px] text-[#f2ede4] placeholder:text-[#757a84] focus:outline-none"
                />
                <button
                  type="submit"
                  className="group/sub inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#c8b594]/42 bg-white/[0.025] px-5 py-2 text-[10px] font-medium uppercase tracking-[0.26em] text-[#f2ede4] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#c8b594]/80 hover:bg-[#c8b594]/[0.1] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8b594] motion-reduce:transition-none"
                >
                  <span>Subscribe</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#c8b594] transition-transform duration-300 group-hover/sub:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden="true"
                  />
                </button>
              </div>

              {newsletterError && (
                <p role="alert" className="mt-2.5 text-[12px] text-[#d9a27b]">
                  {newsletterError}
                </p>
              )}

              {newsletterSubmitted && (
                <p role="status" aria-live="polite" className="mt-2.5 text-[12px] text-[#c8b594]">
                  Thank you — your interest has been noted for this archive preview (no email is
                  sent externally).
                </p>
              )}
            </form>
          </div>

          {/* Right visual: cinematic vintage automobile seamlessly blended into #000000 */}
          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto">
            {imageError ? (
              <div
                aria-hidden="true"
                className="flex aspect-[16/9] w-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(200,181,148,0.06),transparent_72%)]"
              >
                <span className="font-serif text-lg italic text-[#f2ede4]/40">
                  Vantage Classics
                </span>
              </div>
            ) : (
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={footerClassicRear}
                  alt="Rear three-quarter studio view of a classic dark grey Mustang Fastback with illuminated taillights"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="h-full w-full scale-[1.06] object-cover object-[52%_54%] brightness-[0.94] contrast-[1.08] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.08] motion-reduce:transition-none"
                  style={{ mixBlendMode: "lighten" }}
                />
                {/* Soft edge feathering so the photograph dissolves seamlessly into #000000 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 76% 74% at 52% 52%, transparent 38%, rgba(0,0,0,0.74) 78%, #000000 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#000000] via-transparent to-[#000000]/80"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#000000]/75 via-transparent to-[#000000]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Fine graphite-grey horizontal separator */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-white/[0.06] via-white/[0.14] to-white/[0.06]"
        />

        {/* SECTION 2: Signature Brand Identity & 5 Divided Navigation Columns */}
        <div className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-[minmax(250px,0.92fr)_minmax(0,2.25fr)] lg:items-start lg:gap-12 lg:py-16 xl:gap-16">
          {/* Left: VC Monogram + Vantage Classics Brand Signature */}
          <div className="max-w-[300px]">
            <Link
              to="/"
              aria-label="Vantage Classics home"
              className="group inline-flex items-center gap-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8b594]/70"
            >
              <VantageMonogram />
              <div className="flex flex-col">
                <span className="font-sans text-[15px] font-medium uppercase tracking-[0.24em] text-[#f2ede4] transition-colors duration-200 group-hover:text-[#d9ccb4] sm:text-[16px]">
                  Vantage Classics
                </span>
                <span className="mt-1 flex items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.34em] text-[#c8b594]">
                  <span aria-hidden="true" className="h-px w-4 bg-[#c8b594]/60" />
                  <span>EST. 1968</span>
                </span>
              </div>
            </Link>

            <p className="mt-6 font-serif text-[16px] leading-[1.6] italic text-[#d5cfc4]/88">
              Preserving automotive legends. Celebrating timeless engineering.
            </p>

            <p className="mt-4 text-[12px] leading-[1.7] text-[#8d929c]">
              An archival tribute to enduring coachbuilding, mechanical purity, and rare collector
              automobiles.
            </p>
          </div>

          {/* Right: Five aligned navigation columns separated by thin consistent graphite-grey lines */}
          <div className="grid grid-cols-1 divide-y divide-white/[0.1] sm:grid-cols-2 sm:divide-y-0 md:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-white/[0.1]">
            {FOOTER_COLUMNS.map((column, colIdx) => (
              <nav
                key={column.title}
                aria-label={column.ariaLabel}
                className={`min-w-0 py-6 first:pt-0 last:pb-0 sm:border-t sm:border-white/[0.1] sm:px-5 sm:py-6 sm:[&:nth-child(-n+2)]:border-t-0 sm:[&:nth-child(-n+2)]:pt-0 md:[&:nth-child(3)]:border-t-0 md:[&:nth-child(3)]:pt-0 lg:border-t-0 lg:px-5 lg:py-0 ${
                  colIdx === 0 ? "sm:pl-0 lg:pl-0" : ""
                } ${colIdx === FOOTER_COLUMNS.length - 1 ? "lg:pr-0" : ""}`}
              >
                <h3 className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#c8b594]/90">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <a href={item.href} className={linkClassName}>
                          {item.label}
                        </a>
                      ) : item.enquiryTopic ? (
                        <button
                          type="button"
                          onClick={() => openEnquiry(item.enquiryTopic)}
                          className={`${linkClassName} cursor-pointer text-left`}
                        >
                          {item.label}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSocialNotice(item.socialName ?? null)}
                          className={`${linkClassName} cursor-pointer text-left`}
                        >
                          {item.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>

                {column.title === "Connect" && socialNotice && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-3 text-[11px] leading-snug text-[#c8b594]/85"
                  >
                    {socialNotice}
                  </p>
                )}
              </nav>
            ))}
          </div>
        </div>

        {/* Fine graphite-grey horizontal separator above bottom bar */}
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-white/[0.06] via-white/[0.15] to-white/[0.06]"
        />

        {/* SECTION 3: Final Bottom Copyright & Credits Bar */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:items-center">
          <p className="text-[10.5px] font-normal uppercase tracking-[0.2em] text-[#9ea3ad] sm:justify-self-start">
            © 2026 VANTAGE CLASSICS. ALL RIGHTS RESERVED.
          </p>

          <p className="text-[10.5px] font-medium uppercase tracking-[0.24em] text-[#c8b594] sm:justify-self-center sm:text-center">
            DESIGNED BY <span className="text-[#f2ede4]">ARFA MUNAM</span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex cursor-pointer items-center gap-2.5 self-start text-[10px] font-normal uppercase tracking-[0.22em] text-[#8d929c] transition-colors duration-200 hover:text-[#f2ede4] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8b594]/70 sm:justify-self-end sm:self-auto"
          >
            <span>Back to top</span>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/16 bg-white/[0.02] transition-colors duration-300 group-hover:border-[#c8b594]/55 group-hover:bg-white/[0.05]"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#c8b594] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
            </span>
          </button>
        </div>
      </div>

      {/* Private enquiry brief composer dialog */}
      {enquiryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-enquiry-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setEnquiryOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-white/[0.14] bg-[rgba(12,13,17,0.94)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_32px_90px_rgba(0,0,0,0.92)] backdrop-blur-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-silver/70">
                  Vantage Classics
                </p>
                <h3
                  id="footer-enquiry-title"
                  className="mt-1.5 text-2xl font-light uppercase tracking-[0.02em] text-foreground"
                >
                  Prepare an{" "}
                  <span className="font-serif text-[1.1em] font-normal normal-case italic text-silver">
                    enquiry.
                  </span>
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close enquiry dialog"
                onClick={() => setEnquiryOpen(false)}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 text-muted-foreground transition-colors hover:border-white/35 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Compose your message below to generate a formatted enquiry brief ready to copy and
              share. This preview does not transmit messages directly.
            </p>

            <form onSubmit={handlePrepareBrief} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="vc-enquiry-name"
                    className="block text-[10px] uppercase tracking-[0.22em] text-silver/80"
                  >
                    Name
                  </label>
                  <input
                    id="vc-enquiry-name"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    autoComplete="name"
                    className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 text-sm text-foreground placeholder:text-muted-foreground/55 focus:border-silver/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="vc-enquiry-email"
                    className="block text-[10px] uppercase tracking-[0.22em] text-silver/80"
                  >
                    Email
                  </label>
                  <input
                    id="vc-enquiry-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 text-sm text-foreground placeholder:text-muted-foreground/55 focus:border-silver/50 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="vc-enquiry-topic"
                    className="block text-[10px] uppercase tracking-[0.22em] text-silver/80"
                  >
                    Subject
                  </label>
                  <select
                    id="vc-enquiry-topic"
                    value={topic}
                    onChange={(event) => setTopic(event.target.value as EnquiryTopic)}
                    className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-[#0d0e12] px-3.5 text-sm text-foreground focus:border-silver/50 focus:outline-none"
                  >
                    {ENQUIRY_TOPICS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="vc-enquiry-vehicle"
                    className="block text-[10px] uppercase tracking-[0.22em] text-silver/80"
                  >
                    Vehicle (optional)
                  </label>
                  <input
                    id="vc-enquiry-vehicle"
                    type="text"
                    value={vehicle}
                    onChange={(event) => setVehicle(event.target.value)}
                    placeholder="e.g. 1968 Mustang Fastback"
                    className="mt-2 h-11 w-full rounded-xl border border-white/12 bg-white/[0.03] px-3.5 text-sm text-foreground placeholder:text-muted-foreground/55 focus:border-silver/50 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="vc-enquiry-message"
                  className="block text-[10px] uppercase tracking-[0.22em] text-silver/80"
                >
                  Message
                </label>
                <textarea
                  id="vc-enquiry-message"
                  rows={3}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Share any questions regarding specifications, photographs, or viewings."
                  className="mt-2 w-full resize-none rounded-xl border border-white/12 bg-white/[0.03] px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/55 focus:border-silver/50 focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs text-amber">
                  {formError}
                </p>
              )}

              {briefReady && !formError && (
                <p role="status" className="text-xs text-silver">
                  {copiedBrief
                    ? "Your enquiry brief has been copied to the clipboard."
                    : "Your enquiry brief is ready — use Copy Brief below."}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                {briefReady && (
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-white/18 bg-white/[0.05] px-5 py-2 text-[10px] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-silver/50 hover:bg-white/[0.1]"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-silver" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy Brief
                      </>
                    )}
                  </button>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-foreground px-6 py-2 text-[10px] font-medium uppercase tracking-[0.24em] text-background transition-colors hover:bg-silver focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                >
                  {briefReady ? "Update & Copy" : "Copy Enquiry Brief"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
}
