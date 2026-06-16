type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: string
  hint?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
  icon?: React.ReactNode
}

export function Input({
  label,
  hint,
  error,
  size = 'md',
  icon,
  className,
  id,
  disabled,
  ...rest
}: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  const base = 'w-full rounded-xl border bg-white text-gray-900 placeholder:text-gray-400 transition-all outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400'

  const sizes = {
    sm: 'h-8 px-3 text-xs',
    md: 'h-10 px-3.5 text-sm',
    lg: 'h-12 px-4 text-base',
  }[size]

  const state = error
    ? 'border-red-300 focus:border-red-400 focus:ring-red-500/20'
    : 'border-gray-200 hover:border-gray-300 focus:border-gray-900 focus:ring-gray-900/10'

  const iconPadding = icon ? 'pl-10' : ''

  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={`${base} ${sizes} ${state} ${iconPadding}`}
          disabled={disabled}
          {...rest}
        />
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
      {!error && hint && <p className="mt-1.5 text-xs text-gray-400">{hint}</p>}
    </div>
  )
}
