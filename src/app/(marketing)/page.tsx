"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, Upload, Plug, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NeuralBrain } from "@/components/marketing/neural-brain";

const STEPS = [
  {
    num: "01",
    icon: Upload,
    title: "Import docs",
    description:
      "Drop your spreadsheets, PDFs, and company files into one structured Kabinet workspace.",
  },
  {
    num: "02",
    icon: Plug,
    title: "Connect ChatGPT",
    description:
      "Link via read-only MCP so your AI pulls only what you permit. Nothing uploaded, edited, or deleted.",
  },
  {
    num: "03",
    icon: Zap,
    title: "Analyse at lightning speed",
    description:
      "Ask questions across your entire business context without re-attaching 10 Excel files every chat.",
  },
];

export default function LandingPage() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".kb-hero-item", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.from(".kb-step-card", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        delay: 0.25,
        ease: "power2.out",
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="grid min-h-[72vh] items-center gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className="space-y-6 lg:col-span-6">
          <div className="kb-hero-item inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Kabinet · Your AI's Company Brain
          </div>

          <h1 className="kb-hero-item text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            STOP uploading 10 Excel files.{" "}
            <span className="text-primary">Give your AI the full context.</span>
          </h1>

          <p className="kb-hero-item max-w-xl text-base text-muted-foreground sm:text-lg">
            One cloud vault for your company knowledge. Connect ChatGPT over read-only MCP and let it pull exactly what it needs—instantly.
          </p>

          <div className="kb-hero-item flex flex-wrap items-center gap-3 pt-2">
            <Link href="/signup">
              <Button size="lg" className="gap-2">
                Get started free (5 GB)
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg">
                Log in
              </Button>
            </Link>
          </div>
        </div>

        <div className="kb-hero-item lg:col-span-6">
          <NeuralBrain />
        </div>
      </section>

      {/* 3-Step Flow */}
      <section id="how-it-works" className="border-t border-border py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="kb-step-card rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold tracking-wider text-muted-foreground">
                    {step.num}
                  </span>
                </div>
                <h2 className="text-lg font-semibold tracking-tight">
                  {step.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}