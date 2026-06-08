import {
  ArrowRight,
  Mail,
  Menu,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import geniesLogo from "../../assets/genies-logo.png";

export default function ContactPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/services#services-section", label: "Services" },
    { to: "/about", label: "About Us" },
    { to: "/testimonials", label: "Testimonials" },
    { to: "/portfolio", label: "Portfolio" },
    { to: "/contact", label: "Contact" },
  ];

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden overflow-y-visible text-[#0F4C97]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(212,166,79,0.14),transparent_28%),radial-gradient(circle_at_84%_16%,rgba(248,243,231,0.42),transparent_44%)]" />

      <div className="relative z-10 px-5 pb-16 md:px-10">
        <header className="navbar-panel mx-auto my-6 grid h-[104px] w-full max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-4 px-5 md:px-8">
          <div className="flex min-w-0 items-center">
            <Link to="/" aria-label="Go to homepage">
              <div className="flex items-center justify-start overflow-visible">
                <img
                  src={geniesLogo}
                  alt="Genies Business Consultancy Logo"
                  className="block h-auto w-[176px] object-contain md:w-[240px]"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </Link>
          </div>

          <nav className="hidden items-center justify-center gap-9 text-sm font-medium text-[#1e293b] lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                aria-label={link.label}
                className={`relative py-1 transition-colors duration-300 hover:text-[#334155] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#8b5cf6] after:transition-all after:duration-300 hover:after:w-full ${
                  link.to === "/contact" ? "font-semibold text-[#1e293b]" : "text-[#1e293b]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-3">
            <Link
              to="/login"
              className="hidden rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-7 py-3 text-sm font-bold text-white shadow-[0_12px_28px_rgba(124,58,237,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_0_28px_rgba(168,85,247,0.42)] lg:block"
              aria-label="Client Login"
            >
                Client Login
            </Link>
            <button
              className="rounded-xl border border-white/70 bg-white/65 p-2 text-[#0F4C97] lg:hidden"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <Menu size={18} />
            </button>
          </div>

          <nav
            className={`${mobileMenuOpen ? "grid" : "hidden"} absolute left-5 right-5 top-[100px] z-30 gap-2 rounded-2xl border border-white/75 bg-white/90 p-3 shadow-[0_18px_40px_rgba(104,80,180,0.12)] backdrop-blur-xl lg:hidden`}
          >
            {navLinks.map((link) => (
              <Link
                key={`mobile-${link.to}`}
                to={link.to}
                aria-label={link.label}
                className={`rounded-xl border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-[#0F4C97] ${
                  link.to === "/contact" ? "text-[#0F4C97]" : ""
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/login" aria-label="Client Login" className="neon-btn mt-1 text-center text-sm font-semibold" onClick={() => setMobileMenuOpen(false)}>
              Client Login
            </Link>
          </nav>
        </header>

        <main className="mx-auto mt-10 w-full max-w-7xl">
          <section className="glass-card rounded-[32px] p-6 md:p-10">
            <h1 className="text-4xl font-extrabold leading-tight text-[#0F4C97] md:text-5xl">Contact Genies Business Consultancy</h1>
            <p className="mt-3 max-w-2xl text-base leading-8 text-[#0F4C97] md:text-lg">
              Let&apos;s discuss your brand growth goals, campaign priorities, and content roadmap.
            </p>

            <div className="mt-8 grid gap-6 lg:grid-cols-[42%_58%]">
              <div className="space-y-4">
                <a
                  href="https://wa.me/263783444044"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5"
                >
                  <span className="flex items-center gap-3 text-[#0F4C97]">
                    <span className="rounded-xl border border-[rgba(22,163,74,0.18)] bg-[rgba(255,255,255,0.75)] p-2 text-[#16A34A] transition-all duration-300">
                      <MessageCircle size={18} />
                    </span>
                    WhatsApp
                  </span>
                  <ArrowRight size={16} className="text-[#0F4C97]" />
                </a>

                <a href="mailto:nyashataru@gmail.com" className="glass-card flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5">
                  <span className="flex items-center gap-3 text-[#0F4C97]">
                    <span className="rounded-xl border border-[rgba(22,163,74,0.18)] bg-[rgba(255,255,255,0.75)] p-2 text-[#16A34A] transition-all duration-300">
                      <Mail size={18} />
                    </span>
                    nyashataru@gmail.com
                  </span>
                  <ArrowRight size={16} className="text-[#0F4C97]" />
                </a>

                <div className="glass-card flex items-center justify-between rounded-2xl p-4">
                  <span className="flex items-center gap-3 text-[#0F4C97]">
                    <span className="rounded-xl border border-[rgba(22,163,74,0.18)] bg-[rgba(255,255,255,0.75)] p-2 text-[#16A34A] transition-all duration-300">
                      <Phone size={18} />
                    </span>
                    Phone: +263 783 444 044
                  </span>
                </div>

                <Link to="/book-consultation" className="neon-btn block w-full text-center font-semibold">Book Consultation</Link>
              </div>

              <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-5 md:p-6">
                <div className="grid gap-4">
                  <label className="grid gap-2 text-sm text-[#0F4C97]">
                    Name
                    <input className="field" type="text" name="name" placeholder="Your full name" required />
                  </label>

                  <label className="grid gap-2 text-sm text-[#0F4C97]">
                    Email
                    <input className="field" type="email" name="email" placeholder="you@example.com" required />
                  </label>

                  <label className="grid gap-2 text-sm text-[#0F4C97]">
                    Service Interested In
                    <input className="field" type="text" name="service" placeholder="Social Media, Branding, Ads..." required />
                  </label>

                  <label className="grid gap-2 text-sm text-[#0F4C97]">
                    Message
                    <textarea className="field min-h-[130px]" name="message" placeholder="Tell us about your goals" required />
                  </label>

                  <button type="submit" className="rounded-full border border-[#d6ccff] bg-white/80 px-4 py-3 text-sm font-semibold text-[#0F4C97] transition hover:bg-white">
                    Send Inquiry
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}







