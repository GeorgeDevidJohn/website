"use client"

import { SectionHeader } from "./section-header"
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animate-on-scroll"

const roles = [
  {
    company: "Concentrix",
    title: "Senior Technical Support Representative",
    period: "Oct 2024 — Present",
    location: "Canada",
    bullets: [
      "Deliver frontline technical support for technology clients across hardware, software, and network troubleshooting.",
      "Handle inquiries via phone, chat, and email while maintaining strong CSAT and first-call resolution metrics.",
      "Guide customers through remote diagnostics, escalations, and CRM-documented resolutions to grow the knowledge base.",
      "Collaborate cross-functionally to surface recurring issues and improve overall product reliability.",
    ],
  },
  {
    company: "Kalliope Immigrations",
    title: "IT Support Assistant",
    period: "Apr 2024 — Oct 2024",
    location: "Markham, ON",
    bullets: [
      "Provided Level 1 support across Windows 10/11, Microsoft Office, printers, and email systems.",
      "Administered Microsoft 365 (Outlook, Teams, SharePoint) — accounts, access, and collaboration tooling.",
      "Performed recurring server maintenance: backups, patching, access checks, and system monitoring.",
      "Managed Active Directory provisioning, password resets, and group policy updates.",
      "Supported VPN/MFA configuration and championed cybersecurity best practices internally.",
    ],
  },
  {
    company: "Lamina Solutions",
    title: "Software Developer (Intern) · Cloud & DevOps",
    period: "Sep 2023 — Apr 2024",
    location: "Ontario, Canada",
    bullets: [
      "Built full-stack apps with Next.js, Spring Boot, and MySQL — scalable and responsive across environments.",
      "Designed Azure DevOps CI/CD pipelines covering build, test, containerization, and deployment.",
      "Containerized frontends and backends with Docker, pushing versioned images to Azure Container Registry.",
      "Deployed workloads to Azure Kubernetes Service (AKS) using Deployment and Service manifests.",
      "Configured secure service connections, secrets, and RBAC across Azure DevOps, ACR, and AKS.",
      "Implemented monitoring and alerting via Azure Monitor and Application Insights for proactive ops.",
    ],
  },
  {
    company: "Experion Technologies",
    title: "Associate Software Engineer",
    period: "Mar 2021 — Feb 2022",
    location: "Kochi, India",
    bullets: [
      "Developed and maintained enterprise apps with Java, Angular 13, ASP.NET, and MySQL.",
      "Reviewed and optimized codebases to reduce recurring production issues and improve performance.",
      "Led system monitoring, incident management, and production support for the team.",
      "Used Jira and Confluence for sprints, bug tracking, and shared documentation.",
      "Worked on remote dev/prod environments via Azure VMs for debugging and support.",
      "Mentored teammates, drove unit testing practices, and built POCs for client-requested features.",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
      <AnimateOnScroll>
        <SectionHeader index="02" title="Experience" subtitle="Where I've worked" />
      </AnimateOnScroll>

      <StaggerContainer className="mt-12 space-y-10">
        {roles.map((role) => (
          <StaggerItem key={`${role.company}-${role.period}`}>
            <div className="grid grid-cols-1 gap-6 border-b border-border pb-10 last:border-b-0 md:grid-cols-12 transition-all duration-300 hover:bg-muted/30 -mx-4 px-4 rounded-xl">
              <div className="md:col-span-4">
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {role.period}
                </div>
                <h3 className="mt-2 font-serif text-2xl tracking-tight md:text-3xl">
                  {role.company}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{role.location}</p>
              </div>

              <div className="md:col-span-8">
                <p className="text-base font-medium text-foreground">{role.title}</p>
                <ul className="mt-4 space-y-2.5">
                  {role.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="relative pl-5 text-sm leading-relaxed text-muted-foreground before:absolute before:left-0 before:top-2.5 before:h-1 before:w-1 before:rounded-full before:bg-foreground"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  )
}
