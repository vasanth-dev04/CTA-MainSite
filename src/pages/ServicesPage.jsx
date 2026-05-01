import SectionLabel from '../components/SectionLabel'
import Button from '../components/Button'
// import { useScrollReveal } from '../hooks/useScrollReveal'
import { Link } from 'react-router-dom'

/* ─── Hero ─── */
function ServicesHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #041178 0%, #0519c4 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24">
        <SectionLabel light>✦ What We Do</SectionLabel>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mt-4 mb-6">
          Five Services.<br />One Strategy.<br />
          <span className="text-white/50">Built Around Your Brand.</span>
        </h1>
        <p className="font-body text-white/65 text-lg lg:text-xl leading-relaxed max-w-2xl">
          We don't offer off-the-shelf packages. Every engagement starts with understanding your business — and ends with a plan built specifically for it. No guesswork. No generic solutions.
        </p>
      </div>
    </section>
  )
}

/* ─── Custom Approach ─── */
function CustomApproach() {
  // const ref = useScrollReveal()
  return (
    <section className="py-24 bg-white" >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal"><SectionLabel>OUR APPROACH</SectionLabel></div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-3 mb-8 reveal reveal-delay-1">
          Why We Don't Do Fixed Packages.
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="font-body text-gray-500 leading-relaxed space-y-4 reveal reveal-delay-2">
            <p>
              Every business operates differently. A startup launching its first product needs a completely different strategy than a hospital growing its patient base, or a restaurant building its brand from scratch.
            </p>
            <p>
              That's why we study your business before we suggest anything. We look at where you are, where you want to go, and what's actually standing in the way — then we build a plan around that.
            </p>
            <p>
              What you get from CTF is not a service list. It's a strategy that uses the right services, in the right order, at the right intensity for your specific goals.
            </p>
          </div>
          <div className="reveal reveal-delay-2">
            <div className="bg-brand rounded-sm p-10 text-center">
              <p className="font-display text-2xl lg:text-3xl font-bold text-white leading-tight">
                "The strategy comes first.<br />The services follow."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Individual Service ─── */
function ServiceDetail({ num, label, title, body, includes, bestFor, engagement, bg, reversed }) {
  // const ref = useScrollReveal()
  return (
    <section className={`py-24 ${bg}`} >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start ${reversed ? 'lg:flex lg:flex-row-reverse' : ''}`}>
          {/* Text */}
          <div>
            <div className="reveal">
              <span className="font-display text-xs font-bold text-brand/40 tracking-widest">{num} — {label}</span>
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mt-4 mb-6 reveal reveal-delay-1">
              {title}
            </h2>
            <p className="font-body text-gray-500 leading-relaxed mb-8 reveal reveal-delay-2">{body}</p>

            <div className="reveal reveal-delay-3">
              <p className="font-display font-bold text-sm text-gray-900 mb-3">What's Included</p>
              <ul className="space-y-2">
                {includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-sm text-gray-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Info cards */}
          <div className="space-y-4 reveal reveal-delay-2">
            <div className="bg-brand/5 border border-brand/10 rounded-sm p-6">
              <p className="font-display font-bold text-xs text-brand/50 tracking-widest mb-2">BEST FOR</p>
              <p className="font-body text-gray-600 text-sm leading-relaxed">{bestFor}</p>
            </div>
            <div className="bg-brand rounded-sm p-6">
              <p className="font-display font-bold text-xs text-white/50 tracking-widest mb-2">ENGAGEMENT</p>
              <p className="font-display font-bold text-white text-lg">{engagement}</p>
            </div>
            <Button variant="outline-dark" to="/contact" className="w-full justify-center">
              Start This Service →
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Engagement Types ─── */
function EngagementTypes() {
  // const ref = useScrollReveal()
  return (
    <section className="py-24 relative overflow-hidden"
      style={{ background: '#041178' }} >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal flex justify-center"><SectionLabel light>HOW WE WORK TOGETHER</SectionLabel></div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-white text-center leading-tight mt-3 mb-16 reveal reveal-delay-1">
          Retainer or Project —<br />We Fit Around Your Needs.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              type: 'Monthly Retainer',
              sub: 'Ongoing Partnership',
              desc: "For brands that need consistent, continuous work — social media, content creation, performance marketing. We become an extension of your team. Same people, same standards, every month.",
              items: ['Dedicated team on your account', 'Monthly strategy sessions', 'Consistent output and optimization', 'Full reporting and transparency', 'Priority support'],
            },
            {
              type: 'Project-Based',
              sub: 'One Clear Deliverable',
              desc: "For defined scopes — brand identity, website design, a specific campaign. We work to a clear brief, timeline, and outcome. You get exactly what was agreed, delivered to the highest standard.",
              items: ['Fixed scope and timeline', 'Milestone-based delivery', 'Structured review rounds', 'Clean handover and documentation', 'Option to continue as a retainer after'],
            },
          ].map(({ type, sub, desc, items }, i) => (
            <div key={type} className={`reveal reveal-delay-${i + 1} border border-white/15 rounded-sm p-10 hover:bg-white/5 transition-colors`}>
              <p className="font-display text-xs font-bold text-white/40 tracking-widest mb-2">{sub}</p>
              <h3 className="font-display text-2xl font-bold text-white mb-4">{type}</h3>
              <p className="font-body text-white/55 text-sm leading-relaxed mb-6">{desc}</p>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-sm text-white/60">
                    <span className="text-white/30 mt-0.5">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── How It Starts ─── */
function HowItStarts() {
  // const ref = useScrollReveal()
  const steps = [
    { num: '01', title: 'Discovery Call', sub: 'Free, No Commitment', desc: 'We learn about your business, your goals, and where you currently stand.' },
    { num: '02', title: 'Custom Strategy', sub: 'Built For You', desc: 'We build a tailored plan — services, scope, and expected outcomes — specific to your brand.' },
    { num: '03', title: 'Execution', sub: 'Full Onboarding', desc: 'Once you\'re comfortable, we start. The work begins with a full onboarding and briefing session.' },
  ]
  return (
    <section className="py-24 bg-surface" >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal"><SectionLabel>THE FIRST STEP</SectionLabel></div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-3 mb-4 reveal reveal-delay-1">
          Every Engagement Starts<br />With a Strategy Session.
        </h2>
        <p className="font-body text-gray-500 max-w-xl mb-16 reveal reveal-delay-2">
          Before we propose anything, we sit down with you and understand your business properly. From that conversation, we build a custom strategy — no jargon, no pressure.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map(({ num, title, sub, desc }, i) => (
            <div key={num} className={`reveal reveal-delay-${i + 1} relative`}>
              {/* {i < 2 && (
                <div className="hidden md:block absolute top-6 left-full w-full h-px bg-brand/15 z-10 -translate-x-6" />
              )} */}
              <div className="bg-white rounded-sm p-8 h-full">
                <div className="font-display text-4xl font-bold text-brand/10 mb-4">{num}</div>
                <h3 className="font-display font-bold text-gray-900 mb-1">{title}</h3>
                <p className="font-body text-brand text-xs font-semibold mb-3">{sub}</p>
                <p className="font-body text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Final CTA ─── */
function ServicesCTA() {
  // const ref = useScrollReveal()
  return (
    <section className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #041178 0%, #0519c4 100%)' }} >
      <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <div className="reveal flex justify-center"><SectionLabel light>GET STARTED</SectionLabel></div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-white leading-tight mt-4 mb-4 reveal reveal-delay-1">
          Not Sure Where To Start?<br />That's Exactly Why We Exist.
        </h2>
        <p className="font-body text-white/60 mb-10 reveal reveal-delay-2">
          Tell us about your business and what you're trying to achieve. We'll take it from there — with a clear, honest recommendation and no unnecessary upselling.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mb-8 reveal reveal-delay-3">
          <Button variant="secondary" to="/contact">Book a Free Discovery Call →</Button>
          <Button variant="outline-light" href="mailto:hello@creativetechfactory.com">
            hello@creativetechfactory.com
          </Button>
        </div>
        <div className="flex flex-wrap gap-6 justify-center text-white/40 text-xs font-body reveal reveal-delay-4">
          {['✓ Free Discovery Call', '✓ Custom Strategy, No Templates', '✓ Response Within 24 Hours'].map(t => <span key={t}>{t}</span>)}
        </div>
      </div>
    </section>
  )
}

const services = [
  {
    num: '01',
    label: 'Foundation',
    title: "Your Brand Is How The World Sees You.\nLet's Make Sure It's Unforgettable.",
    body: "Before you run a single ad or post a single reel, your brand needs a clear identity — one that looks right, sounds right, and makes people feel something. That's what we build here. We go deep into who you are, who your audience is, and how you need to show up in your space.",
    includes: ['Brand audit & research', 'Logo design (primary + variations)', 'Colour palette & typography system', 'Brand guidelines document', 'Messaging, tone of voice & tagline', 'Business card & basic collateral design'],
    bestFor: 'New businesses building from zero. Existing brands that have outgrown their current identity. Anyone who feels their brand doesn\'t reflect the quality of their actual work.',
    engagement: 'Project-Based',
    bg: 'bg-surface',
  },
  {
    num: '02',
    label: 'Presence',
    title: 'Show Up Every Day.\nGrow Every Month.',
    body: "Social media isn't something you do occasionally when you have time. It's a daily, consistent, strategic effort — and when it's done right, it compounds. We manage your brand's social presence end-to-end — strategy, content, captions, scheduling, and community.",
    includes: ['Platform strategy (Instagram, LinkedIn, Facebook, YouTube)', 'Monthly content calendar', '20–30 posts per month (reels, graphics & carousels)', 'Captions, hashtags & copy', 'Community management & reply handling', 'Monthly performance report with insights'],
    bestFor: "Businesses that need a consistent, professional presence but don't have the time or team to do it themselves.",
    engagement: 'Monthly Retainer',
    bg: 'bg-white',
    reversed: true,
  },
  {
    num: '03',
    label: 'Story',
    title: 'Content That Stops The Scroll.\nHolds The Attention. Drives The Action.',
    body: "Content is the voice of your brand online. It's what people watch, share, save, and remember. Our content team creates everything — from high-energy reels and polished product videos to graphics that communicate clearly and copy that converts.",
    includes: ['Short-form video production & editing (Reels, Shorts)', 'Graphic design (static posts, carousels, stories)', 'Script writing & storyboarding', 'Brand photography direction & shoot coordination', 'Ad creative (video + static)', 'Monthly content delivery package'],
    bestFor: "Brands that know content matters but don't have the in-house team — or the time — to produce it consistently at a high standard.",
    engagement: 'Monthly Retainer or Project-Based',
    bg: 'bg-surface',
  },
  {
    num: '04',
    label: 'Growth',
    title: 'Put Your Brand In Front Of The Right People.\nThen Make Them Act.',
    body: "Running ads without a strategy is just burning money. We build performance campaigns the right way — starting with research, building creative that actually converts, targeting the audience most likely to buy, and optimizing every rupee until the numbers make sense.",
    includes: ['Campaign strategy & audience research', 'Ad creative production (copy + design + video)', 'Meta Ads management (Facebook & Instagram)', 'Google Ads management (Search, Display & YouTube)', 'A/B testing & creative rotation', 'Monthly performance report & optimization'],
    bestFor: 'Businesses ready to invest in paid growth and need campaigns that are built to convert — not just to reach.',
    engagement: 'Monthly Retainer',
    bg: 'bg-white',
    reversed: true,
  },
  {
    num: '05',
    label: 'Digital Home',
    title: 'Your Website Works For You 24 Hours A Day.\nMake It Count.',
    body: "Your website is often the first real impression a potential client gets of your business. It needs to look sharp, communicate clearly, load fast, and guide visitors toward a decision. We design and build websites that do exactly that.",
    includes: ['Website strategy & sitemap planning', 'UI/UX design (wireframes to final design)', 'Webflow or WordPress development', 'Mobile-responsive build', 'Basic on-page SEO setup', 'Contact forms & CTA integration', 'Handover with walkthrough & training'],
    bestFor: "Businesses that don't have a website yet, or whose current site doesn't represent the quality of their work — or isn't generating enquiries.",
    engagement: 'Project-Based',
    bg: 'bg-surface',
  },
]

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <CustomApproach />
      {services.map((svc) => (
        <ServiceDetail key={svc.num} {...svc} />
      ))}
      <EngagementTypes />
      <HowItStarts />
      <ServicesCTA />
    </>
  )
}
