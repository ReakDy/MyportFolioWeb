export default function Button({ href, children, variant = 'primary', className = '', ...rest }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400'
  const v = variant === 'primary'
    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50'
    : 'border border-slate-300 dark:border-white/20 hover:bg-slate-200/60 dark:hover:bg-white/10'
  const cls = `${base} ${v} ${className}`
  return href ? <a href={href} className={cls} {...rest}>{children}</a> : <button className={cls} {...rest}>{children}</button>
}
