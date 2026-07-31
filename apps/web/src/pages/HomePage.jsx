import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Plane, Ship, Clock, ShieldCheck, Globe2, FileCheck2, Mail, MapPin, PhoneCall } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import InquiryForm from '@/components/InquiryForm';

const HERO = 'https://images.hostinger.com/8edf5dd2-63e7-4cb9-98bc-82b3738929dc.png';
const AVIATION = 'https://images.hostinger.com/16526a37-1dca-4622-8da2-41ed65c2a7a8.png';
const MARINE = 'https://images.hostinger.com/dfddd702-c15e-4858-aaaa-7d115ad1c116.png';
const WAREHOUSE = 'https://images.hostinger.com/e21f8682-c304-4aa6-bfc0-fea87eaab090.png';

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const ticker = [
  'AOG support 24/7',
  'EASA Form 1',
  'FAA 8130-3',
  'Class-approved marine spares',
  'OEM traceability',
  'Rotables & consumables',
  'Global freight forwarding',
  'Bonded warehousing',
];

const capabilities = [
  {
    icon: Clock,
    title: 'AOG & vessel-down response',
    body: 'Round-the-clock desk for grounded aircraft and immobilised vessels, with quotes issued in hours, not days.',
  },
  {
    icon: FileCheck2,
    title: 'Documented traceability',
    body: 'Every line item ships with certification and back-to-birth paperwork your auditors and class surveyors expect.',
  },
  {
    icon: Globe2,
    title: 'Multi-port distribution',
    body: 'Consolidated shipments through Dubai, Rotterdam and Singapore, cleared and delivered to your hangar or berth.',
  },
  {
    icon: ShieldCheck,
    title: 'Vetted supplier network',
    body: 'Direct relationships with OEMs, MROs and licensed surplus houses — no anonymous brokers in the chain.',
  },
];

const aviationParts = [
  ['Rotables', 'Actuators, valves, pumps, generators, APU components'],
  ['Engine & structures', 'Turbine blades, bearings, fasteners, panels and seals'],
  ['Avionics', 'Displays, transceivers, sensors, wiring and connectors'],
  ['Consumables', 'Filters, gaskets, O-rings, lubricants, hardware kits'],
];

const marineParts = [
  ['Propulsion', 'Propellers, shafts, couplings, thruster assemblies'],
  ['Engine room', 'Injectors, liners, pistons, turbochargers, heat exchangers'],
  ['Deck & hydraulics', 'Winch parts, valves, cylinders, mooring hardware'],
  ['Automation', 'Alarm panels, sensors, switchboards, spare PCBs'],
];

const process = [
  ['01', 'Request', 'Send part numbers, condition and quantity. We confirm receipt immediately.'],
  ['02', 'Source', 'Our desk canvasses vetted suppliers and verifies certification before quoting.'],
  ['03', 'Quote', 'You receive price, condition, lead time and paperwork scope in one document.'],
  ['04', 'Deliver', 'We handle export, packing and freight to your hangar, yard or port of call.'],
];

function SectionLabel({ children }) {
  return (
    <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.34em] text-primary">
      <span className="h-px w-8 bg-primary/60" />
      {children}
    </span>
  );
}

