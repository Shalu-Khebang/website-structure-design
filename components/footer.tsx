"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

const COLUMNS = [
  { title: "Product", links: ["Instances", "Architecture", "Pricing", "Status"] },
  { title: "Developers", links: ["Quickstart", "CLI & API", "Guides", "Changelog"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA"] },
]

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex items-center justify-center w-6 h-6 bg-background text-foreground">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 1L13 13H1L7 1Z" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4.5" y1="9" x2="9.5" y2="9" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </span>
      <span className="text-xs font-mono tracking-[0.25em] uppercase font-bold">ANKA</span>
    </div>
  )
}

const MARQUEE = "DEPLOY · TRAIN · INFER · SCALE · "

export function Footer() {
  return (
    <footer className="w-full">
      {/* CTA banner */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease }}
        className="mx-6 lg:mx-12 mb-16 border-2 border-foreground bg-foreground text-background"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 px-6 py-10 lg:px-12 lg:py-14">
          <div className="flex flex-col gap-3">
            <h2 className="font-pixel text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-none">
              SPIN UP A GPU
            </h2>
            <p className="text-xs lg:text-sm font-mono text-background/60 max-w-md leading-relaxed">
              Provision dedicated H100 compute in seconds. Per-second billing, no commitments, no
              lock-in. Your first $100 of compute is on us.
            </p>
          </div>
          <a
            href="#"
            className="group flex items-center self-start bg-background text-foreground text-xs font-mono tracking-wider uppercase"
          >
            <span className="flex items-center justify-center w-11 h-11 bg-accent">
              <ArrowRight size={16} strokeWidth={2} className="text-accent-foreground transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="px-6 py-3">Launch Console</span>
          </a>
        </div>
      </motion.div>

      {/* Glitch marquee */}
      <div className="overflow-hidden border-y-2 border-foreground py-3 select-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 2 }).map((_, r) => (
            <span key={r} className="flex shrink-0">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className="font-pixel text-xl lg:text-2xl tracking-tight text-foreground/80 px-2"
                >
                  {MARQUEE}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* Link columns */}
      <div className="px-6 py-14 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
          <div className="col-span-2 flex flex-col gap-4">
            <Logo />
            <p className="text-xs font-mono text-muted-foreground leading-relaxed max-w-xs">
              The deterministic GPU cloud for training and inference. Bare-metal performance, transparent
              pricing, full control.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
              <span className="h-1.5 w-1.5 bg-accent animate-blink" />
              <span>All systems operational</span>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-foreground font-bold">
                {col.title}
              </span>
              {col.links.map((l) => (
                <a
                  key={l}
                  href="#"
                  className="text-xs font-mono tracking-wide text-muted-foreground hover:text-accent transition-colors"
                >
                  {l}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t-2 border-foreground px-6 py-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground">
            {"(C) 2026 ANKA COMPUTE, INC. — BUILT FOR RAW INTELLIGENCE"}
          </span>
          <div className="flex items-center gap-6">
            {["X", "GitHub", "Discord", "Status"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-[10px] font-mono tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
