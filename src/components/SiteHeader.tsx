import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { navLinks } from "./site-nav";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest-foreground/10 bg-forest-deep/95 text-forest-foreground backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width={36} height={36} className="size-9 shrink-0" />
          <span className="truncate font-display text-lg font-semibold tracking-wide">
            BURSA'NIN <span className="text-gold">İZİNDE</span>
          </span>
        </Link>

        <nav aria-label="Ana menü" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-full px-3 py-2 text-sm font-medium text-forest-foreground/80 transition-colors hover:bg-forest-foreground/10 hover:text-forest-foreground"
              activeProps={{ className: "bg-forest-foreground/10 text-gold" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/yarisma"
            className="ml-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-forest-deep transition-transform hover:scale-105"
          >
            Yarışmaya Başla
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-forest-foreground/10 lg:hidden"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav aria-label="Mobil menü" className="border-t border-forest-foreground/10 px-4 pb-5 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-forest-foreground/85 hover:bg-forest-foreground/10"
                  activeProps={{ className: "text-gold" }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/yarisma"
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-full bg-gold px-4 py-3 text-center text-base font-semibold text-forest-deep"
          >
            Yarışmaya Başla
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
