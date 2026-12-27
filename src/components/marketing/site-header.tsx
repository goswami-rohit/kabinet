"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { KabinetLogo } from "@/components/shared/kabinet-logo";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
];

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b-4 border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" onClick={close}><KabinetLogo /></Link>

        <nav aria-label="Main" className="hidden gap-8 text-sm md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
              className="text-muted-foreground hover:text-foreground aria-[current=page]:text-foreground">
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 text-sm">
          <Link href="/login" className="hidden hover:text-primary sm:block">Log in</Link>
          <Link href="/signup" className="kb-front px-4 py-2 font-block">Sign up</Link>
          <button type="button" className="p-1 md:hidden" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="flex flex-col border-t border-border px-4 md:hidden">
          {[...NAV, { href: "/login", label: "Log in" }].map((n) => (
            <Link key={n.href} href={n.href} onClick={close} className="border-b border-border py-3">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
