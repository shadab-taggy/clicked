"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#process", label: "Process" },
  { href: "/#work", label: "Work" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-moss/10 bg-ivory/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="Clicked home">
          <Logo className="text-[26px]" />
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-opacity hover:opacity-60">
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="rounded-full bg-moss px-5 py-2.5 text-sm font-medium text-ivory transition-transform active:scale-[0.97]"
          >
            Book a discovery call
          </Link>
        </nav>

        <button
          className="flex size-10 flex-col items-center justify-center gap-[6px] md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-[2px] w-6 bg-moss transition-transform ${open ? "translate-y-[4px] rotate-45" : ""}`}
          />
          <span
            className={`h-[2px] w-6 bg-moss transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-moss/10 px-5 pb-5 pt-3 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-lg"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-moss px-5 py-3 text-center text-sm font-medium text-ivory"
          >
            Book a discovery call
          </Link>
        </nav>
      )}
    </header>
  );
}
