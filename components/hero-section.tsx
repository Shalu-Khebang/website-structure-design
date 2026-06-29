"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"

const ease = [0.22, 1, 0.36, 1] as const

function LiveSpec() {
  const [util, setUtil] = useState("0.0")
  useEffect(() => {
    const i = setInterval(() => setUtil((Math.random() * 8 + 91).toFixed(1)), 1800)
    return () => clearInterval(i)
  }, [])
  return (
    <div className="flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
      <span className="h-1.5 w-1.5 bg-accent animate-blink" />
      <span>cluster utilization: {util}%</span>
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="relative w-full px-6 pt-10 pb-16 lg:px-12 lg:pt-16">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease }}
        className="flex items-center gap-4 mb-10"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
          {"// ANKA_COMPUTE / v4.0"}
        </span>
        <div className="flex-1 border-t border-border" />
        <LiveSpec />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
        {/* Left: copy */}
        <div className="flex flex-col">
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease }}
            className="font-pixel text-5xl sm:text-7xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight text-foreground select-none"
          >
            RAW GPU
            <br />
            <span className="text-accent">COMPUTE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease }}
            className="text-xs lg:text-sm font-mono text-muted-foreground max-w-md mt-6 leading-relaxed"
          >
            ANKA is the deterministic GPU cloud for training and inference. On-demand H100, A100, and
            L40S instances with sub-millisecond interconnect, transparent per-second billing, and full
            root-level control. No abstractions. No noisy neighbors.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45, ease }}
            className="flex flex-wrap items-center gap-4 mt-8"
          >
            <a
              href="#instances"
              className="group flex items-center bg-foreground text-background text-xs font-mono tracking-wider uppercase"
            >
              <span className="flex items-center justify-center w-10 h-10 bg-accent">
                <ArrowRight size={16} strokeWidth={2} className="text-accent-foreground transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="px-5 py-2.5">Deploy a GPU</span>
            </a>
            <a
              href="#architecture"
              className="px-5 py-2.5 border-2 border-foreground text-xs font-mono tracking-wider uppercase hover:bg-foreground hover:text-background transition-colors"
            >
              View Architecture
            </a>
          </motion.div>

          {/* mini stat strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6, ease }}
            className="grid grid-cols-3 mt-10 border-2 border-foreground"
          >
            {[
              { v: "0.8ms", l: "Interconnect" },
              { v: "$1.49", l: "/ H100 hr" },
              { v: "11", l: "Regions" },
            ].map((s, i) => (
              <div
                key={s.l}
                className={`flex flex-col gap-1 px-4 py-3 ${i < 2 ? "border-r-2 border-foreground" : ""}`}
              >
                <span className="text-lg lg:text-xl font-mono font-bold tracking-tight">{s.v}</span>
                <span className="text-[9px] font-mono tracking-[0.15em] uppercase text-muted-foreground">
                  {s.l}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: 3D compute object */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="relative w-full"
        >
          <div className="relative border-2 border-foreground bg-secondary/40 overflow-hidden">
            {/* top bar */}
            <div className="flex items-center justify-between px-4 py-2 border-b-2 border-foreground bg-foreground">
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-background/60">
                RENDER: compute_core.obj
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-accent">LIVE</span>
            </div>

            <div className="relative aspect-square w-full">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src="/images/compute-core.png"
                  alt="Isometric 3D render of an ANKA GPU compute core module"
                  fill
                  priority
                  className="object-contain p-6"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>

              {/* corner crosshairs */}
              <div className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-l-2 border-t-2 border-foreground/40" />
              <div className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-r-2 border-t-2 border-foreground/40" />
              <div className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-l-2 border-b-2 border-foreground/40" />
              <div className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-r-2 border-b-2 border-foreground/40" />
            </div>

            {/* bottom bar */}
            <div className="flex items-center justify-between px-4 py-2 border-t-2 border-foreground">
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
                NVIDIA H100 SXM5 / 80GB
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
                FP8: 3958 TFLOPS
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
