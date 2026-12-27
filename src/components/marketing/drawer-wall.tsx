"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const DRAWERS = [
  "Ledgers", "Invoices", "Payroll", "GST",
  "Board minutes", "Cap table", "Contracts", "Bank",
  "Sales", "Vendors", "Assets", "Loans",
  "Audit FY24", "Audit FY25", "Budgets", "Forecasts",
  "Inventory", "Legal", "HR", "Investors",
];

// drawer indexes each question opens
const ASKS = [
  { q: "Draft the Q3 shareholder update", open: [4, 5, 8, 15] },
  { q: "Which invoices are missing for the audit?", open: [1, 9, 13] },
  { q: "Compare payroll against budget", open: [2, 14] },
];

export function DrawerWall() {
  const root = useRef<HTMLDivElement>(null);
  const [ask, setAsk] = useState(0);

  useEffect(() => {
    const ctx = gsap.context((self) => {
      const q = self.selector!;
      const open: number[] = ASKS[ask].open;
      const pick = (s: string) => open.map((i) => q(s)[i]);
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const tl = gsap.timeline({ delay: still ? 0 : 0.3 });
      tl.to(pick(".kb-file"), { yPercent: -75, opacity: 1, stagger: 0.18, duration: 0.45, ease: "back.out(1.6)" })
        .to(pick(".kb-front"), { y: 9, scale: 1.05, borderColor: "#d8c2f2", stagger: 0.18, duration: 0.35 }, 0);
      if (still) tl.progress(1);
    }, root);
    return () => ctx.revert();
  }, [ask]);

  return (
    <div ref={root}>
      <div aria-hidden="true" className="grid grid-cols-4 gap-x-2 gap-y-4 border-8 border-border bg-[#0b0710] p-3 pt-6">
        {DRAWERS.map((name) => (
          <div key={name} className="relative h-14 sm:h-16">
            <div className="kb-file absolute inset-x-2 top-1 h-10 bg-[#d9cbe9] opacity-0">
              <span className="absolute -top-2 left-1 h-2 w-1/2 bg-[#d9cbe9]" />
            </div>
            <div className="kb-front relative flex h-full flex-col items-center justify-center gap-1.5">
              <span className="w-[88%] truncate bg-[#cbbcdc] text-center text-[10px] font-semibold text-[#1d1228]">{name}</span>
              <span className="h-1.5 w-8 bg-[#0b0710]" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">Pick a question to see which drawers it needs (illustration).</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {ASKS.map((a, i) => (
          <button key={a.q} onClick={() => setAsk(i)} aria-pressed={ask === i}
            className="border border-border px-3 py-2 text-left text-sm aria-pressed:bg-primary aria-pressed:text-primary-foreground">
            {a.q}
          </button>
        ))}
      </div>
    </div>
  );
}
