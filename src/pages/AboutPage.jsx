import SectionLabel from '../components/SectionLabel'
import Button from '../components/Button'
// import { useScrollReveal } from '../hooks/useScrollReveal'
import { Link } from 'react-router-dom'


/* ─── Hero ─── */
function AboutHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #041178 0%, #0519c4 100%)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />
      <div className="absolute right-0 top-0 w-96 h-96 rounded-full opacity-5 bg-white translate-x-20 -translate-y-20" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24">
        <SectionLabel light>✦ Our Story</SectionLabel>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mt-4 mb-6">
          Built From Curiosity.<br />
          <span className="text-white/50">Driven By Results.</span>
        </h1>
        <p className="font-body text-white/65 text-lg lg:text-xl leading-relaxed max-w-2xl">
          Creative Tech Factory didn't come from a business school or a big city. It came from a genuine obsession with digital — and a belief that every brand, no matter its size or location, deserves to be seen.
        </p>
      </div>
    </section>
  )
}

/* ─── Origin Story ─── */
function OriginStory() {
  // const ref = useScrollReveal()
  return (
    <section className="py-24 bg-surface" >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="reveal"><SectionLabel>WHERE IT STARTED</SectionLabel></div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-3 mb-8 reveal reveal-delay-1">
              From a Small Town.<br />To 100+ Brands Across India.
            </h2>
            <div className="space-y-4 font-body text-gray-500 leading-relaxed reveal reveal-delay-2">
              <p>
                Creative Tech Factory was founded in June 2023 — not in a startup hub, not with investors, and not with a room full of resources. It started in Kovilpatti, a small town in Tamil Nadu, with one clear intention: to help brands grow where it actually matters — online.
              </p>
              <p>
                Before CTF existed as a company, the expertise already did. Years of working with real businesses, in real teams, across MNCs and startups — learning how digital marketing actually works, not just how it's taught. No expensive courses. No shortcuts. Just hands-on experience and an unshakeable curiosity for what makes brands connect with people.
              </p>
              <p>
                When it was time to build something of our own, the only question was: how do we take everything we know and put it fully in service of the brands that need it most? CTF was the answer.
              </p>
            </div>
          </div>

          {/* Timeline visual */}
          <div className="reveal reveal-delay-2">
            <div className="space-y-0">
              {[
                { year: '2023', event: 'Founded in Kovilpatti, Tamil Nadu', detail: 'Started with a clear mission: help brands grow online.' },
                { year: '2023', event: 'First 10 clients onboarded', detail: 'Built trust from day one through quality and consistency.' },
                { year: '2024', event: '50+ brands transformed', detail: 'Expanded across industries and geographies.' },
                { year: '2025', event: '₹10M+ revenue generated', detail: "Clients' growth became our biggest measure of success." },
              ].map(({ year, event, detail }, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-brand flex-shrink-0 mt-1.5" />
                    {i < 3 && <div className="w-px flex-1 bg-brand/20 my-1" />}
                  </div>
                  <div className="pb-8">
                    <span className="font-display text-xs font-bold text-brand/50 tracking-widest">{year}</span>
                    <p className="font-display font-bold text-gray-900 text-sm mt-1">{event}</p>
                    <p className="font-body text-gray-400 text-sm mt-0.5">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Founder ─── */
function Founder() {
  // const ref = useScrollReveal()
  return (
    <section className="py-24 bg-white" >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal"><SectionLabel>THE PERSON BEHIND IT</SectionLabel></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mt-8">
          <div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-8 reveal reveal-delay-1">
              Meet Selva Pradeep.<br />
              <span className="text-gray-400">Co-Founder & CEO.</span>
            </h2>
            <div className="space-y-4 font-body text-gray-500 leading-relaxed reveal reveal-delay-2">
              <p>
                Selva Pradeep grew up in Kovilpatti — a regular middle-class family, no business background, no blueprint to follow. But from the 10th standard, something about how businesses work genuinely fascinated him. He chose commerce in school, then pursued a Bachelor of Commerce — while at the same time diving headfirst into the world of digital.
              </p>
              <p>
                He didn't pay for a course to learn digital marketing. He learned it the real way — by doing it. Working alongside MNCs and startups, he built his understanding of teamwork, leadership, and decision-making from the inside. Each experience added a layer. Each brand he worked with taught him something new.
              </p>
              <p>
                By the time CTF launched, he had already built what most take years to develop — a sharp strategic mind, a creative instinct, and a genuine love for brand building. Today, working with 100+ brands across 30+ industries, that excitement hasn't faded one bit.
              </p>
            </div>
          </div>
          {/* Quote card */}
          <div className="reveal reveal-delay-2">
            {/* Placeholder avatar */}
            <div className=" bg-white rounded-sm overflow-hidden mb-6">
              <div className= "h-96 bg-white flex items-center justify-center" style={{objectFit:'contain'}}>
                  <img src="/founder-enhanced.png" style={{width:'70%'}} alt="" />
                {/* <div className="w-24 h-24 rounded-full bg-brand/20 flex items-center justify-center">
                   <span className="font-display text-3xl font-bold text-brand">SP</span>
                </div> */}
              </div>
            </div>
            <blockquote className="bg-brand rounded-sm p-8 relative overflow-hidden">
              <div className="absolute top-4 left-6 text-white/10 font-display text-6xl leading-none">"</div>
              <p className="font-body text-white leading-relaxed text-base relative z-10 mb-4">
                "Every brand that comes to us has its own story. And every time, I get genuinely excited to be part of their growth."
              </p>
              <footer className="font-display font-semibold text-white/60 text-sm">
                — Selva Pradeep, Co-Founder & CEO
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Achievement Banner ─── */
function Achievement() {
  // const ref = useScrollReveal()
  return (
    <section className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #041178 0%, #0519c4 100%)' }} >
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 text-center">
        <div className="reveal flex justify-center"><SectionLabel light>THE NUMBER THAT MATTERS</SectionLabel></div>
        <h2 className="font-display text-6xl lg:text-8xl font-bold text-white leading-none mt-4 mb-4 reveal reveal-delay-1">
          ₹10 Million+
        </h2>
        <h3 className="font-display text-2xl lg:text-3xl font-semibold text-white/70 mb-8 reveal reveal-delay-2">
          Generated For Our Clients.
        </h3>
        <p className="font-body text-white/55 text-lg leading-relaxed max-w-2xl mx-auto reveal reveal-delay-3">
          From a tier 3 city in Tamil Nadu, our work has directly contributed to over ₹10 million in revenue for the brands we've partnered with. Not impressions. Not followers. <span className="text-white font-semibold">Revenue.</span>
        </p>
        <p className="font-body text-white/40 text-sm mt-4 reveal reveal-delay-4">
          That number grows every month — and it's the one we're most proud of.
        </p>
      </div>
    </section>
  )
}

/* ─── Team ─── */
function Team() {
  // const ref = useScrollReveal()

  const team = [
    { name: 'Selva Pradeep', role: 'Co-Founder & CEO', desc: 'The strategist and driving force behind CTF. Turns business goals into digital outcomes.', initials: 'SP' },
    { name: 'Ragavan', role: 'Co-Founder & Video Production Head', desc: 'The creative mind behind every frame. Leads all video production with precision and purpose.', initials: 'R' },
    { name: 'Guru Karthikeyan', role: 'Social Media & Content', desc: 'Turns brand messages into content that connects. Manages platforms with strategy and consistency.', initials: 'GK' },
    { name: 'Surya Sarath', role: 'Senior Video Editor', desc: 'Crafts raw footage into polished, scroll-stopping content. Detail-driven, deadline-committed.', initials: 'SS' },
    { name: 'Vasanth', role: 'Web Developer', desc: 'Builds clean, fast, and functional websites that represent brands exactly as they should be.', initials: 'V' },
    { name: 'Ragul', role: 'Video Editor', desc: 'Brings energy and precision to every edit — making content that holds attention start to finish.', initials: 'Rg' },
    { name: 'Mari Kumar', role: 'Cinematographer', desc: 'The eye behind the lens. Captures every brand\'s visual story with skill and intention.', initials: 'MK' },
  ]

  return (
    <section className="py-24 bg-surface" >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal"><SectionLabel>THE TEAM</SectionLabel></div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-3 mb-3 reveal reveal-delay-1">
          The People Who Make It Happen.
        </h2>
        <p className="font-body text-gray-500 mb-14 reveal reveal-delay-2">
          A focused, skilled team — each person owning their craft completely.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map(({ name, role, desc, initials }, i) => (
            <div key={name} className={`reveal reveal-delay-${Math.min(i + 1, 4)} bg-white rounded-sm p-6 group hover:shadow-md transition-all duration-300`}>
              <div className="w-14 h-14 rounded-sm bg-brand/10 flex items-center justify-center mb-4 group-hover:bg-brand transition-colors">
                <span className="font-display font-bold text-brand group-hover:text-white text-sm transition-colors">{initials}</span>
              </div>
              <h3 className="font-display font-bold text-gray-900 text-sm mb-1">{name}</h3>
              <p className="font-body text-brand text-xs font-semibold mb-3">{role}</p>
              <p className="font-body text-gray-400 text-xs leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <p className="font-body text-gray-400 text-xs mt-6 reveal">
          + A growing team of interns and collaborators who bring fresh energy to every project.
        </p>
      </div>
    </section>
  )
}

/* ─── Who We Serve ─── */
function WhoWeServe() {
  // const ref = useScrollReveal()

  const categories = [
    { icon: <img src='/src/assets/launch.png' style={{width:'40px'}}/> , title: 'Startups', desc: 'Early-stage brands that need to build presence, voice, and credibility fast — from scratch.' },
    { icon: <img src='/src/assets/direct-marketing.png' style={{width:'40px'}}/>, title: 'D2C Brands', desc: 'Direct-to-consumer businesses that need content, campaigns, and a digital identity that converts.' },
    { icon: <img src='/src/assets/medical-heart.png' style={{width:'40px'}}/>, title: 'Hospitals & Healthcare', desc: 'Trust-first industries that need a consistent, credible, and human online presence.' },
    { icon: <img src='/src/assets/food.png' style={{width:'40px'}}/>, title: 'Restaurants & F&B', desc: 'Brands where visuals do the heavy lifting — we make the food look as good as it tastes.' },
    { icon: <img src='/src/assets/five-stars.png' style={{width:'40px'}}/>, title: 'Hotels & Hospitality', desc: 'Brands that sell experience — we translate that into content and campaigns that fill rooms.' },
  ]

  return (
    <section className="py-24 bg-white" >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal"><SectionLabel>WHO WE WORK WITH</SectionLabel></div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-3 mb-3 reveal reveal-delay-1">
          Every Industry Has a Story.<br />We Love Telling All of Them.
        </h2>
        <p className="font-body text-gray-500 mb-14 reveal reveal-delay-2">
          We work with businesses that are serious about their digital growth — across five key spaces.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map(({ icon, title, desc }, i) => (
            <div key={title} className={`reveal reveal-delay-${i + 1} bg-surface rounded-sm p-6 hover:bg-brand group transition-all duration-300`}>
              <div className="text-2xl mb-4">{icon}</div>
              <h3 className="font-display font-bold text-gray-900 group-hover:text-white text-sm mb-2 transition-colors">{title}</h3>
              <p className="font-body text-gray-400 group-hover:text-white/70 text-xs leading-relaxed transition-colors">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Values ─── */
function Values() {
  // const ref = useScrollReveal()

  const values = [
    { title: 'Creativity', desc: "It's not decoration. It's the engine. Every campaign, every post, every frame — we push for work that is genuinely original and genuinely effective." },
    { title: 'Research', desc: "We don't guess. We study — your brand, your audience, your market. The best creative in the world only works when it's aimed right." },
    { title: 'Perseverance', desc: 'Building a brand online takes time, consistency, and commitment. We show up for every client, every month, with the same level of energy we brought on day one.' },
  ]

  return (
    <section className="py-24 relative overflow-hidden"
      style={{ background: '#041178' }} >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal flex justify-center"><SectionLabel light>WHAT WE STAND FOR</SectionLabel></div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-white text-center leading-tight mt-3 mb-16 reveal reveal-delay-1">
          Three Things We'll<br />Never Compromise On.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map(({ title, desc }, i) => (
            <div key={title} className={`reveal reveal-delay-${i + 1} border border-white/15 rounded-sm p-8 hover:bg-white/5 transition-colors`}>
              <div className="font-display text-xs font-bold text-white/30 mb-4 tracking-widest">0{i + 1}</div>
              <h3 className="font-display text-2xl font-bold text-white mb-4">{title}</h3>
              <p className="font-body text-white/55 leading-relaxed text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Closing CTA ─── */
function ClosingCTA() {
  // const ref = useScrollReveal()
  return (
    <section className="py-24 bg-surface" >
      <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
        <div className="reveal flex justify-center"><SectionLabel>START HERE</SectionLabel></div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-4 mb-4 reveal reveal-delay-1">
          Your Brand Has a Story Too.<br />Let's Tell It Together.
        </h2>
        <p className="font-body text-gray-500 mb-10 reveal reveal-delay-2">
          Whether you're a startup finding your footing or an established business ready to scale — we'd love to be part of your journey. Let's have a conversation.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mb-6 reveal reveal-delay-3">
          <Button variant="primary" to="/contact">Start a Project →</Button>
          <Link to="/services" className="inline-flex items-center gap-2 text-brand font-body font-semibold text-sm hover:underline">
            Or explore what we do →
          </Link>
        </div>
        <div className="flex flex-wrap gap-4 justify-center text-gray-400 text-xs font-body reveal reveal-delay-4">
          {['✓ Free Discovery Call', '✓ No Commitment Required', '✓ Response Within 24 Hours'].map(t => <span key={t}>{t}</span>)}
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OriginStory />
      <Founder />
      <Achievement />
      <Team />
      <WhoWeServe />
      <Values />
      <ClosingCTA />
    </>
  )
}
