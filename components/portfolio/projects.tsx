"use client"

import { ArrowUpRight } from "lucide-react"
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
