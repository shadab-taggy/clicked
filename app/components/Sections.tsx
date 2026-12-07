"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-14 md:grid-cols-[1.2fr_1fr] md:pt-24">
      <div>
        <p className="label rise mb-6 text-sage">Business &amp; tech advisory</p>
        <h1 className="h-display rise text-[clamp(2.1rem,4.6vw,3.7rem)]" style={{ animationDelay: "80ms" }}>
          Business and tech advice from people who’ve been where you are.
        </h1>
        <p className="rise mt-6 max-w-md text-base font-light leading-relaxed" style={{ animationDelay: "160ms" }}>
          Clicked was founded by Mark and Annie to give business owners the honest, practical guidance they
          wish they’d had themselves. No jargon, no runaround, just real advice from people who genuinely care
          how things turn out for you.
        </p>
        <ul className="rise mt-6 grid gap-2 text-sm" style={{ animationDelay: "200ms" }}>
          {[
            "Business advisory & strategy",
            "Website",
            "Mobile apps",
            "SEO & AEO reviews and implementation",
          ].map((t) => (
            <li key={t} className="flex items-center gap-3">
              <span className="size-2 shrink-0 rounded-full bg-sage" />
              {t}
            </li>
          ))}
        </ul>
        <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
          <a
            href="#contact"
            className="rounded-full bg-moss px-6 py-3.5 text-sm font-medium text-ivory transition-transform active:scale-[0.97]"
          >
            Book your free 15-minute call
          </a>
          <a
            href="#services"
            className="rounded-full border border-moss/25 px-6 py-3.5 text-sm font-medium transition-colors hover:bg-mist"
          >
            Our services
          </a>
        </div>
      </div>

      <div className="rise mx-auto w-full max-w-[640px]" style={{ animationDelay: "200ms" }}>
        <Image
          src="/hero/hand-phone.jpg"
          alt="A hand holding a phone showing the Clicked website"
          width={1333}
          height={1180}
          priority
          sizes="(min-width: 768px) 640px, 100vw"
          quality={90}
          className="h-auto w-full"
          style={{
            // feather the photo's edges so its backdrop dissolves into the page
            maskImage:
              "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, #000 94%, transparent)",
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        />
      </div>
    </section>
  );
}

const services = [
  {
    title: "Advisory & strategy",
    text: "Clarity on what to build, in what order and why, before a line of code.",
    tone: "bg-moss text-ivory",
    wide: true,
    img: "/services/advisory.webp",
    alt: "A meeting room with a hand-drawn product roadmap on a glass wall",
  },
  {
    title: "Websites",
    text: "Fast, considered sites that explain you well and convert.",
    tone: "bg-mist",
    img: "/services/websites.webp",
    alt: "A laptop showing a minimal website design",
  },
  {
    title: "Mobile apps",
    text: "iOS and Android apps people keep on their home screen.",
    tone: "bg-blush",
    img: "/services/mobile.webp",
    alt: "A smartphone showing a clean app home screen",
  },
  {
    title: "Desktop apps",
    text: "Reliable tools for the work that happens on a big screen.",
    tone: "bg-mist",
    visual: "desktop",
  },
  {
    title: "CRM & systems",
    text: "One place for customers, deals and operations.",
    tone: "bg-blush",
    img: "/services/crm.webp",
    alt: "A tablet showing a CRM pipeline board",
  },
  {
    title: "AI solutions",
    text: "Agents and automations that take real work off your team.",
    tone: "bg-mist",
    img: "/services/ai.webp",
    alt: "A laptop showing an AI assistant chat and workflow diagram",
  },
  {
    title: "Dashboards",
    text: "The numbers that matter, live, in a view anyone can read.",
    tone: "bg-sage text-ivory",
    wide: true,
    img: "/services/dashboards.webp",
    alt: "A wall display showing an analytics dashboard with charts",
  },
];

