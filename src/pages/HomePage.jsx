// import { useEffect, useRef } from 'react'
import { Link } from "react-router-dom";
import SectionLabel from "../components/SectionLabel";
import Button from "../components/Button";
import { useState } from "react";
import ContactFormModal from "../components/ContactFormModal";
import ImageMarquee from '../components/ImageMarquee'
import { Helmet } from "react-helmet";

// import { useScrollReveal } from '../hooks/useScrollReveal'

/* ─────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────── */
function Hero() {
  const [contactOpen, setContactOpen] = useState(false);
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #041178 0%, #0519c4 60%, #041178 100%)",
      }}
    >
      {/* Decorative grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Large decorative circle */}
      <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 border border-white" />
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full opacity-5 bg-white" />
      <div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-full h-32 opacity-5"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, white, transparent)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24">
        <div className="max-w-4xl">
          {/* Label */}
          <div className="mb-8 animate-[fadeUp_0.6s_ease_0.1s_both]">
            <SectionLabel light>
              ✦ Full-Service Digital Marketing Agency
            </SectionLabel>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-8 animate-[fadeUp_0.7s_ease_0.2s_both]">
            Your Brand Has
            <br />
            <span className="text-white/40">Potential.</span>
            <br />
            We Turn It Into
            <br />
            <span
              style={{
                WebkitTextStroke: "2px rgba(255,255,255,0.5)",
                color: "transparent",
              }}
            >
              Performance.
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="font-body text-white/70 text-lg lg:text-xl leading-relaxed max-w-2xl mb-4 animate-[fadeUp_0.7s_ease_0.3s_both]">
            Creative Tech Factory is a results-driven digital marketing agency
            helping businesses build powerful brands, grow their online
            presence, and convert audiences into loyal customers — through
            strategy, creativity, and consistent execution.
          </p>
          <p className="font-body text-white font-medium text-base mb-10 animate-[fadeUp_0.7s_ease_0.35s_both]">
            We don't just make things look good. We make them <em>perform.</em>
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mb-16 animate-[fadeUp_0.7s_ease_0.4s_both]">
            <Button variant="secondary" onClick={() => setContactOpen(true)}>
              Start Your Project →
            </Button>
            <Button variant="outline-light" to="/portfolio">
              See What We've Built →
            </Button>
          </div>
          <ContactFormModal
            isOpen={contactOpen}
            onClose={() => setContactOpen(false)}
          />

          {/* Trust signals */}
          <div className="flex flex-wrap gap-6 text-white/50 text-sm font-body animate-[fadeUp_0.7s_ease_0.5s_both]">
            {[
              "4+ Years of Experience",
              "50+ Brands Transformed",
              "End-to-End Solutions",
              "Strategy-First Approach",
            ].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <span className="w-1 h-1 bg-white/30 rounded-full" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom trust bar */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-white/5 backdrop-blur-sm py-4">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <p className="text-white/40 text-xs font-body text-center">
            Brands across{" "}
            <span className="text-white/60">
              Real Estate · Retail · Food & Beverage · Education · Healthcare ·
              E-Commerce
            </span>{" "}
            trust us to deliver.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   IMPACT NUMBERS SECTION
───────────────────────────────────────── */
function ImpactNumbers() {
  // const ref = useScrollReveal()

  const stats = [
    { number: "50+", label: "Brands We've Elevated" },
    { number: "4+", label: "Years Delivering Results" },
    { number: "5", label: "Core Services, One Roof" },
    { number: "100%", label: "Strategy Before Execution" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal">
          <SectionLabel>IMPACT SO FAR</SectionLabel>
        </div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-2 mb-16 reveal reveal-delay-1">
          Numbers That Speak
          <br />
          Louder Than Words.
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map(({ number, label }, i) => (
            <div key={label} className={`reveal reveal-delay-${i + 1}`}>
              <div className="font-display text-5xl lg:text-6xl font-bold text-brand mb-2">
                {number}
              </div>
              <div className="font-body text-gray-500 text-sm leading-snug">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   ABOUT OVERVIEW SECTION
───────────────────────────────────────── */
function AboutOverview() {
  // const ref = useScrollReveal()

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="reveal">
              <SectionLabel>BEHIND THE BRAND</SectionLabel>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-3 mb-6 reveal reveal-delay-1">
              We Don't Run Campaigns.
              <br />
              We Build Brand Legacies.
            </h2>
            <p className="font-body text-gray-500 leading-relaxed mb-4 reveal reveal-delay-2">
              Creative Tech Factory exists for one reason — to bridge the gap
              between great businesses and the digital presence they deserve.
            </p>
            <p className="font-body text-gray-500 leading-relaxed mb-4 reveal reveal-delay-2">
              We are strategists, designers, content creators, and digital
              marketers working as one unit. Every brand we touch gets a custom
              approach — rooted in research, powered by creativity, and measured
              by real outcomes.
            </p>
            <p className="font-body text-gray-700 font-medium leading-relaxed mb-8 reveal reveal-delay-3">
              We believe in doing the work right — every single time.
            </p>
            <div className="reveal reveal-delay-3">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-brand font-body font-semibold text-sm hover:gap-3 transition-all"
              >
                Discover Our Story →
              </Link>
            </div>
          </div>

          {/* Visual panel */}
          <div className="reveal reveal-delay-2">
            <div className="bg-brand rounded-sm p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 border border-white -translate-x-10 translate-y-10" />
              <div className="space-y-6 relative z-10">
                {[
                  {
                    icon: "◈",
                    title: "Strategy First",
                    desc: "Every engagement begins with deep understanding.",
                  },
                  {
                    icon: "◉",
                    title: "Creative Execution",
                    desc: "Work that looks good and performs even better.",
                  },
                  {
                    icon: "◎",
                    title: "Measurable Results",
                    desc: "Every rupee tracked, every outcome optimized.",
                  },
                ].map(({ icon, title, desc }) => (
                  <div key={title} className="flex gap-4 items-start">
                    <span className="text-white/40 text-xl mt-0.5 flex-shrink-0">
                      {icon}
                    </span>
                    <div>
                      <p className="font-display font-semibold text-white text-sm mb-1">
                        {title}
                      </p>
                      <p className="font-body text-white/60 text-sm">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SERVICES OVERVIEW
───────────────────────────────────────── */
function ServicesOverview() {
  // const ref = useScrollReveal()

  const services = [
    {
      num: "01",
      title: "Brand Strategy & Identity",
      desc: "We shape how your brand looks, speaks, and is remembered — logo, visual system, messaging, and positioning built to stand the test of time.",
    },
    {
      num: "02",
      title: "Social Media Marketing",
      desc: "Consistent presence, platform-specific strategy, and content that builds real audiences — so your brand stays relevant every single day.",
    },
    {
      num: "03",
      title: "Content Creation",
      desc: "Reels, graphics, carousels, and copy — crafted to stop the scroll, hold attention, and make people act.",
    },
    {
      num: "04",
      title: "Performance Marketing",
      desc: "Meta and Google campaigns built to convert, not just reach. Every rupee tracked, every result optimized.",
    },
    {
      num: "05",
      title: "Web Design & Development",
      desc: "Websites that don't just look sharp — they load fast, communicate clearly, and turn visitors into paying clients.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-16">
          <div className="reveal flex justify-center">
            <SectionLabel>OUR CRAFT</SectionLabel>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mt-3 mb-4 reveal reveal-delay-1">
            One Agency.
            <br />
            Every Digital Need.
            <br />
            Zero Compromise.
          </h2>
          <p className="font-body text-gray-500 max-w-xl mx-auto reveal reveal-delay-2">
            A focused set of services — each built around strategy and real
            results.
          </p>
        </div>

        {/* Cards grid: 3 + 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {services.slice(0, 3).map(({ num, title, desc }, i) => (
            <ServiceCard
              key={num}
              num={num}
              title={title}
              desc={desc}
              delay={i + 1}
            />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto md:max-w-none md:grid-cols-2">
          {services.slice(3).map(({ num, title, desc }, i) => (
            <ServiceCard
              key={num}
              num={num}
              title={title}
              desc={desc}
              delay={i + 4}
            />
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <p className="font-body text-gray-500 text-sm mb-4">
            Every brand is different. Let's find what yours needs.
          </p>
          <Button variant="primary" to="/services">
            Explore All Services →
          </Button>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ num, title, desc, delay }) {
  return (
    <div
      className={`reveal reveal-delay-${delay} group bg-surface hover:bg-brand transition-all duration-300 rounded-sm p-8 cursor-default`}
    >
      <div className="font-display text-xs font-bold text-brand/40 group-hover:text-white/30 mb-4 tracking-widest transition-colors">
        {num}
      </div>
      <h3 className="font-display text-lg font-bold text-gray-900 group-hover:text-white mb-3 transition-colors">
        {title}
      </h3>
      <p className="font-body text-gray-500 group-hover:text-white/70 text-sm leading-relaxed transition-colors">
        {desc}
      </p>
    </div>
  );
}

/* ─────────────────────────────────────────
   WHY CTF
───────────────────────────────────────── */
function WhyCTF() {
  // const ref = useScrollReveal()

  const items = [
    {
      num: "01",
      title: "Thinking Comes Before Making",
      desc: "We never open a design file before we understand your business, your audience, and your goals. The thinking is what makes the making matter.",
    },
    {
      num: "02",
      title: "Senior Eyes on Every Brief",
      desc: "You work directly with experienced people who are fully invested in your brand's outcome — from the first brief to the final delivery.",
    },
    {
      num: "03",
      title: "Creative That Has a Job to Do",
      desc: "Every visual, every word, every campaign is built with one goal in mind — grow your brand. Beauty and performance, together.",
    },
    {
      num: "04",
      title: "We Stay In It With You",
      desc: "Delivery isn't the end for us. We track, optimize, report, and keep pushing — because growth is a long game, not a one-time project.",
    },
  ];

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal">
          <SectionLabel>THE CTF EDGE</SectionLabel>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end gap-4 mt-3 mb-16">
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 leading-tight reveal reveal-delay-1">
            Built Different.
            <br />
            Proven Different.
          </h2>
          <p className="font-body text-gray-500 max-w-sm mb-1 reveal reveal-delay-2">
            A lot of agencies promise results. Here's what actually sets us
            apart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-gray-200">
          {items.map(({ num, title, desc }, i) => (
            <div
              key={num}
              className={`reveal reveal-delay-${i + 1} bg-white p-10 group hover:bg-brand transition-all duration-300`}
            >
              <div className="font-display text-xs font-bold text-brand/30 group-hover:text-white/30 mb-5 tracking-widest transition-colors">
                {num}
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 group-hover:text-white mb-3 transition-colors">
                {title}
              </h3>
              <p className="font-body text-gray-500 group-hover:text-white/70 text-sm leading-relaxed transition-colors">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   TESTIMONIALS
───────────────────────────────────────── */
function Testimonials() {
  // const ref = useScrollReveal()

  const testimonials = [
    {
      text: "Working with Creative Tech Factory completely changed how our brand communicates online. The strategy behind every piece of content was something we truly valued.",
      name: "Client Name",
      role: "Founder",
      company: "Company Name",
    },
    {
      text: "They don't just execute — they think. Our enquiry quality and social engagement improved significantly within two months of working together.",
      name: "Client Name",
      role: "Marketing Head",
      company: "Company Name",
    },
    {
      text: "The CTF team genuinely invests in your brand. Transparent, responsive, and the quality of output is consistently high. We haven't looked back.",
      name: "Client Name",
      role: "CEO",
      company: "Company Name",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal flex justify-center">
          <SectionLabel>STRAIGHT FROM THE SOURCE</SectionLabel>
        </div>
        <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-900 text-center mt-3 mb-3 reveal reveal-delay-1">
          Our Clients Said It Best.
        </h2>
        <p className="font-body text-gray-500 text-center mb-14 reveal reveal-delay-2">
          Real brands. Real results. Real words.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ text, name, role, company }, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1} bg-surface rounded-sm p-8 flex flex-col`}
            >
              <div className="text-brand text-3xl font-display mb-4 leading-none">
                "
              </div>
              <p className="font-body text-gray-700 leading-relaxed text-sm flex-1 mb-6">
                {text}
              </p>
              <div className="border-t border-gray-200 pt-4">
                <p className="font-display font-semibold text-sm text-gray-900">
                  {name}
                </p>
                <p className="font-body text-xs text-gray-400 mt-0.5">
                  {role} · {company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   FINAL CTA
───────────────────────────────────────── */
function FinalCTA() {
  // const ref = useScrollReveal()

  return (
    <section
      className="py-28 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #041178 0%, #0519c4 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full opacity-5 bg-white" />

      <div className="relative max-w-4xl mx-auto px-6 lg:px-10 text-center">
        <div className="reveal flex justify-center">
          <SectionLabel light>READY?</SectionLabel>
        </div>
        <h2 className="font-display text-5xl lg:text-6xl font-bold text-white leading-tight mt-4 mb-6 reveal reveal-delay-1">
          Big Goals?
          <br />
          Let's Make Them Happen.
        </h2>
        <p className="font-body text-white/60 text-lg max-w-xl mx-auto mb-10 reveal reveal-delay-2">
          Whether you're building from zero, refreshing an existing brand, or
          ready to scale your marketing — we're ready when you are. One
          conversation is all it takes.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mb-8 reveal reveal-delay-3">
          <Button variant="secondary" to="/contact">
            Start a Project →
          </Button>
          <Button
            variant="outline-light"
            href="mailto:hello@creativetechfactory.com"
          >
            hello@creativetechfactory.com
          </Button>
        </div>
        <div className="flex flex-wrap gap-6 justify-center text-white/40 text-xs font-body reveal reveal-delay-4">
          {[
            "✓ Free Discovery Call",
            "✓ No Commitment Required",
            "✓ We Respond Within 24 Hours",
          ].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   MAIN HOME PAGE EXPORT
───────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ImageMarquee /> 
      <ImpactNumbers />
      <AboutOverview />
      <ServicesOverview />
      <WhyCTF />
      <Testimonials />
      <FinalCTA />
    </>
  );
}

// CSS animation keyframes injected via style tag
const style = document.createElement("style");
style.textContent = `
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
