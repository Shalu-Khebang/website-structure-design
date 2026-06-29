"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

const FAQS = [
  {
    q: "How fast can I get a GPU?",
    a: "Most single-node instances boot in under 45 seconds. Pre-warmed pools for H100 and L40S provision near-instantly, and multi-node clusters typically come online in two to three minutes depending on size.",
  },
  {
    q: "Is billing really per-second?",
    a: "Yes. You are billed for the exact seconds a node is running, with no minimums and no rounding to the hour. Tear down idle nodes and stop paying immediately. There are no egress or networking surcharges.",
  },
  {
    q: "Do I get root access?",
    a: "Every ANKA instance is dedicated bare metal with full root SSH. Install custom kernels, CUDA toolchains, and drivers, or bring your own Docker image. There is no hypervisor sitting between you and the silicon.",
  },
  {
    q: "Can I scale to a large cluster?",
    a: "Absolutely. Pods are bound by a non-blocking InfiniBand and 900GB/s NVLink fabric with topology-aware scheduling, so you can scale from one card to a 4,096-GPU training run on the same low-latency network.",
  },
  {
    q: "Which GPUs are available?",
    a: "L40S, A100 80GB, H100 SXM5, and H200 are available on demand. New NVIDIA architectures typically enter the ANKA fleet within weeks of general availability. Reserved capacity is available for committed workloads.",
  },
  {
    q: "What about security and compliance?",
    a: "ANKA is SOC 2 Type II certified, with air-gapped and single-tenant cluster options for regulated workloads. Storage is encrypted at rest and in transit, and you retain full audit visibility into your environment.",
  },
]

function Item({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.05, duration: 0.45, ease }}
      className="border-b-2 border-foreground last:border-b-0"
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-5 py-5 text-left group"
        aria-expanded={open}
      >
        <span className="flex items-center gap-4">
          <span className="text-[10px] font-mono tracking-[0.2em] text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-sm lg:text-base font-mono font-bold tracking-wide uppercase text-foreground group-hover:text-accent transition-colors">
            {q}
          </span>
        </span>
        <span className="flex items-center justify-center w-8 h-8 border-2 border-foreground shrink-0">
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 pl-14 text-xs lg:text-sm font-mono text-muted-foreground leading-relaxed max-w-2xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FaqSection() {
  return (
    <section id="faq" className="w-full px-6 py-16 lg:px-12 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease }}
        className="flex items-center gap-4 mb-8"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
          {"// SECTION: FAQ"}
        </span>
        <div className="flex-1 border-t border-border" />
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">007</span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease }}
        className="text-2xl lg:text-4xl font-mono font-bold tracking-tight uppercase text-foreground text-balance mb-10 max-w-xl"
      >
        Frequently asked questions
      </motion.h2>

      <div className="border-2 border-foreground">
        {FAQS.map((f, i) => (
          <Item key={f.q} q={f.q} a={f.a} index={i} />
        ))}
      </div>
    </section>
  )
}
