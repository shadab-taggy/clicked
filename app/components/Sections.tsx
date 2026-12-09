"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ENQUIRY_ENDPOINT } from "./config";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-14 md:grid-cols-[0.82fr_1fr] md:pt-24">
      <div>
        <p className="label rise mb-6 text-sage">A business &amp; tech advisory agency</p>
        <h1 className="h-display rise text-[clamp(2.1rem,4.6vw,3.7rem)]" style={{ animationDelay: "80ms" }}>
          Built by those that needed us.
        </h1>
        <p className="rise mt-6 max-w-md text-base font-light leading-relaxed" style={{ animationDelay: "160ms" }}>
          Clicked is a business and tech advisory agency built by founders who’ve faced the same decisions
          you’re facing. From a full business review to building or upgrading your tech platform, we bring
          real experience and a talented team to every project.
        </p>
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

      <div className="rise mx-auto grid w-full max-w-[680px] grid-cols-1 gap-4 sm:grid-cols-2" style={{ animationDelay: "200ms" }}>
        {[
          { src: "/hero/annie-laptop.jpg", alt: "Annie, co-founder of Clicked, sitting with her laptop", pos: "object-[50%_30%]", offset: "" },
          { src: "/hero/mark-laptop.jpg", alt: "Mark, co-founder of Clicked, smiling at his laptop", pos: "object-[50%_25%]", offset: "md:mt-14" },
        ].map((p) => (
          <div key={p.src} className={`relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-mist ${p.offset}`}>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              priority
              sizes="(min-width: 768px) 340px, 50vw"
              className={`object-cover ${p.pos}`}
            />
          </div>
        ))}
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
    t: "Business reviews",
    d: "An honest, thorough look at how your business really runs. We dig into your operations, finances, processes and people to find what’s holding you back, and give you a clear, practical plan to fix it.",
    img: "/process/discover.webp",
    alt: "A notebook, pencil and sketches on a wooden table by a window",
  },
  {
    t: "Tech platform build",
    d: "Got an idea for a platform, app or system? We’ll help you shape it, plan it and build it properly the first time, so the technology fits your business rather than the other way round.",
    img: "/process/build.webp",
    alt: "A laptop, keyboard and plant on a desk at dusk",
  },
  {
    t: "Tech platform enhancement",
    d: "Already have a platform that’s not quite pulling its weight? We’ll find the gaps, sort out the pain points and make it faster, simpler and ready to grow with you.",
    img: "/process/design.webp",
    alt: "Printed wireframes and colour swatches on a designer's desk",
  },
  {
    t: "Ongoing advisory",
    d: "Sometimes you just need someone in your corner. We work alongside you as a trusted sounding board for the big decisions, the next steps and everything in between.",
    img: "/process/grow.webp",
    alt: "A young plant in a terracotta pot by a sunny window",
  },
  {
    t: "SEO & AEO",
    d: "Get found by search engines and AI assistants. We review how your business shows up today and put in place the changes that bring the right customers to you.",
    img: "/process/launch.webp",
    alt: "A mug on a windowsill overlooking a city skyline at sunrise",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="h-display text-4xl md:text-6xl">What we do</h2>
        <p className="mt-4 font-light leading-relaxed">
          Clicked is a boutique consultancy, and we keep it that way on purpose. We take on only a handful of
          clients at a time, so you get our full attention and our most experienced people.
        </p>
        <p className="mt-4 font-medium leading-relaxed">
          Whether you need a fresh pair of eyes or a full rebuild, we meet you where you are.
        </p>
      </Reveal>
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
          We start with how your business really works, then build the CRM, dashboard or app around it. We will
          be with you every step of the way, and you can be as hands on or hands off as you like. We want to
          make building your tech platform seamless and straightforward, which is why we give you experts only
          we would work with.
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
        <h2 className="h-display text-4xl md:text-6xl">Examples of our work</h2>
        <p className="mt-4 font-light">
          From apps to CRMs, website rebuilds and helping business owners create their platform, we can assist
          with all requirements, no matter how small or large.
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-20 max-w-2xl text-center">
        <h3 className="h-display text-4xl md:text-6xl">Taggy, end to end</h3>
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
        <h2 className="h-display text-4xl md:text-6xl">Billing without the monthly fee</h2>
        <p className="mt-4 font-light">
          Generates GST-ready invoices from measurements and runs completely offline, with one-click
          backup.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4">
        <div className="grid gap-4">
          <Reveal className="overflow-hidden rounded-[1.75rem] bg-blush p-5 md:p-8">
            <div className="overflow-hidden rounded-2xl border border-moss/10 shadow-[0_20px_50px_-25px_rgba(61,68,56,0.5)]">
              <Image
                src="/work/billing-dashboard.jpg"
                alt="Billing app dashboard showing sales, purchases, expenses and recent invoices"
                width={1505}
                height={690}
                sizes="(min-width: 1152px) 1050px, 100vw"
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
      </Reveal>
      <AutoScroller className="no-scrollbar mt-12 cursor-grab select-none overflow-x-auto">
        <div className="flex w-max">
          {[0, 1, 2].map((copy) => (
            <div key={copy} aria-hidden={copy !== 1} className="flex shrink-0 gap-4 pr-4">
              {whatWeDo.map((s, n) => (
                <article
                  key={s.t}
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
                  <span className="label relative w-fit rounded-full bg-ivory/85 px-3 py-1.5">0{n + 1}</span>
                  <div className="relative text-ivory">
                    <h3 className="font-display text-2xl font-medium sm:text-3xl">{s.t}</h3>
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
  {
    name: "Callum",
    role: "Dubai",
    text: "Annie helped guide me through a potential business idea I had, together we worked out a financial model, marketing plan and built my website. I loved the way she challenged me and looked through every element of the business and inspected it closely.",
  },
  {
    name: "Katie",
    role: "Dubai",
    text: "I am working with the team on building my website for my new business, I am loving every step!",
  },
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
          We started out with small budgets and big ambitions, so we know how much every pound and dirham
          counts when you’re building something. That’s why we keep our pricing competitive and fair.
        </p>
        <p className="mt-4 max-w-md font-light leading-relaxed">
          Every project is different, so we price each one on what you actually need. No one-size-fits-all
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
  {
    t: "Tell us what you need",
    d: "Tell us a little about what you need, and we’ll ask more questions to help determine how we can help.",
  },
  {
    t: "Get your proposal",
    d: "Unfortunately we can’t work with everyone, but if this is something we can support you with, we’ll send you a clear proposal with deliverables and fees.",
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
        <ol className="mt-12 grid gap-5 md:grid-cols-2">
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
        <Reveal className="mx-auto mt-16 max-w-2xl border-t border-moss/15 pt-14 text-center">
          <h3 className="h-display text-3xl md:text-4xl">Who we work with</h3>
          <p className="mt-4 font-light leading-relaxed text-moss/80">
            Our experience is mainly with businesses in the UAE and the UK, so we know the opportunities and
            challenges in both markets. We’re also open to clients further afield, so if you’re based
            elsewhere, just get in touch.
          </p>
          <p className="mt-4 font-light leading-relaxed text-moss/80">
            We’re selective about the partnerships we take on, because we want each one to be a good fit for
            both sides. If we feel we can’t accommodate a project, we’ll always tell you upfront.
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
                <span className="grid size-10 place-items-center rounded-full bg-sage font-display text-ivory">{q.name[0]}</span>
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

const types = ["Website", "Mobile app", "Desktop app", "CRM", "AI solution", "Dashboard", "Business advice", "SEO / AEO"];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-12">
      <Reveal className="rounded-[2rem] bg-moss px-6 py-14 text-ivory md:px-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="h-display text-4xl md:text-6xl">Make it click.</h2>
            <p className="mt-4 max-w-sm font-light opacity-80">
              Send us a message, we will review your requirements and if we can help we will be in touch.
            </p>
            <a
              href="mailto:hello@it-clicked.com"
              className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
            >
              hello@it-clicked.com
            </a>
          </div>

          {sent ? (
            <div className="self-center rounded-2xl bg-ivory/10 p-8" role="status">
              <p className="font-display text-2xl">Thank you.</p>
              <p className="mt-2 text-sm font-light opacity-80">We’ve got your message and will be in touch shortly.</p>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
                if (!ENQUIRY_ENDPOINT) {
                  // No endpoint configured: open the visitor's mail app, pre-filled.
                  const body = `Name: ${data.name}\nEmail: ${data.email}\nNeed: ${data.type}\n\n${data.message}`;
                  window.location.href = `mailto:hello@it-clicked.com?subject=${encodeURIComponent(`Enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`;
                  setSent(true);
                  return;
                }
                setSending(true);
                setFailed(false);
                try {
                  // text/plain keeps this a "simple" request, so the browser sends no CORS preflight to Apps Script
                  const res = await fetch(ENQUIRY_ENDPOINT, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain;charset=utf-8" },
                    body: JSON.stringify(data),
                  });
                  const result = await res.json();
                  if (!result.ok) throw new Error("rejected");
                  setSent(true);
                } catch {
                  setFailed(true);
                } finally {
                  setSending(false);
                }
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
                    {...(f.id === "email" ? { pattern: ".+@.+\\..+", title: "Please enter a full email address, like name@example.com" } : {})}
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
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              {failed && (
                <p role="alert" className="text-sm">
                  Sorry, that didn’t go through. Please check your name and email address and try again, or email hello@it-clicked.com.
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="mt-2 rounded-full bg-ivory px-6 py-3.5 text-sm font-medium text-moss transition-transform active:scale-[0.97] disabled:opacity-60"
              >
                {sending ? "Sending…" : "Send message"}
              </button>
              <p className="text-xs font-light opacity-70">
                We’ll only use your details to reply to your enquiry. We don’t share them.
              </p>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
