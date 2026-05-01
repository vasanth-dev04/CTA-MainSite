import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = "service_qm5kstf";
const EMAILJS_NOTIFICATION_TEMPLATE = "template_kot7kk2";
const EMAILJS_CONFIRMATION_TEMPLATE = "template_ryaq8fm";
const EMAILJS_PUBLIC_KEY = "YefAvP0SZvtIL_C1M";

/* ─── The exact same ContactForm from ContactPage.jsx ─── */
function ContactForm({ onSuccess }) {
  const fromRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const services = [
    "Brand Strategy & Identity",
    "Social Media Marketing",
    "Content Creation",
    "Performance Marketing",
    "Web Design & Development",
    "Not sure yet — need guidance",
  ];

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email";
    if (!form.message.trim())
      errs.message = "Please tell us about your project";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name])
      setErrors((e) => {
        const n = { ...e };
        delete n[name];
        return n;
      });
  };

  const SHEET_URL =
    "https://script.google.com/macros/s/AKfycbyeyyJbMJJ19MVGjGAa7gIrpMTTEqVgYgFRjba-uEkuBQ9OlT5lyVN3_6VUWu_MtB-Ikg/exec";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res1 = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_NOTIFICATION_TEMPLATE,
        {
          from_name: form.name,
          from_email: form.email,
          phone: form.phone || "Not provided",
          company: form.company || "Not provided",
          service: form.service || "Not specified",
          message: form.message,
          reply_to: form.email,
        },
        EMAILJS_PUBLIC_KEY,
      );

      const res2 = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_CONFIRMATION_TEMPLATE,
        {
          to_name: form.name,
          to_email: form.email,
          service: form.service || "your enquiry",
        },
        EMAILJS_PUBLIC_KEY,
      );
      await fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone || "—",
          company: form.company || "—",
          service: form.service || "—",
          message: form.message,
        }),
      });

      setSubmitted(true);
    } catch (err) {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-10 text-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ background: "rgba(4,17,120,0.08)" }}
        >
          <svg
            width="28"
            height="28"
            fill="none"
            stroke="#041178"
            strokeWidth="2.5"
          >
            <path
              d="M22 7L11 19l-5-5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
          Message Sent!
        </h3>
        <p className="font-body text-gray-500 text-sm">
          Thanks for reaching out. We'll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  const inputBase =
    "w-full font-body text-sm text-gray-900 bg-white border rounded-sm px-4 py-3 outline-none transition-colors placeholder:text-gray-300";
  const inputNormal = `${inputBase} border-gray-200 focus:border-brand focus:ring-1 focus:ring-brand/20`;
  const inputError = `${inputBase} border-red-300 focus:border-red-400`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className={errors.name ? inputError : inputNormal}
          />
          {errors.name && (
            <p className="font-body text-xs text-red-400 mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">
            Email Address <span className="text-red-400">*</span>
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={errors.email ? inputError : inputNormal}
          />
          {errors.email && (
            <p className="font-body text-xs text-red-400 mt-1">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">
            Phone (optional)
          </label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={inputNormal}
          />
        </div>
        <div>
          <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">
            Company / Brand
          </label>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Your company name"
            className={inputNormal}
          />
        </div>
      </div>

      <div>
        <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">
          Service You're Interested In
        </label>
        <select
          name="service"
          value={form.service}
          onChange={handleChange}
          className={`${inputNormal} appearance-none cursor-pointer`}
        >
          <option value="">Select a service...</option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="font-body text-xs font-semibold text-gray-500 mb-1.5 block">
          Tell Us About Your Project <span className="text-red-400">*</span>
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          placeholder="Share your goals, challenges, and what you're looking to achieve..."
          className={`${errors.message ? inputError : inputNormal} resize-none`}
        />
        {errors.message && (
          <p className="font-body text-xs text-red-400 mt-1">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full text-white font-body font-semibold text-sm py-3.5 rounded-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
        style={{ background: "#041178" }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#030d5e")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "#041178")}
      >
        {submitting ? (
          <>
            <svg
              className="animate-spin w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Sending...
          </>
        ) : (
          "Send Message →"
        )}
      </button>
    </form>
  );
}

/* ─── Modal wrapper ─── */
/**
 * ContactFormModal
 *
 * @param {boolean}  isOpen  - controls visibility
 * @param {function} onClose - called to close the modal
 *
 * Usage:
 *   const [open, setOpen] = useState(false)
 *   <button onClick={() => setOpen(true)}>Start a Project</button>
 *   <ContactFormModal isOpen={open} onClose={() => setOpen(false)} />
 */
export default function ContactFormModal({ isOpen, onClose }) {
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Lock background scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @keyframes ctfModalIn {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)   scale(1);    }
        }
        @keyframes ctfBackdropIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>

      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[998] flex items-center justify-center px-4 py-8"
        style={{
          background: "rgba(4,17,120,0.25)",
          backdropFilter: "blur(6px)",
          animation: "ctfBackdropIn 0.2s ease both",
        }}
        onClick={onClose}
      >
        {/* Panel */}
        <div
          className="relative bg-white rounded-sm shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto"
          style={{ animation: "ctfModalIn 0.25s ease both" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Coloured header strip */}
          <div className="px-8 pt-8 pb-6 border-b border-gray-100">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className="font-body text-xs font-semibold tracking-widest uppercase mb-1"
                  style={{ color: "rgba(4,17,120,0.5)" }}
                >
                  ✦ Get In Touch
                </p>
                <h2 className="font-display text-2xl font-bold text-gray-900 leading-tight">
                  Let's Build Something Great.
                </h2>
              </div>

              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close"
                className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-sm border border-gray-200 text-gray-400 hover:text-gray-700 hover:border-gray-300 transition-colors mt-1"
              >
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M1 1l12 12M13 1L1 13" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Form body */}
          <div className="px-8 py-6">
            <ContactForm onSuccess={onClose} />
          </div>
        </div>
      </div>
    </>
  );
}
