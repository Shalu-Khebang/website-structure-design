"use client"

import { motion } from "framer-motion"
import { Gauge, Lock, Wallet, Network, Cpu, Terminal } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

const FEATURES = [
  {
    icon: Gauge,
    title: "Deterministic Performance",
    body: "Dedicated bare-metal nodes. No hypervisor tax, no noisy neighbors. The throughput you benchmark is the throughput you ship.",
  },
  {
    icon: Wallet,
    title: "Per-Second Billing",
    body: "Pay only for the seconds you compute. No minimums, no egress surprises, no reserved-capacity lock-in. Spin up, train, tear down.",
  },
  {
    icon: Network,
    title: "900GB/s NVLink Fabric",
    body: "Non-blocking InfiniBand and NVLink interconnect across every pod. Scale to thousands of GPUs without falling off the bandwidth cliff.",
  },
  {
    icon: Lock,
    title: "Root-Level Control",
    body: "Full SSH, custom kernels, your own images. Air-gapped and SOC 2 Type II options for regulated workloads. Inspect everything.",
  },
  {
    icon: Cpu,
    title: "Latest Silicon",
    body: "H100, H200, A100, and L40S available on demand. New architectures land in our fleet within weeks of general availability.",
  },
  {
    icon: Terminal,
    title: "One-Command Deploy",
    body: "A single CLI and a typed API. Provision a node, attach storage, and mount your dataset in under a minute. Zero YAML required.",
  },
]

export function WhyAnka() {
  return (
    <section className="w-full px-6 py-16 lg:px-12">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease }}
        className="flex items-center gap-4 mb-8"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
          {"// SECTION: WHY_ANKA"}
        </span>
        <div className="flex-1 border-t border-border" />
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">003</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease }}
        className="mb-12 max-w-2xl"
      >
        <h2 className="text-2xl lg:text-4xl font-mono font-bold tracking-tight uppercase text-foreground text-balance">
          Infrastructure built for <span className="text-accent">raw intelligence</span>
        </h2>
        <p className="text-xs lg:text-sm font-mono text-muted-foreground leading-relaxed mt-4">
          We engineer the substrate layer between your models and your users. No abstractions, no magic
          &mdash; just transparent, brutally fast GPU compute you can reason about.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 bg-foreground border-2 border-foreground">
        {FEATURES.map((f, i) => {
          const Icon = f.icon
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.5, ease }}
              className="group relative flex flex-col gap-4 p-6 bg-background"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center justify-center w-10 h-10 border-2 border-foreground group-hover:bg-accent group-hover:border-accent transition-colors">
                  <Icon size={18} strokeWidth={1.75} className="group-hover:text-accent-foreground transition-colors" />
                </span>
                <span className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-sm font-mono font-bold tracking-wide uppercase text-foreground">{f.title}</h3>
              <p className="text-xs font-mono text-muted-foreground leading-relaxed">{f.body}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
