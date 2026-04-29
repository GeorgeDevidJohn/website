"use client"

import { SectionHeader } from "./section-header"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll"

const highlights = [
  {
    label: "Cloud Infrastructure",
    body: "Hands-on with Azure VMs, Storage, Networking, RBAC, Entra ID, App Services, Functions, and Azure Monitor. Currently focused on the AZ-104 administrator track.",
  },
  {
    label: "Full-Stack Engineering",
    body: "Production experience shipping React, Next.js, Node.js, Spring Boot, and MongoDB applications backed by automated CI/CD pipelines.",
  },
  {
    label: "Networking & Support",
    body: "Solid foundation in IP routing, DNS, VLANs and firewalls — sharpened by years of supporting North American clients through complex connectivity issues.",
  },
  {
    label: "DevOps Mindset",
    body: "Comfortable with Docker, AKS, Bicep, and Azure DevOps — designing pipelines that build, test, containerize, and deploy with minimal friction.",
  },
]

export function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <AnimateOnScroll>
        <SectionHeader index="01" title="About" subtitle="A little about me" />
      </AnimateOnScroll>

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <AnimateOnScroll delay={0.1}>
            <p className="font-serif text-2xl leading-snug text-balance text-foreground md:text-3xl">
              I&apos;m an IT professional who enjoys the messy, interesting{" "}
              <span className="italic text-muted-foreground">middle ground</span> between writing
              applications and running the infrastructure they live on.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                My background blends full-stack development, network engineering, and cloud
                administration. I&apos;ve built scalable web apps with React and Next.js, kept
                enterprise systems healthy through hands-on support, and now design cloud-native
                environments on Microsoft Azure.
              </p>
              <p>
                Recently I&apos;ve gone deep on Azure — specifically Azure Administration (AZ-104).
                That means VMs, storage, virtual networks, RBAC and Entra ID, serverless with
                Functions and App Services, monitoring and cost control, and deployments through
                Bicep and CI/CD pipelines.
              </p>
              <p>
                I love combining application development with cloud and infrastructure work to ship
                systems that are scalable, secure, and genuinely useful — and I&apos;m currently open
                to opportunities in <span className="text-foreground">Full-Stack Development</span>,{" "}
                <span className="text-foreground">Cloud Engineering</span>, and{" "}
                <span className="text-foreground">Azure-based solutions</span>.
              </p>
            </div>
          </AnimateOnScroll>
        </div>

        <div className="md:col-span-5">
          <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-1">
            {highlights.map((h) => (
              <StaggerItem key={h.label}>
                <div className="rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-md">
                  <div className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {h.label}
                  </div>
                  <p className="text-sm leading-relaxed text-foreground">{h.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
