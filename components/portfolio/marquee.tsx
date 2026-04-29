const skills = [
  "Microsoft Azure",
  "Azure Firewall",
  "Virtual Networks",
  "AKS",
  "Bicep",
  "CI/CD",
  "Next.js",
  "React",
  "Node.js",
  "Spring Boot",
  "Docker",
  "Kubernetes",
  "Active Directory",
  "Microsoft Entra ID",
  "Azure DevOps",
  "MongoDB",
  "MySQL",
]

export function Marquee() {
  return (
    <section
      aria-label="Skills"
      className="border-y border-border bg-background py-6"
    >
      <div className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
        />
        <div className="flex animate-[marquee_40s_linear_infinite] gap-10 whitespace-nowrap">
          {[...skills, ...skills].map((s, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3 font-serif text-2xl tracking-tight text-foreground"
            >
              {s}
              <span aria-hidden className="text-muted-foreground">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
