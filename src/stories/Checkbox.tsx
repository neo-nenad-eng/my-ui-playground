type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label: string
  description?: string
  size?: 'sm' | 'md'
}

export function Checkbox({
  label,
  description,
  size = 'md',
  className,
  id,
  disabled,
  ...rest
}: CheckboxProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')

  const box = size === 'sm' ? 'size-3.5' : 'size-4'
  const text = size === 'sm' ? 'text-xs' : 'text-sm'

  return (
    <label
      htmlFor={inputId}
      className={`group flex items-start gap-3 select-none ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'} ${className ?? ''}`}
    >
      <input
        id={inputId}
        type="checkbox"
        disabled={disabled}
        className={`${box} mt-0.5 shrink-0 cursor-pointer rounded border-gray-300 accent-gray-900 transition disabled:cursor-not-allowed`}
        {...rest}
      />
      <span>
        <span className={`${text} font-medium text-gray-900 group-hover:text-black transition`}>
          {label}
        </span>
        {description && (
          <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">{description}</span>
        )}
      </span>
    </label>
  )
}
