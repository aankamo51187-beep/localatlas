export default function CardGrid({ cols = 'lg:grid-cols-4', className = '', children }) {
  return (
    <div className={`grid grid-cols-2 sm:grid-cols-3 ${cols} gap-4 lg:gap-5 ${className}`}>
      {children}
    </div>
  )
}
