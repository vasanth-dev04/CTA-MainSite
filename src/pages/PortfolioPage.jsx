import SectionLabel from '../components/SectionLabel'
import Button from '../components/Button'
// import { useScrollReveal } from '../hooks/useScrollReveal'

/* Placeholder reel card */
function ReelCard({ brand, type, context, num }) {
  return (
    <div className="group relative bg-white/5 border border-white/10 rounded-sm overflow-hidden hover:border-white/30 transition-all duration-300 cursor-pointer">
      {/* Thumbnail placeholder */}
      <div className="aspect-[9/16] bg-brand/30 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(4,17,120,0.8) 0%, rgba(5,25,196,0.4) 100%)`,
          }} />
        <div className="relative z-10 flex flex-col items-center gap-3">
          {/* Play button */}
          <div className="w-14 h-14 rounded-full border-2 border-white/60 flex items-center justify-center group-hover:bg-white/10 transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
          <span className="font-body text-white/50 text-xs">{num}</span>
        </div>
      </div>
      <div className="p-5">
        <p className="font-display font-bold text-white text-sm mb-1">{brand}</p>
        <p className="font-body text-white/50 text-xs mb-2">{type}</p>
        <p className="font-body text-white/40 text-xs leading-relaxed italic">"{context}"</p>
      </div>
    </div>
  )
}

function WorkCard({ category, title, tags }) {
  return (
    <div className="group bg-surface rounded-sm overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer">
      <div className="aspect-video bg-brand/8 flex items-center justify-center relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #f0f2ff 0%, #e8ecff 100%)' }}>
          <span className="font-display font-bold text-brand/20 text-4xl">{category[0]}</span>
        </div>
        <div className="absolute inset-0 bg-brand opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex items-center justify-center">
          <span className="font-display font-bold text-white text-sm">View Work</span>
        </div>
      </div>
      <div className="p-6">
        <p className="font-body text-xs text-brand font-semibold mb-2 tracking-widest uppercase">{category}</p>
        <p className="font-display font-bold text-gray-900 text-base mb-3">{title}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <span key={tag} className="font-body text-xs text-gray-400 border border-gray-200 px-2 py-0.5 rounded-full">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function PortfolioPage() {
  // const ref1 = useScrollReveal()
  // const ref2 = useScrollReveal()
  // const ref3 = useScrollReveal()

  const reels = [
    { brand: 'Brand Name', type: 'Reel / Brand Campaign', context: 'A brand campaign that achieved significant reach and recall within the first week of launch.', num: '01' },
    { brand: 'Brand Name', type: 'Product Launch Reel', context: 'A product launch reel that drove direct enquiries and boosted e-commerce conversions.', num: '02' },
    { brand: 'Brand Name', type: 'Social Media Content', context: 'Monthly social content that grew organic reach by 3x in two months.', num: '03' },
  ]

  const works = [
    { category: 'Brand Identity', title: 'Full Brand System for F&B Startup', tags: ['Strategy', 'Logo', 'Guidelines'] },
    { category: 'Social Media', title: 'Monthly Retainer — Healthcare Brand', tags: ['Instagram', 'Reels', 'Growth'] },
    { category: 'Performance Marketing', title: 'Meta Ads — Real Estate Lead Gen', tags: ['Meta Ads', 'Lead Gen', 'ROI'] },
    { category: 'Web Design', title: 'Corporate Website — Education Brand', tags: ['Webflow', 'UI/UX', 'SEO'] },
    { category: 'Content Creation', title: 'Product Video Series — D2C Brand', tags: ['Video', 'Reels', 'Carousels'] },
    { category: 'Brand Identity', title: 'Visual Rebrand — Hotel Chain', tags: ['Rebrand', 'Design System', 'Print'] },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #041178 0%, #0519c4 100%)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24">
          <SectionLabel light>✦ Our Work</SectionLabel>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mt-4 mb-6">
            The Work<br />
            <span className="text-white/50">Speaks For Itself.</span>
          </h1>
          <p className="font-body text-white/65 text-lg leading-relaxed max-w-xl">
            A glimpse into the campaigns, brands, and content we've built — for real businesses, with real results.
          </p>
        </div>
      </section>

      {/* Reels section */}
      <section className="py-24" style={{ background: '#041178' }} >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="reveal flex justify-center mb-3"><SectionLabel light>IN MOTION</SectionLabel></div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white text-center leading-tight mb-3 reveal reveal-delay-1">
            Watch The Work<br />Do The Talking.
          </h2>
          <p className="font-body text-white/55 text-center mb-14 reveal reveal-delay-2">
            A glimpse into the content we create — built for real platforms, real audiences, and real results.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {reels.map((reel, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1}`}>
                <ReelCard {...reel} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work grid */}
      <section className="py-24 bg-white" >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="reveal"><SectionLabel>SELECTED WORK</SectionLabel></div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-3 mb-14 reveal reveal-delay-1">
            Brands We've Built.<br />Results We've Delivered.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {works.map((work, i) => (
              <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 4)}`}>
                <WorkCard {...work} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-surface" >
        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <div className="reveal flex justify-center"><SectionLabel>YOUR BRAND NEXT?</SectionLabel></div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-4 mb-4 reveal reveal-delay-1">
            Ready To Be<br />Our Next Success Story?
          </h2>
          <p className="font-body text-gray-500 mb-10 reveal reveal-delay-2">
            Every brand in our portfolio started with one conversation. Let's start yours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center reveal reveal-delay-3">
            <Button variant="primary" to="/contact">Start Your Project →</Button>
            <Button variant="outline-dark" to="/services">Explore Our Services →</Button>
          </div>
        </div>
      </section>
    </>
  )
}
