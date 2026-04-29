"use client"

import { SectionHeader } from "./section-header"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll"

const education = [
  {
    school: "Humber College",
    degree: "Master's Degree, Information Technology",
    period: "Sep 2022 — Apr 2024",
    location: "Toronto, Canada",
  },
  {
    school: "Rajagiri School of Engineering & Technology",
    degree: "B.Tech, Electrical, Electronics and Communications Engineering",
    period: "2016 — 2020",
    location: "Kochi, India",
  },
  {
    school: "Viswajyothi CMI Public School",
    degree: "High School Diploma, Computer Science",
    period: "2014 — 2016",
    location: "Kerala, India",
  },
]

export function Education() {
  return (
    <section id="education" className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <AnimateOnScroll>
        <SectionHeader index="05" title="Education" subtitle="Where I studied" />
      </AnimateOnScroll>

      <StaggerContainer className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {education.map((e) => (
          <StaggerItem key={e.school}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-lg">
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {e.period}
              </span>
              <h3 className="mt-3 font-serif text-xl leading-tight tracking-tight text-balance">
                {e.school}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{e.degree}</p>
              <span className="mt-auto pt-4 text-xs text-muted-foreground">{e.location}</span>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}
