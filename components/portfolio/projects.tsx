"use client"

import Image from "next/image"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import { SectionHeader } from "./section-header"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll"

const projects = [
  {
    number: "01",
    title: "Hub-and-Spoke Network Architecture with Azure Firewall",
    summary:
      "A production-grade enterprise topology: a central hub VNet peered with multiple spokes, with Azure Firewall in the hub inspecting all north-south and east-west traffic. Demonstrates forced tunneling, UDRs, and centralized policy — the gold standard for Azure landing zones.",
    tags: ["Azure Firewall", "VNet Peering", "UDR", "Landing Zone"],
    href: "https://github.com/GeorgeDevidJohn/azure-hands-on-projects/tree/main/Hub-and-Spoke%20Architecture%20with%20Azure%20Firewall",
  },
  {
    number: "02",
    title: "Secure 3-Tier Application Architecture on Azure",
    summary:
      "A classic presentation–logic–data application built end-to-end on Azure with strict network isolation. Each tier lives in its own subnet with NSG rules permitting only required flows, and the database has zero public exposure — defence-in-depth, by the book.",
    tags: ["NSG", "Subnetting", "Defence-in-Depth", "VNet"],
    href: "https://github.com/GeorgeDevidJohn/azure-hands-on-projects/tree/main/Secure%203%20Tier%20Application%20using%20Azure",
  },
  {
    number: "03",
    title: "Azure Application Gateway with Path-Based Routing",
    summary:
      "Layer 7 load balancing via Azure Application Gateway with URL path-based rules routing /api/* and /static/* to distinct backend pools behind a single public endpoint. Covers SSL termination, health probes, and WAF — a complete production ingress.",
    tags: ["App Gateway", "Layer 7", "WAF", "SSL Termination"],
    href: "https://github.com/GeorgeDevidJohn/azure-hands-on-projects/tree/main/Azure%20Application%20Gateway%20with%20Path-Based%20Routing",
  },
  {
    number: "04",
    title: "NetShield: ASG–NSG Driven Multi-Tier Security",
    summary:
      "Role-based network micro-segmentation using Application Security Groups paired with NSGs — no IP juggling. VMs are tagged into logical groups (web, app, db) and rules reference them directly, keeping the security model scalable and readable as it grows.",
    tags: ["ASG", "NSG", "Micro-segmentation", "Zero Trust"],
    href: "https://github.com/GeorgeDevidJohn/azure-hands-on-projects/tree/main/NetShield%3A%20ASG%E2%80%93NSG%20Driven%20Multi-Tier%20Security",
  },
  {
    number: "05",
    title: "Auto-Scaling VM Scale Sets with Azure Load Balancer",
    summary:
      "An elastic compute layer using Azure VMSS behind an Azure Load Balancer that scales out under load and back in when traffic drops. Covers custom CPU autoscale rules, instance health monitoring, and rolling upgrade policies — production-grade compute.",
    tags: ["VMSS", "Load Balancer", "Autoscale", "High Availability"],
    href: "https://github.com/GeorgeDevidJohn/azure-hands-on-projects/tree/main/project-01-vmss-load-balancer",
  },
]

const softwareProjects = [
  {
    title: "Nature's Trim",
    summary:
      "Lawn care business site for Mississauga, Brampton, and Etobicoke — services, before/after transformations, testimonials, and online quote booking.",
    href: "https://naturestrim.ca/",
    image: "/projects/natures-trim.png",
    tags: ["Next.js", "Local Business", "Lead Gen"],
  },
  {
    title: "St. Thomas Malankara Catholic Church",
    summary:
      "Parish website for the London Malankara Catholic community — mass schedule, events, news, catechism, and registration.",
    href: "https://www.stthomaslondon.ca/",
    image: "/projects/st-thomas-church.png",
    tags: ["Next.js", "Community", "CMS"],
  },
  {
    title: "The TiNY HUB",
    summary:
      "Café and brunch spot in Tiny Township, Ontario — menu highlights, hours, directions, and guest reviews in a warm, local-first layout.",
    href: "https://thetinyhub.vercel.app/",
    image: "/projects/the-tiny-hub.png",
    tags: ["Next.js", "Hospitality", "Vercel"],
  },
  {
    title: "Health Dialogue Kozhikode",
    summary:
      "Mental wellness centre in Kerala — therapy services, team profiles, booking, and compassionate care positioning for individuals and families.",
    href: "https://www.healthdialogue.org/",
    image: "/projects/health-dialogue.png",
    tags: ["Next.js", "Healthcare", "Booking"],
  },
  {
    title: "ChromaCut AI",
    summary:
      "Browser-based chroma key tool — strip video backgrounds with FFmpeg WebAssembly locally, no uploads, transparent WEBM export.",
    href: "https://video-background-rem.vercel.app/",
    image: "/projects/chromacut.png",
    tags: ["Next.js", "WebAssembly", "FFmpeg"],
  },
]

export function Projects() {
  return (
    <section id="projects" className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <AnimateOnScroll>
        <SectionHeader index="04" title="Projects" subtitle="Selected Azure work" />
      </AnimateOnScroll>

      <StaggerContainer className="mt-4">
        {projects.map((p) => (
          <StaggerItem key={p.number}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group grid grid-cols-1 items-start gap-4 border-b border-border py-8 transition-all duration-300 hover:bg-muted/40 md:grid-cols-12 md:gap-8 md:py-10 -mx-4 px-4 rounded-xl"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-xs text-muted-foreground">{p.number}</span>
              </div>

              <div className="md:col-span-7">
                <h3 className="font-serif text-2xl leading-tight tracking-tight text-balance md:text-3xl transition-colors group-hover:text-foreground">
                  {p.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                  {p.summary}
                </p>
              </div>

              <div className="md:col-span-3">
                <ul className="flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors group-hover:border-foreground/30"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-1 md:flex md:justify-end">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <AnimateOnScroll className="mt-20 md:mt-28">
        <div className="flex flex-col gap-3 border-b border-border pb-6 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-muted-foreground">04b</span>
            <h3 className="font-serif text-3xl tracking-tight md:text-4xl">Software Projects</h3>
          </div>
          <p className="font-serif italic text-muted-foreground md:text-lg">Live websites</p>
        </div>
      </AnimateOnScroll>

      <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {softwareProjects.map((p) => (
          <StaggerItem key={p.href}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted">
                <Image
                  src={p.image}
                  alt={`${p.title} website preview`}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h4 className="font-serif text-xl leading-tight tracking-tight text-balance md:text-2xl">
                  {p.title}
                </h4>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {p.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors group-hover:border-foreground/30"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                  Visit live site
                  <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <AnimateOnScroll delay={0.3} className="mt-10 flex justify-center">
        <a
          href="https://github.com/GeorgeDevidJohn/"
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground hover:shadow-md"
        >
          View all on GitHub
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </AnimateOnScroll>
    </section>
  )
}
