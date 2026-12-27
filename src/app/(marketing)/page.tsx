"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawerWall } from "@/components/marketing/drawer-wall";

const STEPS = [
  ["1. File it", "Put spreadsheets, PDFs and company records into one structured data room."],
  ["2. Connect ChatGPT", "Link it over read-only MCP. It can read what you permit, and can’t edit or delete."],
  ["3. Ask", "ChatGPT pulls the files it needs and does the analysis. No re-attaching every chat."],
];

const USES = [
  ["Audits", "Keep every ledger, invoice and contract in one place, then ask what’s missing or doesn’t match."],
  ["Shareholder reporting", "Build quarterly and annual updates from the same files your finance team already keeps."],
  ["Everything else", "Board packs, due diligence, vendor reviews: if it’s filed, you can ask about it."],
];

const TONES = ["#4a3363", "#634683", "#35234a", "#7d619b", "#2b1d3c"];

export default function LandingPage() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".kb-line", { yPercent: 110, duration: 0.8, stagger: 0.12, ease: "power4.out" });
      gsap.utils.toArray<HTMLElement>(".kb-shelf").forEach((shelf, i) => {
        gsap.fromTo(shelf, { x: i % 2 ? -500 : 0 }, {
          x: i % 2 ? 0 : -500,
          ease: "none",
          scrollTrigger: { trigger: ".kb-room", start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });
      gsap.from(".kb-step", {
        x: -60, opacity: 0, stagger: 0.2, ease: "steps(6)",
        scrollTrigger: { trigger: "#how-it-works", start: "top 70%" },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="overflow-x-clip">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <h1 className="font-block text-4xl uppercase leading-[1.05] sm:text-6xl">
            {["Stop", "uploading", "10 Excel files."].map((l) => (
              <span key={l} className="block overflow-hidden"><span className="kb-line block">{l}</span></span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            Kabinet is a virtual data room for your company. Store everything once, connect ChatGPT, and let it pull what each report needs.
          </p>
          <Link href="/signup" className="mt-8 inline-block bg-primary px-6 py-4 font-block text-primary-foreground hover:brightness-110">
            Start free with 5 GB
          </Link>
        </div>
        <DrawerWall />
      </section>

      <section className="kb-room border-y-4 border-border bg-[#0b0710] py-14">
        <h2 className="mx-auto mb-10 max-w-6xl px-4 font-block text-3xl uppercase sm:px-6 sm:text-5xl">
          Years of records. One room.
        </h2>
        <div aria-hidden="true">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="border-b-8 border-border pt-3">
              <div className="kb-shelf flex w-max items-end gap-1">
                {Array.from({ length: 110 }, (_, i) => {
                  const n = (i * 7 + row * 11) % 13;
                  const box = n === 0;
                  return (
                    <div key={i} className="flex shrink-0 justify-center pt-2"
                      style={{ width: box ? 80 : 16 + (n % 3) * 7, height: box ? 52 : 62 + (n % 5) * 8, background: TONES[(i + row * 2 + n) % TONES.length] }}>
                      <span className="h-3 bg-[#cbbcdc]" style={{ width: box ? 44 : 10 }} />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl space-y-3 px-4 py-20 sm:px-6">
        <h2 className="mb-8 font-block text-3xl uppercase sm:text-5xl">How it works</h2>
        {STEPS.map(([title, text]) => (
          <div key={title} className="kb-step kb-front grid gap-2 p-6 md:grid-cols-[18rem_1fr] md:items-center">
            <h3 className="font-block text-xl">{title}</h3>
            <p className="text-muted-foreground">{text}</p>
          </div>
        ))}
      </section>

      <section id="reporting" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="mb-8 font-block text-3xl uppercase sm:text-5xl">Ready before reporting season</h2>
        <dl className="border-t-4 border-border">
          {USES.map(([term, text]) => (
            <div key={term} className="grid gap-2 border-b border-border py-6 md:grid-cols-[18rem_1fr]">
              <dt className="font-block text-lg text-primary">{term}</dt>
              <dd className="max-w-xl text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-xl text-muted-foreground">
          Kabinet is storage, not another AI. Your files stay filed, and ChatGPT does the reading.
        </p>
      </section>
    </div>
  );
}