// A desktop monitor showing the real Taggy admin dashboard, on a pale wall with window light.
function DesktopVisual() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#dfe1d3]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, rgba(246,245,239,0.55) 0%, rgba(246,245,239,0) 38%, rgba(143,163,130,0.12) 60%, rgba(246,245,239,0.35) 100%)",
        }}
      />
      <div className="absolute left-[14%] top-[24%] w-[80%]">
        <div className="overflow-hidden rounded-lg border-[5px] border-moss bg-ivory shadow-[0_24px_40px_-18px_rgba(61,68,56,0.5)]">
          <Image
            src="/work/taggy-cms-screen.jpg"
            alt=""
            width={800}
            height={366}
            sizes="(min-width: 768px) 40vw, 100vw"
            className="block h-auto w-full"
          />
        </div>
        <div className="mx-[43%] h-3 bg-moss" />
        <div className="mx-[34%] h-1.5 rounded-full bg-moss" />
      </div>
    </div>
  );
}

const whatWeDo = [
  {
    t: "Build your business",
    d: "Whether you’re starting out or ready for the next stage, we’ll help you shape a clear plan and put the right foundations in place.",
  },
  {
    t: "Review your business",
    d: "Sometimes you need a fresh pair of eyes. We’ll take an honest look at how things are running and show you where the opportunities, gaps and quick wins are.",
  },
  {
    t: "Build or develop your tech",
    d: "From choosing the right tools to developing a platform or app, we’ll guide you through it, so you know exactly what you’re paying for and why.",
  },
  {
    t: "Additional support",
    d: "We also offer ad hoc services, from people and culture advice to a complimentary 15-minute discovery call. If you’re not sure where to start, that call is the perfect first step.",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="h-display text-4xl md:text-6xl">What we do</h2>
        <p className="mt-4 font-light leading-relaxed">
          Clicked is a boutique consultancy. We work with a small number of clients at a time, which means you
          get our full attention, not a junior team member reading from a script.
        </p>
      </Reveal>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {whatWeDo.map((item, i) => (
          <Reveal key={item.t} delay={(i % 2) * 90}>
            <li className="flex h-full flex-col gap-3 rounded-[1.75rem] bg-mist/60 p-7 md:p-9">
              <span className="label text-sage">0{i + 1}</span>
              <h3 className="font-display text-2xl font-medium md:text-3xl">{item.t}</h3>
              <p className="font-light leading-relaxed text-moss/80">{item.d}</p>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="h-display whitespace-nowrap text-[clamp(1.4rem,6vw,3.75rem)]">Everything your idea needs</h2>
        <p className="mt-4 font-light">
          One team for the thinking and the building, so nothing gets lost between the two.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-6">
        {services.map((s, i) => (
          <Reveal
            key={s.title}
            delay={(i % 3) * 80}
            className={`relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 md:p-9 ${s.tone} ${s.wide ? "md:col-span-4" : "md:col-span-2"}`}
          >
            {s.visual === "desktop" && (
              <>
                <DesktopVisual />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-moss/90 via-moss/35 via-50% to-transparent to-80%"
                />
              </>
            )}
            {s.img && (
              <>
                <Image
                  src={s.img}
                  alt={s.alt ?? ""}
                  fill
                  sizes={s.wide ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
                  className="object-cover object-right"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-moss/90 via-moss/35 via-50% to-transparent to-80%"
                />
              </>
            )}
            <span className={`label relative w-fit ${s.img || s.visual ? "rounded-full bg-moss/55 px-3 py-1.5 text-ivory backdrop-blur-sm" : "opacity-60"}`}>0{i + 1}</span>
            <div className={`relative ${s.img || s.visual ? "text-ivory" : ""}`}>
              <h3 className="font-display text-2xl font-medium md:text-3xl">{s.title}</h3>
              <p className="mt-2 max-w-xs text-sm font-light leading-relaxed opacity-85">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function BuiltAround() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
      <Reveal>
        <div className="relative aspect-[922/784] w-full rounded-[2rem] bg-mist">
          <div className="absolute left-[4%] top-[10%] w-[80%]">
            <div className="overflow-hidden rounded-xl border-[6px] border-moss bg-ivory shadow-[0_30px_60px_-25px_rgba(61,68,56,0.45)] md:rounded-2xl md:border-[8px]">
              <Image
                src="/work/taggy-cms-screen.jpg"
                alt="The Taggy admin dashboard"
                width={800}
                height={366}
                sizes="(min-width: 768px) 480px, 80vw"
                className="block h-auto w-full"
              />
            </div>
            <div className="mx-auto h-3 w-[12%] bg-moss md:h-4" />
            <div className="mx-auto h-1.5 w-[28%] rounded-full bg-moss" />
          </div>
          <div className="absolute bottom-[7%] right-[4%] w-[31%] rounded-[1.4rem] border-[5px] border-moss bg-ivory shadow-[0_30px_60px_-20px_rgba(61,68,56,0.55)] md:rounded-[2rem] md:border-[7px]">
            <div className="aspect-[579/1120] w-full overflow-hidden rounded-[1rem] md:rounded-[1.5rem]">
              <Image
                src="/work/taggy-app.png"
                alt="The Taggy mobile app"
                width={579}
                height={1120}
                sizes="(min-width: 768px) 150px, 30vw"
                className="block h-full w-full scale-[1.03] object-cover"
              />
            </div>
          </div>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <p className="label mb-4 text-sage">Built around you</p>
        <h2 className="h-display text-4xl md:text-6xl">Systems your team actually uses</h2>
        <p className="mt-4 max-w-md font-light leading-relaxed">
          We start with how your business really works, then build the CRM,
          dashboard or app around it, on every screen your team and customers use.
        </p>
        <ul className="mt-6 grid gap-3 text-sm">
          {[
            "One view of leads, deals and revenue",
            "Web, mobile and desktop that stay in sync",
            "AI that handles the repetitive work",
          ].map((t) => (
            <li key={t} className="flex items-center gap-3">
              <span className="size-2 shrink-0 rounded-full bg-sage" />
              {t}
            </li>
          ))}
        </ul>
        <a href="#contact" className="mt-8 inline-block rounded-full bg-moss px-6 py-3.5 text-sm font-medium text-ivory transition-transform active:scale-[0.97]">
          Book a discovery call
        </a>
      </Reveal>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="label mb-4 text-sage">Selected work</p>
        <h2 className="h-display text-4xl md:text-6xl">Taggy, end to end</h2>
        <p className="mt-4 font-light">
          A circular fashion marketplace for the UAE. We designed and built the
          mobile app, the web app and the admin CMS that runs it.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 md:grid-cols-5">
        <Reveal className="flex items-end justify-center overflow-hidden rounded-[1.75rem] bg-blush pt-10 md:col-span-2">
          <div className="w-[60%] translate-y-8 rounded-t-[2.4rem] border-[7px] border-b-0 border-moss bg-ivory shadow-[0_30px_60px_-25px_rgba(61,68,56,0.55)]">
            <div className="aspect-[579/1000] w-full overflow-hidden rounded-t-[1.9rem]">
              <Image
                src="/work/taggy-app.png"
                alt="Taggy mobile app product page"
                width={579}
                height={1120}
                sizes="(min-width: 768px) 200px, 60vw"
                className="block h-auto w-full scale-[1.03]"
              />
            </div>
          </div>
        </Reveal>
        <div className="grid gap-4 md:col-span-3">
          <Reveal delay={100} className="overflow-hidden rounded-[1.75rem] bg-mist p-5 md:p-8">
            <div className="overflow-hidden rounded-2xl border border-moss/10 shadow-[0_20px_50px_-25px_rgba(61,68,56,0.5)]">
              <Image
                src="/work/taggy-cms.jpg"
                alt="Taggy admin CMS dashboard"
                width={800}
                height={372}
                className="h-auto w-full"
              />
            </div>
          </Reveal>
          <Reveal delay={200} className="rounded-[1.75rem] bg-moss p-7 text-ivory md:p-9">
            <ul className="grid gap-6 sm:grid-cols-3">
              {[
                ["Mobile app", "iOS and Android, built for buying and selling."],
                ["Web app", "The full marketplace in the browser."],
                ["Admin CMS", "Orders, payouts, listings and content in one place."],
              ].map(([t, d]) => (
                <li key={t}>
                  <p className="font-display text-xl">{t}</p>
                  <p className="mt-1 text-sm font-light opacity-75">{d}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <Reveal className="mx-auto mt-24 max-w-2xl text-center">
        <p className="label mb-4 text-sage">Case study: Education</p>
        <h2 className="h-display text-4xl md:text-6xl">School management, in one place</h2>
        <p className="mt-4 font-light">
          A complete web-based admin system we built for a school to manage students, staff and money, replacing
          paper registers and spreadsheets with one live dashboard.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4">
        <Reveal className="overflow-hidden rounded-[1.75rem] bg-mist p-5 md:p-8">
          <div className="overflow-hidden rounded-2xl border border-moss/10 shadow-[0_20px_50px_-25px_rgba(61,68,56,0.5)]">
            <Image
              src="/work/school-dashboard-live.png"
              alt="School Management System dashboard showing fee collection, expenses and financial summary"
              width={2544}
              height={1363}
              sizes="(min-width: 1152px) 1050px, 100vw"
              className="block h-auto w-full"
            />
          </div>
        </Reveal>
        <Reveal delay={100} className="rounded-[1.75rem] bg-moss p-7 text-ivory md:p-9">
          <ul className="grid gap-6 sm:grid-cols-3">
            {[
              ["Fee collection", "Bulk fee generation and receipts, with defaulters tracked."],
              ["Staff & salary", "Salary tracking, petty cash and printable salary slips."],
              ["Live dashboard", "Net balance, analytics and data export at a glance."],
            ].map(([t, d]) => (
              <li key={t}>
                <p className="font-display text-xl">{t}</p>
                <p className="mt-1 text-sm font-light opacity-75">{d}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-24 max-w-2xl text-center">
        <p className="label mb-4 text-sage">Case study: Billing &amp; invoicing</p>
        <h2 className="h-display text-4xl md:text-6xl">Billing without the monthly fee</h2>
        <p className="mt-4 font-light">
          A local-first desktop billing app that generates GST-ready invoices from measurements and runs
          completely offline, with one-click backup.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal className="overflow-hidden rounded-[1.75rem] bg-blush p-5 md:p-8">
            <div className="overflow-hidden rounded-2xl border border-moss/10 shadow-[0_20px_50px_-25px_rgba(61,68,56,0.5)]">
              <Image
                src="/work/billing-dashboard.jpg"
                alt="Billing app dashboard showing sales, purchases, expenses and recent invoices"
                width={1505}
                height={690}
                sizes="(min-width: 768px) 520px, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </Reveal>
          <Reveal delay={100} className="overflow-hidden rounded-[1.75rem] bg-mist p-5 md:p-8">
            <div className="overflow-hidden rounded-2xl border border-moss/10 shadow-[0_20px_50px_-25px_rgba(61,68,56,0.5)]">
              <Image
                src="/work/billing-quotation.jpg"
                alt="Billing app quotation form with length and width measurements, GST and totals"
                width={1505}
                height={690}
                sizes="(min-width: 768px) 520px, 100vw"
                className="block h-auto w-full"
              />
            </div>
          </Reveal>
        </div>
        <Reveal delay={150} className="rounded-[1.75rem] bg-moss p-7 text-ivory md:p-9">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["GST invoicing", "Invoices and quotes built from measurements."],
              ["Client profiles", "Every client's full payment history in one place."],
              ["Revenue analytics", "Daily revenue, outstanding dues and top clients."],
              ["Local backup", "Runs offline with one-click backup."],
            ].map(([t, d]) => (
              <li key={t}>
                <p className="font-display text-xl">{t}</p>
                <p className="mt-1 text-sm font-light opacity-75">{d}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

const stack = [
  "Next.js",
  "React",
  "React Native",
  "Flutter",
  "Swift",
  "Kotlin",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "Firebase",
  "Supabase",
  "AWS",
  "Docker",
  "GraphQL",
  "Stripe",
  "OpenAI",
  "Figma",
  "Tailwind CSS",
];

export function Stack() {
  return (
    <section className="py-12">
      <Reveal>
        <p className="label text-center text-sage">Built with</p>
        <div className="marquee mt-6 overflow-hidden">
          <div className="marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className={`flex shrink-0 gap-3 pr-3 ${copy === 1 ? "marquee-dup" : ""}`}
              >
                {stack.map((t) => (
                  <li key={t} className="whitespace-nowrap rounded-full border border-moss/20 px-5 py-2.5 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const steps = [
  { n: "01", t: "Discover", d: "We learn your business, goals and constraints in a short discovery call, then agree what success looks like.", img: "/process/discover.webp", alt: "A notebook, pencil and sketches on a wooden table by a window" },
  { n: "02", t: "Design", d: "A clear plan and a clickable design, so you see the product before we build it.", img: "/process/design.webp", alt: "Printed wireframes and colour swatches on a designer's desk" },
  { n: "03", t: "Build", d: "Short sprints with regular demos. You see working software every week or two.", img: "/process/build.webp", alt: "A laptop, keyboard and plant on a desk at dusk" },
  { n: "04", t: "Launch", d: "Testing, deployment and handover, with your team trained and ready.", img: "/process/launch.webp", alt: "A mug on a windowsill overlooking a city skyline at sunrise" },
  { n: "05", t: "Grow", d: "Ongoing support and improvements as you learn from real users.", img: "/process/grow.webp", alt: "A young plant in a terracotta pot by a sunny window" },
];

// A horizontal strip that drifts on its own, loops forever, and can still be
// scrolled by drag, trackpad or touch. Content must be rendered three times.
function AutoScroller({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const oneCopy = () => el.scrollWidth / 3;
    let pos = oneCopy();
    el.scrollLeft = pos;

    let raf = 0;
    let last = performance.now();
    let hovering = false;
    let dragging = false;
    let touching = false;
    let resume: ReturnType<typeof setTimeout> | undefined;
    let startX = 0;
    let startLeft = 0;

    const wrap = () => {
      const w = oneCopy();
      if (pos >= 2 * w) pos -= w;
      else if (pos <= 0) pos += w;
    };

    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!reduce && !hovering && !dragging && !touching) {
        pos += dt * 0.022; // about 22px per second
        wrap();
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      // keep our own position in step with manual scrolling
      if (Math.abs(el.scrollLeft - pos) > 1.5) {
        pos = el.scrollLeft;
        wrap();
        if (Math.abs(el.scrollLeft - pos) > 1.5) el.scrollLeft = pos;
      }
    };
    const onEnter = () => (hovering = true);
    const onLeave = () => (hovering = false);
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      dragging = true;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      el.scrollLeft = startLeft - (e.clientX - startX);
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.releasePointerCapture(e.pointerId);
      el.style.cursor = "";
    };
    const onTouchStart = () => {
      touching = true;
      clearTimeout(resume);
    };
    const onTouchEnd = () => {
      clearTimeout(resume);
      resume = setTimeout(() => (touching = false), 2500);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resume);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function Process() {
  return (
    <section id="process" className="py-20">
      <Reveal className="mx-auto max-w-2xl px-5 text-center">
        <h2 className="h-display text-4xl md:text-6xl">How it clicks</h2>
        <p className="mt-4 font-light">Five steps, no surprises.</p>
      </Reveal>
      <AutoScroller className="no-scrollbar mt-12 cursor-grab select-none overflow-x-auto">
        <div className="flex w-max">
          {[0, 1, 2].map((copy) => (
            <div key={copy} aria-hidden={copy !== 1} className="flex shrink-0 gap-4 pr-4">
              {steps.map((s) => (
                <article
                  key={s.n}
                  className="relative flex min-h-[361px] w-[270px] shrink-0 flex-col justify-between overflow-hidden rounded-[1.75rem] bg-mist p-7 sm:w-[323px]"
                >
                  <Image
                    src={s.img}
                    alt={copy === 1 ? s.alt : ""}
                    fill
                    loading="eager"
                    draggable={false}
                    sizes="323px"
                    className="object-cover object-right"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-moss/95 via-moss/60 via-50% to-transparent to-85%"
                  />
                  <span className="label relative w-fit rounded-full bg-ivory/85 px-3 py-1.5">Step {s.n}</span>
                  <div className="relative text-ivory">
                    <h3 className="font-display text-3xl font-medium">{s.t}</h3>
                    <p className="mt-2 text-sm font-light leading-relaxed">{s.d}</p>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </AutoScroller>
    </section>
  );
}

const quotes = [
  { name: "Client name", role: "Founder, Company", text: "Placeholder: they understood the business first and the software second. That made all the difference." },
  { name: "Client name", role: "Operations lead, Company", text: "Placeholder: our CRM went from a spreadsheet to something the whole team uses every day." },
];

const pricing = [
  {
    name: "Business review",
    price: "from USD 500",
    body: "A focused 90-minute session where we dig into your business and give you practical, honest advice you can act on straight away.",
  },
  {
    name: "Discovery call",
    price: "free",
    body: "A relaxed 15-minute chat to see how we can help.",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_1.1fr] md:gap-16">
      <Reveal>
        <p className="label mb-4 text-sage">Pricing</p>
        <h2 className="h-display text-4xl md:text-6xl">Fair pricing, because we remember what it’s like.</h2>
        <p className="mt-5 max-w-md font-light leading-relaxed">
          When Annie started out, she had a very small budget and a big dream. She knows how much every pound
          and dirham counts when you’re building something, so we’ve kept our pricing competitive and fair.
        </p>
        <p className="mt-4 max-w-md font-light leading-relaxed">
          Every project is different, so we price each one based on what you actually need. No one-size-fits-all
          packages, and no paying for things you don’t use.
        </p>
      </Reveal>
      <ul className="flex flex-col justify-center gap-5">
        {pricing.map((item, i) => (
          <Reveal key={item.name} delay={i * 100}>
            <li className="rounded-[1.75rem] bg-mist/60 p-7">
              <div className="flex items-baseline justify-between gap-4">
                <p className="font-display text-2xl leading-tight">{item.name}</p>
                <p className="shrink-0 text-lg font-medium text-sage">{item.price}</p>
              </div>
              <p className="mt-3 font-light leading-relaxed text-moss/80">{item.body}</p>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

const workSteps = [
  { t: "Send us a message", d: "Tell us a little about you, your business and what’s on your mind." },
  {
    t: "Let’s have a chat",
    d: "We’ll jump on a call to understand what you need and get a feel for whether we’re the right fit, for you and for us.",
  },
  {
    t: "Get your proposal",
    d: "If we’re a good match, we’ll send you a clear proposal and agreement, with no hidden extras and no surprises.",
  },
];

export function WorkWithUs() {
  return (
    <section id="work-with-us" className="bg-mist/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="h-display text-4xl md:text-6xl">How to work with us</h2>
          <p className="mt-4 font-light">Simple, honest and no pressure.</p>
        </Reveal>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {workSteps.map((step, i) => (
            <Reveal key={step.t} delay={i * 90}>
              <li className="flex h-full flex-col gap-3 rounded-[1.75rem] bg-ivory p-7">
                <span className="text-lg text-sage">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl leading-tight">{step.t}</h3>
                <p className="font-light leading-relaxed text-moss/80">{step.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mx-auto mt-10 max-w-2xl text-center">
          <p className="font-light leading-relaxed text-moss/80">
            We’re selective about who we work with because we want every partnership to be a good one. That
            works both ways, and we’d always rather be honest upfront than take on a project we can’t do
            justice to.
          </p>
        </Reveal>
        <Reveal className="mx-auto mt-16 max-w-2xl border-t border-moss/15 pt-14 text-center">
          <h3 className="h-display text-3xl md:text-4xl">Who we work with</h3>
          <p className="mt-4 font-light leading-relaxed text-moss/80">
            Our experience is mainly with businesses in the UAE and the UK, so we understand the opportunities
            and challenges in both markets. That said, we’re happy to work with clients further afield
            depending on what you need, so if you’re based elsewhere, just get in touch.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-moss px-6 py-3.5 text-sm font-medium text-ivory transition-transform active:scale-[0.97]"
          >
            Send us a message
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section id="clients" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-[1fr_1.2fr]">
      <Reveal>
        <h2 className="h-display text-4xl md:text-6xl">You’re in good company</h2>
        <p className="mt-4 max-w-sm font-light">
          Founders and teams who wanted a partner, not just a developer.
        </p>
        <a href="#contact" className="mt-6 inline-block text-sm font-medium underline underline-offset-4">
          Start a project →
        </a>
      </Reveal>
      <div className="space-y-4">
        {quotes.map((q, i) => (
          <Reveal key={i} delay={i * 120} className={i ? "md:ml-10" : ""}>
            <figure className="rounded-3xl bg-white/70 p-6 shadow-[0_12px_40px_-20px_rgba(61,68,56,0.35)]">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-sage font-display text-ivory">C</span>
                <figcaption>
                  <p className="text-sm font-medium">{q.name}</p>
                  <p className="text-xs text-moss/60">{q.role}</p>
                </figcaption>
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed">{q.text}</blockquote>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const types = ["Website", "Mobile app", "Desktop app", "CRM", "AI solution", "Dashboard", "Advisory"];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-12">
      <Reveal className="rounded-[2rem] bg-moss px-6 py-14 text-ivory md:px-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="h-display text-4xl md:text-6xl">Make it click.</h2>
            <p className="mt-4 max-w-sm font-light opacity-80">
              Tell us what you’re thinking about. We’ll reply within one working day to set up a discovery call.
            </p>
          </div>

          {sent ? (
            <div className="self-center rounded-2xl bg-ivory/10 p-8" role="status">
              <p className="font-display text-2xl">Thank you.</p>
              <p className="mt-2 text-sm font-light opacity-80">We’ve got your message and will be in touch shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // TODO: wire to a real endpoint; nothing is stored or sent yet.
                setSent(true);
              }}
              className="grid gap-3"
            >
              {[
                { id: "name", label: "Name", type: "text" },
                { id: "email", label: "Email", type: "email" },
              ].map((f) => (
                <label key={f.id} className="grid gap-1.5 text-xs">
                  {f.label}
                  <input
                    required
                    name={f.id}
                    type={f.type}
                    className="rounded-xl border border-ivory/20 bg-ivory/10 px-4 py-3 text-base outline-none transition-colors focus:border-sage"
                  />
                </label>
              ))}
              <label className="grid gap-1.5 text-xs">
                What do you need?
                <select
                  name="type"
                  className="rounded-xl border border-ivory/20 bg-moss px-4 py-3 text-base outline-none focus:border-sage"
                >
                  {types.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-xs">
                Message
                <textarea
                  name="message"
                  rows={3}
                  className="rounded-xl border border-ivory/20 bg-ivory/10 px-4 py-3 text-base outline-none transition-colors focus:border-sage"
                />
              </label>
              <button
                type="submit"
                className="mt-2 rounded-full bg-ivory px-6 py-3.5 text-sm font-medium text-moss transition-transform active:scale-[0.97]"
              >
                Book a discovery call
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
