"use client"

import { motion } from "framer-motion"
import { Rocket, BookOpen, Terminal, Boxes, GitBranch, LifeBuoy, ArrowUpRight } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

const DOCS = [
  { icon: Rocket, tag: "GET_STARTED", title: "Quickstart", body: "Provision your first H100 and run inference in under five minutes." },
  { icon: Terminal, tag: "REFERENCE", title: "CLI & API", body: "The complete anka CLI reference and typed REST + gRPC endpoints." },
  { icon: Boxes, tag: "GUIDES", title: "Multi-Node Training", body: "Launch distributed jobs across pods with topology-aware scheduling." },
  { icon: GitBranch, tag: "GUIDES", title: "Bring Your Own Image", body: "Ship custom Docker images, kernels, and CUDA toolchains." },
  { icon: BookOpen, tag: "CONCEPTS", title: "Networking Model", body: "How NVLink fabric, anycast ingress, and storage tiers fit together." },
  { icon: LifeBuoy, tag: "SUPPORT", title: "Status & SLAs", body: "Live fleet health, incident history, and our 99.98% uptime commitment." },
]

export function DocumentationGrid() {
  return (
    <section id="docs" className="w-full px-6 py-16 lg:px-12 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease }}
        className="flex items-center gap-4 mb-8"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
          {"// SECTION: DOCUMENTATION"}
        </span>
        <div className="flex-1 border-t border-border" />
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">006</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease }}
        className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10"
      >
        <h2 className="text-2xl lg:text-4xl font-mono font-bold tracking-tight uppercase text-foreground text-balance max-w-lg">
          Read the docs. Build with confidence.
        </h2>
        <a
          href="#"
          className="group inline-flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-foreground hover:text-accent transition-colors"
        >
          Browse all docs
          <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 bg-foreground border-2 border-foreground">
        {DOCS.map((d, i) => {
          const Icon = d.icon
          return (
            <motion.a
              key={d.title}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.5, ease }}
              className="group relative flex flex-col gap-4 p-6 bg-background hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <Icon size={20} strokeWidth={1.75} className="text-foreground group-hover:text-accent transition-colors" />
                <ArrowUpRight
                  size={16}
                  className="text-muted-foreground transition-all group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
              <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-accent">{d.tag}</span>
              <h3 className="text-sm font-mono font-bold tracking-wide uppercase text-foreground -mt-2">
                {d.title}
              </h3>
              <p className="text-xs font-mono text-muted-foreground leading-relaxed">{d.body}</p>
            </motion.a>
          )
        })}
      </div>
    </section>
  )
}
