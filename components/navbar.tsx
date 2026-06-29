"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

const LINKS = [
  { label: "Instances", href: "#instances" },
  { label: "Architecture", href: "#architecture" },
  { label: "Docs", href: "#docs" },
  { label: "FAQ", href: "#faq" },
]

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex items-center justify-center w-6 h-6 bg-foreground text-background">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 1L13 13H1L7 1Z" stroke="currentColor" strokeWidth="1.5" />
          <line x1="4.5" y1="9" x2="9.5" y2="9" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </span>
      <span className="text-xs font-mono tracking-[0.25em] uppercase font-bold">ANKA</span>
    </div>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full px-4 pt-4 lg:px-6 lg:pt-6"
    >
      <nav className="w-full border-2 border-foreground bg-background/85 backdrop-blur-md px-5 py-3 lg:px-8">
        <div className="flex items-center justify-between">
          <Logo />

          <div className="hidden md:flex items-center gap-8">
            {LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs font-mono tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#"
              className="hidden sm:block text-xs font-mono tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Log In
            </a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="hidden sm:block bg-foreground text-background px-4 py-2 text-xs font-mono tracking-widest uppercase"
            >
              Launch Console
            </motion.a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden flex items-center justify-center w-8 h-8 border border-foreground/30"
              aria-label="Toggle menu"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-1 pt-4 mt-4 border-t-2 border-foreground">
                {LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="py-2 text-xs font-mono tracking-widest uppercase text-muted-foreground hover:text-foreground"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#"
                  className="mt-2 bg-foreground text-background px-4 py-2.5 text-center text-xs font-mono tracking-widest uppercase"
                >
                  Launch Console
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.div>
  )
}
