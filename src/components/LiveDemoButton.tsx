import Icon from './Icon'

interface LiveDemoButtonProps {
  url?: string
  className?: string
}

export default function LiveDemoButton({ url, className = '' }: LiveDemoButtonProps) {
  const label = (
    <>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.15)]" />
      View Live
      <Icon name="external" size={15} />
    </>
  )

  const styles = `inline-flex items-center justify-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-2 text-sm font-semibold text-accent transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent/20 ${className}`

  if (!url) {
    return (
      <span
        title="Add the deployed URL in src/data/portfolio.ts"
        aria-label="Live demo link not added yet"
        className={`${styles} cursor-not-allowed opacity-55 hover:translate-y-0`}
      >
        {label}
      </span>
    )
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={styles}>
      {label}
    </a>
  )
}
