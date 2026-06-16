type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline' | 'gradient'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  ...rest
}: ButtonProps) {
  const base = 'inline-flex items-center justify-center font-medium rounded-xl transition-all active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50'

  const variants = {
    primary: 'bg-gray-900 text-white shadow-sm hover:bg-gray-800',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
    ghost: 'bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900',
    danger: 'bg-red-600 text-white shadow-sm hover:bg-red-700',
    outline: 'border-2 border-gray-900 text-gray-900 bg-transparent hover:bg-gray-900 hover:text-white',
    gradient: 'bg-linear-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/30 hover:brightness-110',
  }[variant]

  const sizes = {
    sm: 'h-8 px-3 text-xs gap-1.5',
    md: 'h-10 px-4 text-sm gap-2',
    lg: 'h-12 px-6 text-base gap-2.5',
  }[size]

  return (
    <button
      className={`${base} ${variants} ${sizes} ${className ?? ''}`}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  )
}
