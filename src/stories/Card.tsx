type CardProps = {
  children: React.ReactNode
  title?: string
  description?: string
  variant?: 'default' | 'outlined' | 'elevated' | 'filled'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  className?: string
}

export function Card({
  children,
  title,
  description,
  variant = 'default',
  padding = 'md',
  className,
}: CardProps) {
  const base = 'rounded-2xl overflow-hidden transition-all'

  const variants = {
    default: 'bg-white border border-gray-200/80',
    outlined: 'bg-white/50 border-2 border-gray-200',
    elevated: 'bg-white shadow-xl shadow-gray-200/50 ring-1 ring-gray-100',
    filled: 'bg-gray-50 border border-gray-100',
  }[variant]

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }[padding]

  const hasHeader = title || description

  return (
    <div className={`${base} ${variants} ${paddings} ${className ?? ''}`}>
      {hasHeader && (
        <div className={children ? 'mb-5' : ''}>
          {title && <h3 className="text-base font-semibold tracking-tight text-gray-900">{title}</h3>}
          {description && <p className="mt-1 text-sm leading-relaxed text-gray-500">{description}</p>}
        </div>
      )}
      {children}
    </div>
  )
}
