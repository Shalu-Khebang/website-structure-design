"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

const ease = [0.22, 1, 0.36, 1] as const

interface Node {
  id: string
  label: string
  x: number
  y: number
}

const NODES: Node[] = [
  { id: "ingress", label: "INGRESS", x: 40, y: 150 },
  { id: "scheduler", label: "SCHEDULER", x: 250, y: 60 },
  { id: "fabric", label: "NVLINK FABRIC", x: 250, y: 240 },
  { id: "gpu", label: "GPU PODS", x: 470, y: 150 },
  { id: "storage", label: "NVMe STORE", x: 680, y: 60 },
  { id: "telemetry", label: "TELEMETRY", x: 680, y: 240 },
]

const EDGES: [string, string][] = [
  ["ingress", "scheduler"],
  ["ingress", "fabric"],
  ["scheduler", "gpu"],
  ["fabric", "gpu"],
  ["gpu", "storage"],
  ["gpu", "telemetry"],
]

const NW = 130
const NH = 42

function getNode(id: string) {
  return NODES.find((n) => n.id === id)!
}

function Topology() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="h-[340px] w-full border-2 border-foreground" />

  return (
    <div className="relative w-full border-2 border-foreground bg-background overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b-2 border-foreground bg-foreground">
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-background/60">
          topology.live
        </span>
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-accent">ROUTING</span>
      </div>
      <svg
        viewBox="0 0 850 340"
        className="w-full h-auto"
        role="img"
        aria-label="ANKA infrastructure topology: ingress routes through scheduler and NVLink fabric into GPU pods, then to NVMe storage and telemetry"
      >
        {Array.from({ length: 36 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 24} y1={0} x2={i * 24} y2={340} stroke="hsl(0 0% 50% / 0.12)" strokeWidth={0.5} />
        ))}
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 24} x2={850} y2={i * 24} stroke="hsl(0 0% 50% / 0.12)" strokeWidth={0.5} />
        ))}

        {EDGES.map(([f, t], i) => {
          const a = getNode(f)
          const b = getNode(t)
          return (
            <motion.line
              key={`e${i}`}
              x1={a.x + NW / 2}
              y1={a.y + NH / 2}
              x2={b.x + NW / 2}
              y2={b.y + NH / 2}
              stroke="currentColor"
              className="text-foreground"
              strokeWidth={1.5}
              strokeDasharray="6 4"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
            />
          )
        })}

        {EDGES.map(([f, t], i) => {
          const a = getNode(f)
          const b = getNode(t)
          return (
            <motion.circle
              key={`p${i}`}
              r={4}
              fill="hsl(20 90% 50%)"
              initial={{ cx: a.x + NW / 2, cy: a.y + NH / 2 }}
              animate={{ cx: [a.x + NW / 2, b.x + NW / 2], cy: [a.y + NH / 2, b.y + NH / 2] }}
              transition={{ duration: 2, delay: i * 0.35, repeat: Infinity, repeatDelay: 1.4, ease: "linear" }}
            />
          )
        })}

        {NODES.map((n, i) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <rect x={n.x} y={n.y} width={NW} height={NH} className="fill-foreground" />
            <text
              x={n.x + NW / 2}
              y={n.y + NH / 2 + 4}
              textAnchor="middle"
              className="fill-background"
              fontSize={11}
              fontFamily="var(--font-mono), monospace"
              fontWeight={700}
              letterSpacing="0.08em"
            >
              {n.label}
            </text>
            <circle cx={n.x + NW - 12} cy={n.y + 10} r={3} fill="hsl(20 90% 50%)">
              <animate attributeName="opacity" values="1;0.3;1" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          </motion.g>
        ))}
      </svg>
    </div>
  )
}

const LAYERS = [
  { k: "L0 / EDGE", v: "Anycast ingress across 11 regions with sub-10ms routing to the nearest pod." },
  { k: "L1 / FABRIC", v: "Non-blocking InfiniBand + 900GB/s NVLink. Topology-aware job placement." },
  { k: "L2 / COMPUTE", v: "Dedicated bare-metal GPU pods. No hypervisor, full root, custom kernels." },
  { k: "L3 / STORAGE", v: "Local NVMe scratch + petabyte object tier with line-rate streaming." },
]

export function InfrastructureArchitecture() {
  return (
    <section id="architecture" className="w-full px-6 py-16 lg:px-12 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease }}
        className="flex items-center gap-4 mb-8"
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
          {"// SECTION: ARCHITECTURE"}
        </span>
        <div className="flex-1 border-t border-border" />
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">005</span>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease }}
          className="lg:col-span-1 flex flex-col gap-6"
        >
          <h2 className="text-2xl lg:text-3xl font-mono font-bold tracking-tight uppercase text-foreground text-balance">
            A network engineered <span className="text-accent">end to end</span>
          </h2>
          <p className="text-xs lg:text-sm font-mono text-muted-foreground leading-relaxed">
            Every layer of the ANKA stack is purpose-built and inspectable &mdash; from anycast ingress to
            the NVLink fabric binding your GPU pods together.
          </p>
          <div className="flex flex-col border-2 border-foreground">
            {LAYERS.map((l, i) => (
              <div
                key={l.k}
                className={`flex flex-col gap-1 px-4 py-3 ${i < LAYERS.length - 1 ? "border-b-2 border-foreground" : ""}`}
              >
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-accent">{l.k}</span>
                <span className="text-xs font-mono text-muted-foreground leading-relaxed">{l.v}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="lg:col-span-2"
        >
          <Topology />
        </motion.div>
      </div>
    </section>
  )
}
