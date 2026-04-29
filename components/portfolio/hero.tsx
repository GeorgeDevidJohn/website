"use client"

import Image from "next/image"
import { ArrowDownRight, MapPin } from "lucide-react"
import { motion } from "framer-motion"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.4, 0.25, 1] },
  }),
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] },
  },
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto w-full max-w-6xl px-6 pt-16 pb-20 md:pt-24 md:pb-32"
    >
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-foreground" />
            </span>
            Open to opportunities
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-serif text-5xl leading-[1.05] tracking-tight text-balance md:text-7xl"
          >
            Building the cloud,
            <br />
            <span className="italic text-muted-foreground">one network at a time.</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            I&apos;m George — an IT engineer working at the intersection of{" "}
            <span className="text-foreground">Microsoft Azure</span>,{" "}
            <span className="text-foreground">network architecture</span>, and{" "}
            <span className="text-foreground">full-stack development</span>. I design scalable, secure
            cloud systems and ship the apps that run on them.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              View my work
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-md"
            >
              Contact me
            </a>
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted-foreground"
          >
            <div className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Toronto, Canada
            </div>
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
              Azure AZ-104 focused
            </div>
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
              4+ yrs experience
            </div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={scaleIn}
          className="md:col-span-5"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-border bg-muted transition-transform duration-500 hover:scale-[1.02]">
            <Image
              src="/portrait.png"
              alt="Portrait of George Devid John"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/5"
            />
          </div>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 flex items-center justify-between text-xs text-muted-foreground"
          >
            <span className="font-mono">/ portrait — 2026</span>
            <span className="font-mono">TOR · 43.65°N</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
