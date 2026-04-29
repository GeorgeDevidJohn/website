"use client"

import { SectionHeader } from "./section-header"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll"

const skillGroups = [
  {
    category: "Technical & IT Operations",
    skills: [
      "Level I & II Technical Support",
      "Remote & Desktop Troubleshooting",
      "Ticket Management (SLA-driven)",
      "Customer Support & Partner Enablement",
      "Root Cause Analysis",
      "Testing & QA Support",
      "RMA Coordination Support",
      "Process Improvement",
    ],
  },
  {
    category: "Infrastructure & Networking",
    skills: [
      "Network Troubleshooting",
      "TCP/IP",
      "DNS",
      "DHCP",
      "VPN",
      "Wi-Fi",
      "LAN / WAN",
      "VLANs",
      "Firewalls",
      "System & Device Diagnostics",
    ],
  },
  {
    category: "Microsoft & Systems",
    skills: [
      "Windows 10 / 11",
      "Windows Server",
      "Linux",
      "Microsoft 365",
      "Active Directory",
      "Identity & Access Management",
      "MFA",
      "RBAC",
      "AD Concepts",
    ],
  },
  {
    category: "Cloud & Systems Operations",
    skills: [
      "Microsoft Azure",
      "Azure VMs",
      "Azure Networking",
      "Azure Storage",
      "Azure CLI",
      "System Monitoring",
      "Virtual Infrastructure Support",
    ],
  },
  {
    category: "Security & Identity",
    skills: ["MFA", "RBAC", "IAM", "Access Control Concepts"],
  },
  {
    category: "Tools & Platforms",
    skills: [
      "Jira",
      "Service Desk Tools",
      "PowerShell",
      "Knowledge Base Documentation",
    ],
  },
]

export function Skills() {
  return (
    <section id="skills" className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <AnimateOnScroll>
        <SectionHeader index="03" title="Skills" subtitle="What I work with" />
      </AnimateOnScroll>

      <StaggerContainer className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-12">
        {skillGroups.map((group, idx) => (
          <StaggerItem
            key={group.category}
            className="md:col-span-12 md:grid md:grid-cols-12 md:gap-8 md:border-b md:border-border md:pb-10 md:last:border-b-0"
          >
            <div className="md:col-span-4">
              <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {String(idx + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-2 font-serif text-2xl tracking-tight md:text-3xl">
                {group.category}
              </h3>
            </div>

            <div className="mt-4 md:col-span-8 md:mt-0">
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border bg-background px-3.5 py-1.5 text-sm text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground hover:shadow-sm cursor-default"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}