function PartsPanel({ id, eyebrow, title, copy, image, imageAlt, items, flip }) {
  return (
    <section id={id} className="relative border-t border-border/60 py-24 sm:py-32">
      <div
        className={`mx-auto grid max-w-[80rem] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 ${
          flip ? 'lg:[&>figure]:order-last' : ''
        }`}
      >
        <figure className="relative">
          <div className="absolute -inset-3 border border-border/60" aria-hidden="true" />
          <img src={image} alt={imageAlt} className="relative h-[320px] w-full object-cover sm:h-[440px]" loading="lazy" />
        </figure>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
        >
          <SectionLabel>{eyebrow}</SectionLabel>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{copy}</p>
          <dl className="mt-9 divide-y divide-border/70 border-y border-border/70">
            {items.map(([term, desc]) => (
              <div key={term} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-xs uppercase tracking-[0.2em] text-foreground">{term}</dt>
                <dd className="text-sm text-muted-foreground">{desc}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#inquiry"
            className="mt-8 inline-flex min-h-[44px] items-center border-b border-primary/70 pb-1 text-xs uppercase tracking-[0.22em] text-primary transition-colors hover:text-foreground"
          >
            Request availability
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div id="top" className="grain min-h-screen bg-background">
      <Helmet>
        <title>Drift Wing — Aviation &amp; Marine Spare Parts Trading</title>
        <meta
          name="description"
          content="Drift Wing sources and supplies certified aviation and marine spare parts worldwide — rotables, engine components, avionics and marine propulsion spares with full traceability."
        />
      </Helmet>

      <SiteNav />

      {/* Hero */}
      <section className="relative flex min-h-[100dvh] items-end overflow-hidden">
        <img src={HERO} alt="Aircraft turbine and ship propeller in a maintenance hangar" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        <div className="relative mx-auto w-full max-w-[90rem] px-5 pb-20 pt-32 sm:px-8 sm:pb-28">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-[11px] uppercase tracking-[0.4em] text-primary"
          >
            Aviation &amp; Marine Spare Parts Trading
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-4xl font-display text-[13vw] leading-[0.92] sm:text-6xl lg:text-7xl"
          >
            The part that keeps it
            <span className="italic text-primary"> moving</span>.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: 'easeOut' }}
            className="mt-7 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            Drift Wing sources, verifies and delivers certified spares for aircraft fleets and commercial vessels — from a
            single AOG rotable to a full dry-dock spares package.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#inquiry"
              className="inline-flex min-h-[52px] items-center bg-primary px-8 text-xs uppercase tracking-[0.24em] text-primary-foreground transition-transform active:scale-[0.98]"
            >
              Inquire about a part
            </a>
            <a
              href="#capabilities"
              className="inline-flex min-h-[52px] items-center border border-border px-8 text-xs uppercase tracking-[0.24em] text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              Our capabilities
            </a>
          </motion.div>
        </div>
      </section>

      {/* Ticker */}
      <div className="overflow-hidden border-y border-border/60 bg-secondary/30 py-4">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...ticker, ...ticker].map((item, i) => (
            <span key={`${item}-${i}`} className="flex items-center gap-10 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              {item}
              <span className="h-1 w-1 bg-primary/70" />
            </span>
          ))}
        </div>
      </div>

      {/* Capabilities */}
      <section id="capabilities" className="mx-auto max-w-[80rem] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel>Why Drift Wing</SectionLabel>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] sm:text-5xl">
              A trading desk built around downtime.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Fleets and operators lose money by the hour. We work as an extension of your procurement team, closing the gap
              between a part number and a delivered, documented component.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-y-8 border-t border-border/70 pt-8">
              {[
                ['2 h', 'Average quote turnaround'],
                ['3', 'Distribution hubs'],
                ['180+', 'Vetted suppliers'],
                ['24/7', 'Emergency desk'],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl text-primary">{value}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="divide-y divide-border/70">
            {capabilities.map((c, i) => (
              <motion.div
                key={c.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                variants={reveal}
                transition={{ delay: i * 0.05 }}
                className="flex gap-6 py-8 first:pt-0"
              >
                <c.icon className="mt-1 h-6 w-6 shrink-0 text-primary" strokeWidth={1.4} />
                <div>
                  <h3 className="text-lg tracking-tight text-foreground">{c.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PartsPanel
        id="aviation"
        eyebrow="Aviation division"
        title="Certified spares for commercial and business fleets."
        copy="Narrow-body, wide-body, regional and rotary platforms. We supply new, overhauled, serviceable and as-removed material with the certification package attached, sourced through OEM channels, MROs and licensed surplus stock."
        image={AVIATION}
        imageAlt="Aviation spare parts including turbine blades and avionics connectors on a black workbench"
        items={aviationParts}
      />

      <PartsPanel
        id="marine"
        eyebrow="Marine division"
        title="Engine room to deck, for vessels underway."
        copy="Spares for main and auxiliary engines, propulsion, hydraulics and automation across tankers, bulkers, container ships, offshore support and superyachts — delivered to port of call or dry dock on schedule."
        image={MARINE}
        imageAlt="Marine engine spare parts including a bronze propeller and diesel injectors on a steel table"
        items={marineParts}
        flip
      />

      {/* Logistics / process */}
      <section id="logistics" className="relative border-t border-border/60">
        <div className="relative">
          <img src={WAREHOUSE} alt="Drift Wing logistics warehouse with labelled crates and shelving" className="h-[380px] w-full object-cover sm:h-[460px]" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
          <div className="absolute inset-0 flex items-center">
            <div className="mx-auto w-full max-w-[80rem] px-5 sm:px-8">
              <SectionLabel>Logistics</SectionLabel>
              <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] sm:text-5xl">
                Bonded storage, export packing, door-to-berth freight.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
                Consolidation and hand-carry options, dangerous-goods handling and customs documentation prepared in-house so
                material clears the first time.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[80rem] px-5 py-20 sm:px-8 sm:py-24">
          <div className="grid gap-px bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([num, title, body]) => (
              <div key={num} className="bg-background p-7">
                <span className="font-display text-2xl text-primary">{num}</span>
                <h3 className="mt-4 text-sm uppercase tracking-[0.2em] text-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="border-t border-border/60 bg-secondary/20 py-24 sm:py-32">
        <div className="mx-auto grid max-w-[80rem] gap-14 px-5 sm:px-8 lg:grid-cols-[24rem_1fr] lg:gap-20">
          <div>
            <SectionLabel>Inquiry</SectionLabel>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] sm:text-5xl">Tell us what you need.</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Send a part number, a description or a full requisition list. Our sourcing desk replies with availability,
              condition, certification and lead time.
            </p>
            <ul className="mt-10 space-y-5 border-t border-border/70 pt-8 text-sm">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Mail className="mt-0.5 h-4 w-4 text-primary" strokeWidth={1.5} />
                <span>
                  <span className="block text-foreground">sales@driftwing.com</span>
                  Quotations &amp; general inquiries
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <PhoneCall className="mt-0.5 h-4 w-4 text-primary" strokeWidth={1.5} />
                <span>
                  <span className="block text-foreground">+971 4 555 0180</span>
                  AOG / vessel-down desk, 24 hours
                </span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 text-primary" strokeWidth={1.5} />
                <span>
                  <span className="block text-foreground">Dubai · Rotterdam · Singapore</span>
                  Regional sourcing and distribution
                </span>
              </li>
            </ul>
          </div>
          <InquiryForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-background py-14">
        <div className="mx-auto max-w-[80rem] px-5 sm:px-8">
          <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-display text-2xl">Drift Wing</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">
                Aviation and marine spare parts trading. Sourcing, certification and worldwide delivery.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-10 gap-y-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              <a href="#aviation" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
                <Plane className="h-3.5 w-3.5" strokeWidth={1.5} /> Aviation
              </a>
              <a href="#marine" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
                <Ship className="h-3.5 w-3.5" strokeWidth={1.5} /> Marine
              </a>
              <a href="#logistics" className="transition-colors hover:text-foreground">Logistics</a>
              <a href="#inquiry" className="transition-colors hover:text-foreground">Contact</a>
            </div>
          </div>
          <div className="mt-12 flex flex-col gap-2 border-t border-border/60 pt-6 text-[11px] tracking-wide text-muted-foreground sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} Drift Wing Parts Trading. All rights reserved.</p>
            <p>sales@driftwing.com · +971 4 555 0180</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
