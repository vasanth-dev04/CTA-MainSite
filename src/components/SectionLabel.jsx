/**
 * SectionLabel — small eyebrow text above headings.
 * @param {string} children - label text
 * @param {boolean} light - use light (white) color variant
 */
export default function SectionLabel({ children, light = false }) {
  return (
    <div className={`section-label mb-4 ${light ? 'text-white/60' : 'text-brand/60'}`}>
      {/* <span className={`inline-block w-5 h-px ${light ? 'bg-white/40' : 'bg-brand/40'}`} /> */}
      {children}
    </div>
  )
}
