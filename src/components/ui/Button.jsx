const SIZES = {
  sm: 'h-7 px-2.5 text-label',
  md: 'h-9 px-3.5 text-body-sm',
  lg: 'h-[38px] px-4 text-body-sm',
};

const VARIANTS = {
  primary: 'bg-blue-500 text-white hover:bg-blue-600',
  secondary: 'bg-cream-50 text-ink-900 border border-cream-400 hover:bg-cream-200',
  ghost: 'text-ink-700 hover:bg-cream-200',
  inverse: 'bg-ink-900 text-cream-50 hover:bg-ink-700',
  destructive: 'bg-danger-500 text-white hover:bg-danger-600',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-md font-medium',
        'transition-all duration-fast ease-out active:scale-[0.98]',
        'focus-visible:outline-none focus-visible:shadow-focus',
        'disabled:pointer-events-none disabled:opacity-50',
        SIZES[size],
        VARIANTS[variant],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}
