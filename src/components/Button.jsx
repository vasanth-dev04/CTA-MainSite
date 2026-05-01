import { Link } from 'react-router-dom'

/**
 * Button — reusable CTA button component.
 * @param {string} variant - 'primary' | 'secondary' | 'outline-light' | 'outline-dark'
 * @param {string} to - internal route link
 * @param {string} href - external link
 */
export default function Button({ children, variant = 'primary', to, href, onClick, className = '' }) {
  const base = 'inline-flex items-center gap-2 font-body font-semibold text-sm px-6 py-3.5 rounded-sm transition-all duration-200 cursor-pointer'

  const variants = {
    primary: 'bg-brand text-white hover:bg-brand-dark shadow-sm hover:shadow-md',
    secondary: 'bg-white text-brand hover:bg-gray-50 shadow-sm hover:shadow-md',
    'outline-light': 'border border-white/40 text-white hover:bg-white/10',
    'outline-dark': 'border border-brand text-brand hover:bg-brand hover:text-white',
  }

  const classes = `${base} ${variants[variant]} ${className}`

  if (to) return <Link to={to} className={classes}>{children}</Link>
  if (href) return <a href={href} className={classes}>{children}</a>
  return <button onClick={onClick} className={classes}>{children}</button>
}
