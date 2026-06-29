"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"

const ease = [0.22, 1, 0.36, 1] as const

/* ── Terminal Card ── */
const LOG_LINES = [
  "$ anka up --gpu h100 --count 8",
  "> provisioning bare-metal node...",
  "> attaching nvlink fabric: 900GB/s",
  "> mounting nvme scratch: 7.6TB",
  "> pulling image: pytorch/2.4-cu124",
  "> warming cuda context...",
  "> node ready in 41s",
  "> ssh anka@node-7f3a.us-east",
  "> nvidia-smi: 8x H100 / 0% util",
  "> status: READY",
  "> ---------- BOOT COMPLETE ----------",
]

function TerminalCard() {
  const [lines, setLines] = useState<string[]>([LOG_LINES[0]])
  const [cur, setCur] = useState(0)

  useEffect(() => {
    const i = setInterval(() => {
      setCur((prev) => {
        const next = prev + 1
        if (next >= LOG_LINES.length) {
          setLines([LOG_LINES[0]])
          return 0
        }
        setLines((l) => [...l.slice(-7), LOG_LINES[next]])
        return next
      })
    }, 650)
    return () => clearInterval(i)
  }, [])

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 border-b-2 border-foreground px-4 py-2">
        <span className="h-2 w-2 bg-accent" />
        <span className="h-2 w-2 bg-foreground" />
        <span className="h-2 w-2 border border-foreground" />
        <span className="ml-auto text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
          anka.shell
        </span>
      </div>
      <div className="flex-1 bg-foreground p-4 overflow-hidden">
        <div className="flex flex-col gap-1">
          {lines.map((line, i) => (
            <span
              key={`${cur}-${i}`}
              className="text-xs font-mono text-background block"
              style={{ opacity: i === lines.length - 1 ? 1 : 0.55 }}
            >
              {line}
            </span>
          ))}
          <span className="text-xs font-mono text-accent animate-blink">{"_"}</span>
        </div>
      </div>
    </div>
  )
}

/* ── Scramble number metric ── */
function Scramble({ target, label, delay = 0 }: { target: string; label: string; delay?: number }) {
  const [display, setDisplay] = useState(target.replace(/[0-9]/g, "0"))
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => {
      let it = 0
      const max = 18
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
              if (it > max - 5 && i < it - (max - 5)) return c
              return String(Math.floor(Math.random() * 10))
            })
            .join(""),
        )
        it++
      }, 50)
    }, delay)
    return () => clearTimeout(t)
  }, [target, delay])

  return (
    <div ref={ref} className="flex flex-col gap-1">
      <span
        className="text-3xl lg:text-4xl font-mono font-bold tracking-tight text-foreground"
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {display}
      </span>
      <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">{label}</span>
    </div>
  )
}

function MetricsCard() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between border-b-2 border-foreground px-4 py-2">
        <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
          fleet.metrics
        </span>
        <span className="inline-block h-2 w-2 bg-accent" />
      </div>
      <div className="flex-1 grid grid-cols-2 gap-6 p-6 content-center">
        <Scramble target="14400" label="GPUs Online" delay={300} />
        <Scramble target="99.98%" label="Uptime SLA" delay={500} />
        <Scramble target="0.8ms" label="Interconnect" delay={700} />
        <Scramble target="42s" label="Cold Boot" delay={900} />
      </div>
    </div>
  )
}

/* ── Region status card ── */
const REGIONS = [
  { name: "US-EAST-1", status: "ONLINE", load: "92%" },
  { name: "EU-WEST-2", status: "ONLINE", load: "78%" },
  { name: "AP-SOUTH-1", status: "ONLINE", load: "84%" },
  { name: "US-WEST-2", status: "SCALING", load: "61%" },
]

function StatusCard() {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const i = setInterval(() => setTick((t) => t + 1), 2000)
    return () => clearInterval(i)
  }, [])
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between border-b-2 border-foreground px-4 py-2">
        <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
          regions.status
        </span>
        <span className="text-[10px] font-mono tracking-widest text-muted-foreground">
          {`TICK:${String(tick).padStart(4, "0")}`}
        </span>
      </div>
      <div className="flex-1 flex flex-col p-4">
        <div className="grid grid-cols-3 gap-2 border-b border-border pb-2 mb-1">
          <span className="text-[9px] font-mono tracking-[0.15em] uppercase text-muted-foreground">Region</span>
          <span className="text-[9px] font-mono tracking-[0.15em] uppercase text-muted-foreground">Status</span>
          <span className="text-[9px] font-mono tracking-[0.15em] uppercase text-muted-foreground text-right">Load</span>
        </div>
        {REGIONS.map((r) => (
          <div key={r.name} className="grid grid-cols-3 gap-2 py-2 border-b border-border last:border-none">
            <span className="text-xs font-mono text-foreground">{r.name}</span>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-accent" />
              <span className="text-xs font-mono text-muted-foreground">{r.status}</span>
            </div>
            <span className="text-xs font-mono text-foreground text-right">{r.load}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Dither canvas card ── */
function DitherCard() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const w = 320
    const h = 240
    canvas.width = w
    canvas.height = h
    const isDark = resolvedTheme === "dark"
    const darkVal = isDark ? 235 : 12
    const lightVal = isDark ? 15 : 233
    const img = ctx.createImageData(w, h)
    const data = img.data
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4
        const cx = w / 2
        const cy = h / 2
        const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2)
        const maxDist = Math.sqrt(cx ** 2 + cy ** 2)
        const gradient = 1 - dist / maxDist
        const wave = Math.sin(x * 0.06) * Math.cos(y * 0.04) * 0.32
        const bayer = [
          [0, 2],
          [3, 1],
        ][y % 2][x % 2] / 4
        const val = gradient + wave
        const d = val > bayer ? darkVal : lightVal
        data[idx] = d
        data[idx + 1] = d
        data[idx + 2] = d
        data[idx + 3] = 255
      }
    }
    ctx.putImageData(img, 0, 0)
  }, [resolvedTheme])

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between border-b-2 border-foreground px-4 py-2">
        <span className="text-[10px] font-mono tracking-widest text-muted-foreground uppercase">
          thermal_map.dither
        </span>
        <span className="text-[10px] font-mono tracking-widest text-muted-foreground">320x240</span>
      </div>
      <div className="flex-1 flex items-center justify-center p-4 bg-background overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-auto"
          style={{ imageRendering: "pixelated" }}
          role="img"
          aria-label="Dithered thermal map visualization of the GPU fleet"
        />
      </div>
    </div>
  )
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease },
  }),
}

export function HeroBento() {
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
          {"// SECTION: LIVE_FLEET"}
        </span>
        <div className="flex-1 border-t border-border" />
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">002</span>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 md:grid-cols-2 border-2 border-foreground"
      >
        <motion.div custom={0} variants={cardVariants} className="border-b-2 md:border-r-2 border-foreground min-h-[280px]">
          <TerminalCard />
        </motion.div>
        <motion.div custom={1} variants={cardVariants} className="border-b-2 border-foreground min-h-[280px]">
          <MetricsCard />
        </motion.div>
        <motion.div custom={2} variants={cardVariants} className="md:border-r-2 border-foreground min-h-[280px] border-b-2 md:border-b-0">
          <StatusCard />
        </motion.div>
        <motion.div custom={3} variants={cardVariants} className="min-h-[280px]">
          <DitherCard />
        </motion.div>
      </motion.div>
    </section>
  )
}
