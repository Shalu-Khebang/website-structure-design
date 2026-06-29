"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const ease = [0.22, 1, 0.36, 1] as const

function ScramblePrice({ target }: { target: string }) {
  const [display, setDisplay] = useState(target.replace(/[0-9]/g, "0"))
  useEffect(() => {
    let it = 0
    const max = 16
    const iv = setInterval(() => {
      if (it >= max) {
        setDisplay(target)
        clearInterval(iv)
        return
      }
      setDisplay(
        target
          .split("")
          .map((c, i) => {
            if (!/[0-9]/.test(c)) return c
            if (it > max - 4 && i < it - (max - 4)) return c
            return String(Math.floor(Math.random() * 10))
          })
          .join(""),
      )
      it++
    }, 55)
    return () => clearInterval(iv)
  }, [target])
  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{display}</span>
}

interface Instance {
  id: string
  gpu: string
  vram: string
  price: string
  specs: { k: string; v: string }[]
  tag: string | null
  featured: boolean
}

const INSTANCES: Instance[] = [
  {
    id: "l40s",
    gpu: "L40S",
    vram: "48GB GDDR6",
    price: "0.79",
    tag: null,
    featured: false,
    specs: [
      { k: "vCPUs", v: "16" },
      { k: "RAM", v: "128 GB" },
      { k: "NVMe", v: "2 TB" },
      { k: "FP16", v: "362 TFLOPS" },
    ],
  },
  {
    id: "h100",
    gpu: "H100 SXM5",
    vram: "80GB HBM3",
    price: "1.49",
    tag: "MOST DEPLOYED",
    featured: true,
    specs: [
      { k: "vCPUs", v: "32" },
      { k: "RAM", v: "256 GB" },
      { k: "NVMe", v: "7.6 TB" },
      { k: "NVLink", v: "900 GB/s" },
    ],
  },
  {
    id: "h200",
    gpu: "H200 SXM",
    vram: "141GB HBM3e",
    price: "2.29",
    tag: null,
    featured: false,
    specs: [
      { k: "vCPUs", v: "48" },
      { k: "RAM", v: "384 GB" },
      { k: "NVMe", v: "15 TB" },
      { k: "Bandwidth", v: "4.8 TB/s" },
    ],
  },
]

function InstanceCard({ inst, index }: { inst: Instance; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.12, duration: 0.6, ease }}
      className={`flex flex-col h-full border-2 border-foreground ${
        inst.featured ? "bg-foreground text-background" : "bg-background text-foreground"
      }`}
    >
      <div
        className={`flex items-center justify-between px-5 py-3 border-b-2 ${
          inst.featured ? "border-background/25" : "border-foreground"
        }`}
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase">NVIDIA</span>
        <div className="flex items-center gap-2">
          {inst.tag && (
            <span className="bg-accent text-accent-foreground text-[9px] font-mono tracking-[0.15em] uppercase px-2 py-0.5">
              {inst.tag}
            </span>
          )}
          <span className="text-[10px] font-mono tracking-[0.2em] opacity-50">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="px-5 pt-6 pb-4">
        <h3 className="text-2xl lg:text-3xl font-mono font-bold tracking-tight">{inst.gpu}</h3>
        <p
          className={`text-[11px] font-mono tracking-widest uppercase mt-1 ${
            inst.featured ? "text-background/60" : "text-muted-foreground"
          }`}
        >
          {inst.vram}
        </p>
      </div>

      <div
        className={`px-5 py-4 border-t-2 border-b-2 ${
          inst.featured ? "border-background/25" : "border-foreground"
        }`}
      >
        <div className="grid grid-cols-2 gap-y-3 gap-x-4">
          {inst.specs.map((s) => (
            <div key={s.k} className="flex flex-col">
              <span
                className={`text-[9px] font-mono tracking-[0.15em] uppercase ${
                  inst.featured ? "text-background/50" : "text-muted-foreground"
                }`}
              >
                {s.k}
              </span>
              <span className="text-xs font-mono font-bold">{s.v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 px-5 py-5 flex flex-col justify-end">
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-3xl lg:text-4xl font-mono font-bold tracking-tight">
            $<ScramblePrice target={inst.price} />
          </span>
          <span
            className={`text-xs font-mono tracking-widest uppercase ${
              inst.featured ? "text-background/50" : "text-muted-foreground"
            }`}
          >
            / gpu hr
          </span>
        </div>
        <a
          href="#"
          className={`group flex items-center text-xs font-mono tracking-wider uppercase ${
            inst.featured ? "bg-background text-foreground" : "bg-foreground text-background"
          }`}
        >
          <span className="flex items-center justify-center w-9 h-9 bg-accent">
            <ArrowRight size={14} strokeWidth={2} className="text-accent-foreground transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="flex-1 text-center py-2.5">Deploy {inst.gpu.split(" ")[0]}</span>
        </a>
      </div>
    </motion.div>
  )
}

export function GpuInstances() {
  return (
    <section id="instances" className="w-full px-6 py-16 lg:px-12 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease }}
        className="flex items-center gap-4 mb-8"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
          {"// SECTION: GPU_INSTANCES"}
        </span>
        <div className="flex-1 border-t border-border" />
        <span className="h-2 w-2 bg-accent animate-blink" />
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">004</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease }}
        className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10"
      >
        <h2 className="text-2xl lg:text-4xl font-mono font-bold tracking-tight uppercase text-foreground text-balance max-w-lg">
          Pick your silicon. Ship in seconds.
        </h2>
        <p className="text-xs lg:text-sm font-mono text-muted-foreground leading-relaxed max-w-sm">
          Per-second billing. Bring your own image. Scale a single card to a 4,096-GPU cluster on the
          same network fabric.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {INSTANCES.map((inst, i) => (
          <InstanceCard key={inst.id} inst={inst} index={i} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 0.5, ease }}
        className="flex items-center gap-3 mt-6"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
          {"* A100 80GB and reserved-cluster pricing available on request. No egress fees."}
        </span>
        <div className="flex-1 border-t border-border" />
      </motion.div>
    </section>
  )
}
