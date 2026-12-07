import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pb-10 pt-16">
      <div className="flex flex-col justify-between gap-8 border-t border-moss/15 pt-10 md:flex-row">
        <div>
          <Logo className="text-4xl" />
          <p className="font-display mt-3 text-lg">When your idea just clicks.</p>
        </div>
        <div className="space-y-1 text-sm">
          <p className="label mb-3 text-sage">Contact</p>
          <p>
            <a href="mailto:hello@it-clicked.com" className="transition-opacity hover:opacity-60">
              hello@it-clicked.com
            </a>
          </p>
          <p>
            <a href="tel:+971521026110" className="transition-opacity hover:opacity-60">
              +971 52 102 6110
            </a>
          </p>
          <p>Dubai, UAE</p>
        </div>
      </div>
      <p className="mt-10 text-xs text-moss/60">© 2026 Clicked. All rights reserved.</p>
    </footer>
  );
}
