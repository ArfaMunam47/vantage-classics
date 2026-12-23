import { Link } from "@tanstack/react-router";
import { ArrowUp, Check, Copy, X } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import footerClassicRear from "@/assets/images/footer_classic_rear_1797982262041.jpg";

const EXPLORE_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "Our Story", href: "#heritage" },
  { label: "Bespoke Experience", href: "#experience" },
] as const;

const ENQUIRY_TOPICS = [
  "General Enquiry",
  "Vehicle Viewing",
  "Specifications & Photographs",
  "International Enquiry",
] as const;

type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number];

export function SiteFooter() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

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
    "inline-flex min-h-[32px] items-center text-[13.5px] font-normal leading-snug text-foreground/68 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver/70";

  return (
    <footer
      id="contact"
      aria-label="Vantage Classics footer"
      className="relative scroll-mt-16 overflow-x-clip bg-[#000000] text-foreground"
    >
      {/* Subtle top hairline divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-8 sm:px-8 md:px-12 md:pt-18 md:pb-10 lg:pt-20">
        {/* Main horizontal layout: Brand | Navigation | Classic Car Photograph */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(210px,0.92fr)_minmax(0,1.65fr)_minmax(300px,1.25fr)] lg:items-center lg:gap-10 xl:gap-14">
          {/* Left side: Brand identity */}
          <div className="max-w-[290px]">
            <Link
              to="/"
              aria-label="Vantage Classics home"
              className="group inline-flex flex-col items-start focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver/70"
            >
              <span className="font-sans text-[15px] font-medium uppercase tracking-[0.22em] text-foreground transition-colors duration-200 group-hover:text-silver sm:text-base">
                Vantage Classics
              </span>
            </Link>
            <p className="mt-4 text-[13.5px] font-normal leading-[1.68] text-foreground/55">
              Curating iconic classic automobiles celebrated for enduring design, engineering
              integrity, and timeless presence.
            </p>
          </div>

          {/* Middle: Three compact navigation groups */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 sm:flex sm:items-start sm:justify-between sm:gap-8 lg:gap-10">
            <nav aria-label="Explore links" className="min-w-0">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-foreground/42">
                Explore
              </h2>
              <ul className="mt-4 space-y-1.5">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={`${linkClassName} whitespace-nowrap`}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Information links" className="min-w-0">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-foreground/42">
                Information
              </h2>
              <ul className="mt-4 space-y-1.5">
                <li>
                  <a href="#faq" className={linkClassName}>
                    Frequently Asked Questions
                  </a>
                </li>
                <li>
                  <a href="#contact" className={`${linkClassName} whitespace-nowrap`}>
                    Contact
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setEnquiryOpen(true)}
                    className={`${linkClassName} cursor-pointer whitespace-nowrap text-left`}
                  >
                    Enquiries
                  </button>
                </li>
              </ul>
            </nav>

            <div className="col-span-2 min-w-0 sm:col-span-1">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.16em] text-foreground/42">
                Connect
              </h2>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 sm:block sm:space-y-1.5">
                <li>
                  <button
                    type="button"
                    onClick={() => setSocialNotice("Instagram profile coming soon.")}
                    className={`${linkClassName} cursor-pointer whitespace-nowrap text-left`}
                  >
                    Instagram
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setSocialNotice("Facebook page coming soon.")}
                    className={`${linkClassName} cursor-pointer whitespace-nowrap text-left`}
                  >
                    Facebook
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setEnquiryOpen(true)}
                    className={`${linkClassName} cursor-pointer whitespace-nowrap text-left`}
                  >
                    Email
                  </button>
                </li>
              </ul>
              {socialNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-2.5 text-[11.5px] leading-snug text-silver/75"
                >
                  {socialNotice}
                </p>
              )}
            </div>
          </div>

          {/* Right side: Cinematic classic automobile photograph blended into pure black */}
          <div className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:ml-auto lg:max-w-[460px]">
            {imageError ? (
              <div
                aria-hidden="true"
                className="flex aspect-[16/9] w-full items-end justify-end rounded-sm bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_72%)] p-5"
              >
                <span className="text-[11px] uppercase tracking-[0.18em] text-foreground/35">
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
                  className="h-full w-full scale-[1.06] object-cover object-[52%_54%] brightness-[0.94] contrast-[1.08] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.09] motion-reduce:transition-none"
                />
                {/* Soft edge feathering so the photograph dissolves seamlessly into #000000 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 76% 74% at 52% 52%, transparent 38%, rgba(0,0,0,0.72) 78%, #000000 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#000000] via-transparent to-[#000000]/75"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#000000]/70 via-transparent to-[#000000]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-12">
          <p className="text-[11px] font-normal uppercase tracking-[0.16em] text-foreground/48">
            © 2026 Vantage Classics
          </p>

          <p className="hidden text-[11px] font-normal uppercase tracking-[0.2em] text-foreground/38 md:block">
            Rediscover the Classics
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex cursor-pointer items-center gap-3 self-start text-[11px] font-normal uppercase tracking-[0.16em] text-foreground/60 transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver/70 sm:self-auto"
          >
            <span>Back to top</span>
            <span
              aria-hidden="true"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-white/[0.02] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-silver/55 group-hover:bg-white/[0.06] motion-reduce:transition-none"
            >
              <ArrowUp className="h-3.5 w-3.5 text-foreground/75 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none" />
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
