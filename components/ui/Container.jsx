export default function Container({ as: As = 'div', className = '', children }) {
  return (
    <As className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </As>
  )
}
