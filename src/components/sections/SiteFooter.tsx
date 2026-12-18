import { Link } from "@tanstack/react-router";

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Collection", href: "#collection" },
  { label: "Showcase", href: "#showcase" },
  { label: "Heritage", href: "#heritage" },
  { label: "Experience", href: "#experience" },
] as const;

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-16 bg-background">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-12 md:grid-cols-[1fr_auto] md:items-end md:px-12 md:py-16">
        <div>
          <Link to="/" className="inline-flex items-baseline gap-3" aria-label="Vantage Classics home">
            <span className="font-serif text-2xl italic text-foreground">Vantage</span>
            <span className="text-[9px] uppercase tracking-[0.35em] text-muted-foreground">
              Classics
            </span>
          </Link>
          <p className="mt-4 max-w-md text-xs leading-6 text-muted-foreground">
            A tribute to the machines, craft, and moments that stay with us.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 md:justify-end">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[9px] uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-6 py-5 text-[8px] uppercase tracking-[0.2em] text-muted-foreground/80 md:px-12">
          <span>© 2026 Vantage Classics</span>
          <span>Rediscover the classics</span>
        </div>
      </div>
    </footer>
  );
}