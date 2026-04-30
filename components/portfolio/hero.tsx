"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { ArrowDownRight, MapPin, Volume2, VolumeX } from "lucide-react"
import { motion } from "framer-motion"

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.1,
      ease: [0.25, 0.4, 0.25, 1] as any,
    },
  }),
}

const scaleIn = {
  // Keep this animation free of transforms so the floating <video> (position: fixed)
  // stays aligned to the viewport across browsers.
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] as any },
  },
}

export function Hero() {
  const heroSlotRef = useRef<HTMLDivElement | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const overlayRef = useRef<HTMLDivElement | null>(null)

  const ASPECT_W = 4
  const ASPECT_H = 5
  const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

  const [isFloating, setIsFloating] = useState(false)
  const [isMuted, setIsMuted] = useState(false) // default: unmuted (autoplay may still be blocked by browsers)
  const [overlayRect, setOverlayRect] = useState<{
    top: number
    left: number
    width: number
    height: number
  } | null>(null)

  const computeHeroRect = () => {
    const slot = heroSlotRef.current
    if (!slot) return null
    const r = slot.getBoundingClientRect()
    return { top: r.top, left: r.left, width: r.width, height: r.height }
  }

  const computeFloatingRect = () => {
    const vw = window.innerWidth
    const vh = window.innerHeight
    // Make the mini-player a bit larger while keeping it responsive.
    // Aspect ratio is 4:5 (width:height).
    const baseWidth = vw < 640 ? vw * 0.35 : vw * 0.28
    let floatingWidth = clamp(baseWidth, 220, 340)
    let floatingHeight = (floatingWidth * ASPECT_H) / ASPECT_W

    // Never let the mini-player get too tall for the viewport.
    const maxHeight = vh * 0.45
    if (floatingHeight > maxHeight) {
      floatingHeight = maxHeight
      floatingWidth = (floatingHeight * ASPECT_W) / ASPECT_H
    }

    // Keep it out of the way on smaller screens (common for fixed mobile UI),
    // but nudge slightly lower on desktop.
    const marginBottom = vw < 640 ? 74 : 16
    const marginRight = 24

    const left = Math.max(marginRight, vw - floatingWidth - marginRight)
    const top = Math.max(marginBottom, vh - floatingHeight - marginBottom)
    return { top, left, width: floatingWidth, height: floatingHeight }
  }

  const syncOverlayRect = () => {
    if (isFloating) {
      setOverlayRect(computeFloatingRect())
      return
    }
    const heroRect = computeHeroRect()
    if (heroRect) setOverlayRect(heroRect)
  }

  useEffect(() => {
    // Scroll detection: when the hero portrait slot leaves the viewport, switch to floating mode.
    const slot = heroSlotRef.current
    if (!slot) return

    const obs = new IntersectionObserver(([entry]) => {
      setIsFloating(!entry.isIntersecting)
    }, { threshold: 0 })

    obs.observe(slot)
    return () => obs.disconnect()
  }, [])

  useLayoutEffect(() => {
    syncOverlayRect()

    const onResize = () => syncOverlayRect()
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFloating])

  useEffect(() => {
    if (isFloating) return

    // While the hero slot is visible, keep the overlay aligned with small scroll movements.
    let raf = 0
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = window.requestAnimationFrame(() => {
        syncOverlayRect()
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFloating])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    // Attempt autoplay immediately.
    v.muted = isMuted
    const playAttempt = async () => {
      try {
        await v.play()
      } catch {
        // If autoplay with sound is blocked, fall back to muted so the video can still start.
        if (!v.muted) {
          v.muted = true
          setIsMuted(true)
        }
      }
    }
    playAttempt()
  }, [])

  const toggleMute = async () => {
    const v = videoRef.current
    if (!v) return

    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    v.muted = nextMuted

    // If the user unmutes, ensure playback continues.
    if (!nextMuted) {
      try {
        await v.play()
      } catch {
        // If playback is blocked again, the user can click the button to retry.
      }
    }
  }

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
              href="/George-Devid-John-Resume.pdf"
              download="George Devid John Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-md"
            >
              Resume here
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
          <div ref={heroSlotRef} className="relative mx-auto aspect-[4/5] w-full max-w-md">
            {/* Ref is attached to the actual aspect-ratio box so bounding rect stays correct on scroll. */}

            <div
              ref={overlayRef}
              style={
                overlayRect
                  ? {
                      top: overlayRect.top,
                      left: overlayRect.left,
                      width: overlayRect.width,
                      height: overlayRect.height,
                      transition:
                        "top 500ms ease, left 500ms ease, width 500ms ease, height 500ms ease, opacity 200ms ease",
                      willChange: "top, left, width, height",
                    }
                  : undefined
              }
              className={[
                "fixed z-50 overflow-hidden",
                // Hide until we have a computed rect to place it correctly.
                overlayRect ? "opacity-100" : "opacity-0 pointer-events-none",
              ].join(" ")}
            >
              <video
                ref={videoRef}
                src="/output.webm"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
                aria-label="Portrait video of George Devid John"
              />

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                className="absolute left-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-background/70 text-foreground shadow backdrop-blur-sm transition-transform duration-150 hover:scale-105"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 flex items-center justify-between text-xs text-muted-foreground"
          >
            
          </motion.div>
        </motion.div>
      </div>

    </section>
  )
}
