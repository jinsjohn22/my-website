import React, { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const links = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#aviation', label: 'Aviation' },
  { href: '#marine', label: 'Marine' },
  { href: '#logistics', label: 'Logistics' },
  { href: '#inquiry', label: 'Inquiry' },
];

function Wordmark() {
  return (
    <a href="#top" className="flex items-center gap-3 group">
      <span className="relative block h-8 w-8">
        <span className="absolute inset-0 rotate-45 border border-primary/70 transition-transform duration-300 group-hover:rotate-[135deg]" />
        <span className="absolute inset-[9px] bg-primary/80" />
      </span>
      <span className="leading-none">
        <span className="block font-display text-xl tracking-wide">Drift Wing</span>
        <span className="block text-[10px] uppercase tracking-[0.34em] text-muted-foreground">Parts Trading</span>
      </span>
    </a>
  );
}

export default function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'bg-background/85 backdrop-blur-md border-b border-border/70' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[90rem] items-center justify-between px-5 sm:px-8">
        <Wordmark />

        <nav className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#inquiry"
            className="inline-flex items-center gap-2 border border-primary/60 px-5 py-3 text-xs uppercase tracking-[0.2em] text-primary transition-all hover:bg-primary hover:text-primary-foreground active:translate-y-px"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
            Request a quote
          </a>
        </nav>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="#inquiry"
            className="inline-flex min-h-[44px] items-center border border-primary/60 px-4 text-[11px] uppercase tracking-[0.18em] text-primary"
          >
            Quote
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center border border-border text-foreground"
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/70 bg-background/95 px-5 pb-6 pt-2 lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[48px] items-center border-b border-border/50 text-sm uppercase tracking-[0.18em] text-muted-foreground"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
