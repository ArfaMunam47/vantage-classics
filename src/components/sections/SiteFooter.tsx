import { Link } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, Check, Copy, X } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import footerClassicImage from "@/assets/images/footer_classic_rear_1797982262041.jpg";
import { RevealOnScroll } from "@/components/sections/RevealOnScroll";

interface NavItem {
  readonly label: string;
  readonly href?: string;
  readonly action?: "enquiry";
}

const EXPLORE_LINKS: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Our Collection", href: "#collection" },
  { label: "Heritage", href: "#heritage" },
  { label: "Experience", href: "#experience" },
];

const DISCOVER_LINKS: readonly NavItem[] = [
  { label: "Automotive Gallery", href: "#showcase" },
  { label: "Paint Configurator", href: "#paint-configurator" },
  { label: "FAQ", href: "#faq" },
];

const CONNECT_LINKS: readonly NavItem[] = [
  { label: "Contact", href: "#contact" },
  { label: "Enquiries", action: "enquiry" },
  { label: "Get in Touch", action: "enquiry" },
];

const ENQUIRY_TOPICS = [
  "General Enquiry",
  "Vehicle Viewing",
  "Specifications & Photographs",
  "International Enquiry",
] as const;

type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number];

export function SiteFooter() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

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

  const renderColumn = (heading: string, items: readonly NavItem[]) => (
    <div>
      <h3 className="text-[10px] font-medium uppercase tracking-[0.28em] text-silver/70">
        {heading}
      </h3>
      <ul className="mt-5 flex flex-col gap-3.5">
        {items.map((item) => (
          <li key={item.label}>
            {item.action === "enquiry" ? (
              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="group relative inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm text-foreground/80 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="h-px w-0 bg-silver/60 transition-[width] duration-300 group-hover:w-3 motion-reduce:transition-none"
                />
              </button>
            ) : (
              <a
                href={item.href}
                className="group relative inline-flex items-center whitespace-nowrap text-sm text-foreground/80 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
              >
                <span className="border-b border-transparent pb-0.5 transition-colors duration-200 group-hover:border-silver/45">
                  {item.label}
                </span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer
      id="contact"
      aria-label="Vantage Classics footer and contact"
      className="relative isolate scroll-mt-16 overflow-x-clip bg-[#000000] text-foreground"
    >
      {/* Seamless metallic divider bridging FAQ and Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.16) 50%, transparent 100%)",
        }}
      />

      {/* Restrained charcoal halo softly illuminating the upper brand layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 64% 32% at 50% 0%, rgba(205,212,224,0.055) 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto w-full max-w-[1440px] px-5 pt-20 sm:px-8 md:px-12 md:pt-28">
        {/* Layer 1: Commanding editorial brand identity */}
        <RevealOnScroll className="flex flex-col items-center text-center">
          <Link
            to="/"
            aria-label="Vantage Classics home"
            className="group inline-flex flex-col items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver focus-visible:ring-offset-4 focus-visible:ring-offset-black sm:flex-row sm:items-baseline sm:gap-6"
          >
            <span className="font-serif text-[clamp(3.35rem,9vw,7.4rem)] font-normal italic leading-[0.88] tracking-[0.01em] text-foreground transition-colors duration-300 group-hover:text-silver">
              Vantage
            </span>
            <span className="mt-2 text-[clamp(0.75rem,1.4vw,1rem)] font-light uppercase tracking-[0.48em] text-silver/80 sm:mt-0">
              Classics
            </span>
          </Link>

          <p className="mt-7 max-w-xl text-[10px] uppercase leading-[1.9] tracking-[0.3em] text-muted-foreground sm:text-[11px]">
            Preserving automotive heritage. Celebrating timeless engineering.
          </p>

          <div
            aria-hidden="true"
            className="mt-14 h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.11) 20%, rgba(255,255,255,0.11) 80%, transparent 100%)",
            }}
          />
        </RevealOnScroll>

        {/* Layers 2 & 4: Contact experience paired with structured navigation columns */}
        <RevealOnScroll className="mt-14 grid gap-14 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 xl:gap-24">
          {/* Layer 4: Refined contact invitation */}
          <div className="max-w-lg">
            <p className="text-[10px] uppercase tracking-[0.3em] text-silver/70">
              Private Correspondence
            </p>
            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3.15rem)] font-light uppercase leading-[1.06] tracking-[0.02em] text-foreground [text-wrap:balance]">
              Let&apos;s talk{" "}
              <span className="font-serif text-[1.12em] font-normal normal-case italic text-silver">
                classics.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-[1.75] text-muted-foreground sm:text-[15px]">
              Have a question about our collection? We&apos;d love to hear from you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setEnquiryOpen(true)}
                className="group inline-flex min-h-[46px] cursor-pointer items-center gap-3 rounded-full bg-foreground px-7 py-3 text-[10px] font-medium uppercase tracking-[0.26em] text-background transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-silver focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver focus-visible:ring-offset-2 focus-visible:ring-offset-black motion-reduce:transition-none"
              >
                <span>Contact Us</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#faq"
                className="inline-flex min-h-[46px] items-center px-2 text-[10px] uppercase tracking-[0.26em] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
              >
                Read the FAQ
              </a>
            </div>
          </div>

          {/* Layer 2: Clean three-column editorial navigation */}
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:justify-items-start lg:pt-2"
          >
            {renderColumn("Explore", EXPLORE_LINKS)}
            {renderColumn("Discover", DISCOVER_LINKS)}
            {renderColumn("Connect", CONNECT_LINKS)}
          </nav>
        </RevealOnScroll>
      </div>

      {/* Layer 3: Integrated cinematic classic automobile finale */}
      <RevealOnScroll className="relative mt-14 w-full sm:mt-16 md:mt-20">
        <div className="relative mx-auto max-w-[1600px] overflow-hidden">
          <div className="relative aspect-[16/9] max-h-[460px] w-full sm:aspect-[21/9]">
            {imageFailed ? (
              <div
                role="img"
                aria-label="Dark studio silhouette of a classic fastback rear profile"
                className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_62%_50%_at_50%_62%,rgba(195,120,74,0.09)_0%,rgba(18,20,26,0.38)_55%,transparent_100%)]"
              >
                <span className="font-serif text-xl italic text-foreground/45">
                  Est. 1968 — Vantage Classics
                </span>
              </div>
            ) : (
              <img
                src={footerClassicImage}
                alt="Classic dark charcoal-silver 1960s fastback coupe viewed from a low rear three-quarter angle with softly glowing vintage tail lamps"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover object-[50%_58%]"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 88% 82% at 50% 60%, #000 50%, rgba(0,0,0,0.42) 78%, transparent 100%)",
                  maskImage:
                    "radial-gradient(ellipse 88% 82% at 50% 60%, #000 50%, rgba(0,0,0,0.42) 78%, transparent 100%)",
                }}
              />
            )}

            {/* Layered dark scrims so vehicle emerges naturally without banner edges */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, #000000 0%, rgba(0,0,0,0.12) 28%, rgba(0,0,0,0.08) 68%, #000000 100%), linear-gradient(90deg, #000000 0%, transparent 16%, transparent 84%, #000000 100%)",
              }}
            />
          </div>
        </div>
      </RevealOnScroll>

      {/* Layer 5: Minimal understated bottom copyright bar */}
      <div className="border-t border-white/[0.08] bg-[#000000]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8 md:px-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground/85">
            <span>© 2026 Vantage Classics</span>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            <span>Rediscover the classics</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 text-silver/80 transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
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
