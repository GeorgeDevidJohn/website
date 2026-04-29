interface SectionHeaderProps {
  index: string
  title: string
  subtitle?: string
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-border pb-6 md:flex-row md:items-end md:justify-between md:gap-8">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-xs text-muted-foreground">{index}</span>
        <h2 className="font-serif text-4xl tracking-tight md:text-5xl">{title}</h2>
      </div>
      {subtitle ? (
        <p className="font-serif italic text-muted-foreground md:text-lg">{subtitle}</p>
      ) : null}
    </div>
  )
}
