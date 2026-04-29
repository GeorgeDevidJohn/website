"use client"

import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll"

const links = [
  {
    icon: Mail,
    label: "Email",
    value: "gthekkineth@gmail.com",
    href: "mailto:gthekkineth@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (437) 268-7301",
    href: "tel:+14372687301",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "in/george-devid",
    href: "https://www.linkedin.com/in/george-devid/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@GeorgeDevidJohn",
    href: "https://github.com/GeorgeDevidJohn/",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Toronto, Canada",
    href: undefined,
  },
]

export function Contact() {
  return (
    <section id="contact" className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <AnimateOnScroll>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                07 / Contact
              </span>
              <h2 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight text-balance md:text-7xl">
                Let&apos;s build something
                <br />
                <span className="italic text-muted-foreground">in the cloud.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                I&apos;m currently open to opportunities in Full-Stack Development, Cloud Engineering,
                and Azure-based solutions. If you&apos;re hiring or just want to talk shop — my inbox
                is always open.
              </p>

              <a
                href="mailto:gthekkineth@gmail.com"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                Say hello
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </AnimateOnScroll>
          </div>

          <div className="md:col-span-5">
            <AnimateOnScroll delay={0.2}>
              <ul className="divide-y divide-border rounded-2xl border border-border overflow-hidden">
                {links.map((l) => {
                  const Icon = l.icon
                  const Item = (
                    <div className="flex items-center justify-between gap-4 px-5 py-4">
                      <div className="flex items-center gap-4">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background transition-all duration-300 group-hover:border-foreground/30 group-hover:scale-110">
                          <Icon className="h-4 w-4" aria-hidden />
                        </span>
                        <div>
                          <div className="text-xs uppercase tracking-widest text-muted-foreground">
                            {l.label}
                          </div>
                          <div className="text-sm font-medium text-foreground">{l.value}</div>
                        </div>
                      </div>
                      {l.href ? (
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                      ) : null}
                    </div>
                  )
                  return (
                    <li key={l.label}>
                      {l.href ? (
                        <a
                          href={l.href}
                          target={l.href.startsWith("http") ? "_blank" : undefined}
                          rel={l.href.startsWith("http") ? "noreferrer noopener" : undefined}
                          className="group block transition-colors hover:bg-muted/40"
                        >
                          {Item}
                        </a>
                      ) : (
                        <div className="group">{Item}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </AnimateOnScroll>
          </div>
        </div>

        <AnimateOnScroll delay={0.3}>
          <footer className="mt-20 flex flex-col items-start justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row md:items-center">
            <span className="font-mono">© {new Date().getFullYear()} George Devid John</span>
            <span className="font-mono">Designed & built in Toronto</span>
          </footer>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
