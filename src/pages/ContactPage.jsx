import { useState } from 'react'
import SectionLabel from '../components/SectionLabel'
import Button from '../components/Button'
// import { useScrollReveal } from '../hooks/useScrollReveal'

/* ─── Contact Form with validation ─── */
function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const services = [
    'Brand Strategy & Identity',
    'Social Media Marketing',
    'Content Creation',
    'Performance Marketing',
    'Web Design & Development',
    'Not sure yet — need guidance',
  ]

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.message.trim()) errs.message = 'Please tell us about your project'
    return errs
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((e) => { const n = { ...e }; delete n[name]; return n })
  }

  const SHEET_URL = "https://script.google.com/macros/s/AKfycbzHvJSFbIe4wgq2HaOVd8d5s5GYhT-8Z30Kl0t0R9eToQvEgIa4ez46D2LtqB7Ie4BP/exec"
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return }

    setSubmitting(true);
    try {
      await fetch(SHEET_URL,{
        method:"POST",
        mode: "no-cors",
        headers: { "Content-Type" : "application/json" },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    }
    catch (err){
      alert("Something went wrong. Please email us directly.");
    }
    finally{
       setSubmitting(false)
    }
  };

  if (submitted) {
    return (
      <div className="bg-surface rounded-sm p-12 text-center">
        <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg width="24" height="24" fill="none" stroke="#041178" strokeWidth="2.5">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="font-display text-2xl font-bold text-gray-900 mb-3">Message Sent!</h3>
        <p className="font-body text-gray-500 text-sm">
          Thanks for reaching out. We'll get back to you within 24 hours.
        </p>
      </div>
    )
  }

  const inputBase = 'w-full font-body text-sm text-gray-900 bg-white border rounded-sm px-4 py-3.5 outline-none transition-colors placeholder:text-gray-300'
  const inputNormal = `${inputBase} border-gray-200 focus:border-brand focus:ring-1 focus:ring-brand/20`
  const inputError = `${inputBase} border-red-300 focus:border-red-400`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            name="name" value={form.name} onChange={handleChange}
            placeholder="Your name"
            className={errors.name ? inputError : inputNormal}
          />
          {errors.name && <p className="font-body text-xs text-red-400 mt-1">{errors.name}</p>}
        </div>
        <div>
          <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">
            Email Address <span className="text-red-400">*</span>
          </label>
          <input
            type="email" name="email" value={form.email} onChange={handleChange}
            placeholder="you@company.com"
            className={errors.email ? inputError : inputNormal}
          />
          {errors.email && <p className="font-body text-xs text-red-400 mt-1">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">Phone (optional)</label>
          <input
            type="tel" name="phone" value={form.phone} onChange={handleChange}
            placeholder="+91 98765 43210"
            className={inputNormal}
          />
        </div>
        <div>
          <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">Company / Brand</label>
          <input
            name="company" value={form.company} onChange={handleChange}
            placeholder="Your company name"
            className={inputNormal}
          />
        </div>
      </div>

      <div>
        <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">Service You're Interested In</label>
        <select
          name="service" value={form.service} onChange={handleChange}
          className={`${inputNormal} appearance-none cursor-pointer`}
        >
          <option value="">Select a service...</option>
          {services.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div>
        <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">
          Tell Us About Your Project <span className="text-red-400">*</span>
        </label>
        <textarea
          name="message" value={form.message} onChange={handleChange}
          rows={5} placeholder="Share your goals, challenges, and what you're looking to achieve..."
          className={`${errors.message ? inputError : inputNormal} resize-none`}
        />
        {errors.message && <p className="font-body text-xs text-red-400 mt-1">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-brand text-white font-body font-semibold text-sm py-4 rounded-sm hover:bg-brand-dark transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
      >
        {submitting ? (
          <>
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Sending...
          </>
        ) : 'Send Message →'}
      </button>

      <p className="font-body text-xs text-gray-400 text-center">
        ✓ Free Discovery Call &nbsp; ✓ No Commitment Required &nbsp; ✓ Response Within 24 Hours
      </p>
    </form>
  )
}

export default function ContactPage() {
  // const ref = useScrollReveal()

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #041178 0%, #0519c4 100%)' }}>
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24">
          <SectionLabel light>✦ Get In Touch</SectionLabel>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mt-4 mb-6">
            Let's Build<br />
            <span className="text-white/50">Something Great.</span>
          </h1>
          <p className="font-body text-white/65 text-lg leading-relaxed max-w-xl">
            Ready to take your brand to the next level? Fill out the form and we'll be in touch within 24 hours.
          </p>
        </div>
      </section>

      {/* Main contact section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

            {/* Left info column */}
            <div className="lg:col-span-2 space-y-10">
              <div className="reveal">
                <SectionLabel>CONTACT DETAILS</SectionLabel>
                <h2 className="font-display text-3xl font-bold text-gray-900 leading-tight mt-3 mb-6">
                  One Conversation.<br />All It Takes.
                </h2>
                <p className="font-body text-gray-500 text-sm leading-relaxed">
                  Whether you're starting fresh or scaling an existing brand, we'd love to hear from you. Reach us through the form, or directly below.
                </p>
              </div>

              <div className="space-y-6 reveal reveal-delay-1">
                {[
                  {
                    icon: (
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                      </svg>
                    ),
                    label: 'Email Us',
                    value: 'hello@creativetechfactory.com',
                    href: 'mailto:hello@creativetechfactory.com',
                  },
                  {
                    icon: (
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                        <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                      </svg>
                    ),
                    label: 'Location',
                    value: 'Kovilpatti, Tamil Nadu, India',
                  },
                ].map(({ icon, label, value, href }) => (
                  <div key={label} className="flex gap-4 items-start">
                    <div className="w-10 h-10 bg-brand/8 rounded-sm flex items-center justify-center text-brand flex-shrink-0">
                      {icon}
                    </div>
                    <div>
                      <p className="font-body text-xs text-gray-400 mb-0.5">{label}</p>
                      {href
                        ? <a href={href} className="font-body text-sm text-gray-900 hover:text-brand transition-colors">{value}</a>
                        : <p className="font-body text-sm text-gray-900">{value}</p>}
                    </div>
                  </div>
                ))}
              </div>

              {/* What to expect */}
              <div className="bg-surface rounded-sm p-6 reveal reveal-delay-2">
                <p className="font-display font-bold text-sm text-gray-900 mb-4">What Happens Next</p>
                <div className="space-y-3">
                  {[
                    'We read your message carefully',
                    'We respond within 24 hours',
                    'We schedule a free discovery call',
                    'We build a custom strategy for you',
                  ].map((step, i) => (
                    <div key={step} className="flex items-start gap-3">
                      <span className="font-display text-xs font-bold text-brand/40 mt-0.5 w-5 flex-shrink-0">0{i + 1}</span>
                      <p className="font-body text-sm text-gray-500">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form column */}
            <div className="lg:col-span-3 reveal reveal-delay-1">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
