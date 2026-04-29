"use client"

import { ArrowUpRight, Award, BadgeCheck, Cloud, Cpu, Sparkles } from "lucide-react"
import { SectionHeader } from "./section-header"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll"

type Cert = {
  icon: typeof Cloud
  title: string
  issuer: string
  status: string
  description: string
  credentialId?: string
  href?: string
}

const certs: Cert[] = [
  {
    icon: Cloud,
    title: "Microsoft Azure Administrator (AZ-104)",
    issuer: "Microsoft",
    status: "In progress",
    description:
      "Hands-on focus on identity, governance, storage, compute, virtual networking, and monitoring across Azure.",
  },
  {
    icon: Sparkles,
    title: "Getting Started with Generative AI in Azure",
    issuer: "Microsoft",
    status: "Issued Apr 2026",
    description:
      "Foundations of generative AI on Azure — model selection, prompt engineering, and integrating Azure OpenAI into real workloads.",
    credentialId: "07RUVCQKNL9R",
    href: "https://www.coursera.org/account/accomplishments/verify/07RUVCQKNL9R",
  },
  {
    icon: Cpu,
    title: "Introduction to Computers",
    issuer: "Microsoft",
    status: "Issued Apr 2026",
    description:
      "Core computing concepts — hardware, software, operating systems, networking basics, and the building blocks of modern IT.",
    credentialId: "EZLC09H4Z7VQ",
    href: "https://www.coursera.org/account/accomplishments/verify/EZLC09H4Z7VQ",
  },
  {
    icon: BadgeCheck,
    title: "Azure Fundamentals Track",
    issuer: "Microsoft Learn",
    status: "Self-paced",
    description:
      "Foundational coverage of cloud concepts, core Azure services, security, privacy, compliance, and pricing.",
  },
  {
    icon: Award,
    title: "Full-Stack Web Development",
    issuer: "Project-based",
    status: "Practitioner",
    description:
      "Production work in React, Next.js, Node.js, Spring Boot, MongoDB, MySQL, and Azure DevOps CI/CD.",
  },
]

export function Certifications() {
  return (
    <section
      id="certifications"
      className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28"
    >
      <AnimateOnScroll>
        <SectionHeader
          index="06"
          title="Certifications"
          subtitle="Credentials & focus areas"
        />
      </AnimateOnScroll>

      <StaggerContainer className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {certs.map((c) => {
          const Icon = c.icon
          const Inner = (
            <div className="flex h-full flex-col">
              <div className="mb-5 flex items-start justify-between">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background transition-all duration-300 group-hover:border-foreground/30 group-hover:scale-110">
                  <Icon className="h-4 w-4" aria-hidden />
                </div>
                {c.href ? (
                  <ArrowUpRight
                    className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                ) : null}
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {c.issuer} · {c.status}
              </span>
              <h3 className="mt-2 font-serif text-xl leading-tight tracking-tight text-balance">
                {c.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {c.description}
              </p>
              {c.credentialId ? (
                <div className="mt-5 border-t border-border pt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Credential ID · {c.credentialId}
                </div>
              ) : null}
            </div>
          )
          return (
            <StaggerItem key={c.title}>
              {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-lg"
                >
                  {Inner}
                </a>
              ) : (
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-lg">
                  {Inner}
                </div>
              )}
            </StaggerItem>
          )
        })}
      </StaggerContainer>
    </section>
  )
}
