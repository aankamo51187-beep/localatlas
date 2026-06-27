export default function Badge({ tone = 'default', className = '', children, ...rest }) {
  const tones = {
    default: 'bg-white/95 text-slate-800 border-white/60',
    open: 'bg-emerald-500 text-white border-transparent',
    closed: 'bg-slate-900/85 text-white border-transparent backdrop-blur',
    verified: 'bg-blue-600 text-white border-transparent',
    region: 'bg-white/95 text-slate-700 border-white/40 backdrop-blur',
    new: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    soft: 'bg-blue-50 text-blue-700 border-blue-100',
  }
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold border shadow-sm ${tones[tone]} ${className}`}
      {...rest}
    >
      {children}
    </span>
  )
}
