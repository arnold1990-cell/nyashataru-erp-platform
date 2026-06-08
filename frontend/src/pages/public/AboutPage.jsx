import {
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  Code2,
  Cog,
  Cpu,
  Gauge,
  Globe,
  Lightbulb,
  Menu,
  Palette,
  PhoneCall,
  Presentation,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import geniesLogo from "../../assets/genies-logo.png";

const whatWeHelpDo = [
  { text: "Increase brand visibility", icon: Globe },
  { text: "Improve customer engagement", icon: Users },
  { text: "Streamline operations", icon: Cog },
  { text: "Build modern digital platforms", icon: Code2 },
  { text: "Automate business processes", icon: Cpu },
  { text: "Deliver measurable business growth", icon: TrendingUp },
];

const services = [
  { title: "Social Media Management", icon: Presentation },
  { title: "Marketing Consulting", icon: BriefcaseBusiness },
  { title: "AI Business Systems", icon: Bot },
  { title: "ERP & Business Solutions", icon: Gauge },
  { title: "Website & Software Development", icon: Code2 },
  { title: "Graphic & Brand Designing", icon: Palette },
  { title: "Business Automation Solutions", icon: Sparkles },
];

const whyChooseUs = [
  { text: "Modern and creative solutions", icon: Lightbulb },
  { text: "Business-focused strategies", icon: Target },
  { text: "Professional and reliable support", icon: ShieldCheck },
  { text: "Customized systems for your needs", icon: Cog },
  { text: "Strong focus on growth and performance", icon: TrendingUp },
  { text: "Passion for innovation and technology", icon: Cpu },
];

export default function AboutPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/services#services-section", label: "Services" },
    { to: "/about", label: "About Us" },
    { to: "/testimonials", label: "Testimonials" },
    { to: "/portfolio", label: "Portfolio" },
    { to: "/contact", label: "Contact" },
  ];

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
                  link.to === "/about" ? "font-semibold text-[#1e293b]" : "text-[#1e293b]"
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
            className={`${mobileMenuOpen ? "grid" : "hidden"} absolute left-5 right-5 top-[96px] z-30 gap-2 rounded-2xl border border-white/75 bg-white/90 p-3 shadow-[0_18px_40px_rgba(104,80,180,0.12)] backdrop-blur-xl lg:hidden`}
          >
            {navLinks.map((link) => (
              <Link
                key={`mobile-${link.to}`}
                to={link.to}
                aria-label={link.label}
                className={`rounded-xl border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-[#0F4C97] ${
                  link.to === "/about" ? "text-[#0F4C97]" : ""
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

        <main className="mx-auto mt-10 flex w-full max-w-7xl flex-col gap-8">
          <section className="glass-card rounded-[32px] p-7 md:p-10">
            <p className="w-fit rounded-full border border-white/70 bg-white/70 px-3 py-1 text-xs text-[#0F4C97]">About Us</p>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#0F4C97] md:text-5xl">Genies Business Consultancy</h1>
            <p className="mt-5 max-w-5xl text-base leading-8 text-[#0F4C97] md:text-lg">
              At Genies Business Consultancy, we help businesses grow through smart digital solutions, modern marketing strategies, and innovative business systems.
            </p>
            <p className="mt-4 max-w-5xl text-base leading-8 text-[#0F4C97] md:text-lg">
              We specialize in Social Media Management, Marketing Consultancy, AI Systems, Branding, ERP Solutions, and Custom Software Development designed to help businesses operate more efficiently and build a stronger online presence.
            </p>
            <p className="mt-4 max-w-5xl text-base leading-8 text-[#0F4C97] md:text-lg">
              Our goal is to help brands move from traditional operations to smart digital growth by combining creativity, technology, and business strategy.
            </p>
          </section>

          <section className="glass-card rounded-[32px] p-7 md:p-10">
            <h2 className="text-2xl font-bold text-[#0F4C97] md:text-3xl">What We Help Businesses Do</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {whatWeHelpDo.map((item) => (
                <article key={item.text} className="rounded-2xl border border-white/75 bg-white/70 p-5 shadow-[0_12px_24px_rgba(120,90,190,0.1)]">
                  <div className="mb-3 inline-flex rounded-xl border border-white/80 bg-white/85 p-2 text-[#7c3aed]">
                    <item.icon size={18} />
                  </div>
                  <p className="text-sm font-semibold text-[#0F4C97]">{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="glass-card rounded-[32px] p-7 md:p-10">
            <h2 className="text-2xl font-bold text-[#0F4C97] md:text-3xl">Our Services</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => (
                <article key={service.title} className="rounded-2xl border border-white/75 bg-white/70 p-5 shadow-[0_12px_24px_rgba(120,90,190,0.1)]">
                  <div className="mb-3 inline-flex rounded-xl border border-white/80 bg-white/85 p-2 text-[#7c3aed]">
                    <service.icon size={18} />
                  </div>
                  <p className="text-sm font-semibold text-[#0F4C97]">{service.title}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-5 lg:grid-cols-2">
            <article className="glass-card rounded-[28px] p-7 md:p-8">
              <h2 className="text-2xl font-bold text-[#0F4C97] md:text-3xl">Our Vision</h2>
              <p className="mt-4 text-base leading-8 text-[#0F4C97] md:text-lg">
                To become a leading digital consultancy that empowers businesses through innovation, technology, and strategic growth solutions.
              </p>
            </article>

            <article className="glass-card rounded-[28px] p-7 md:p-8">
              <h2 className="text-2xl font-bold text-[#0F4C97] md:text-3xl">Our Mission</h2>
              <p className="mt-4 text-base leading-8 text-[#0F4C97] md:text-lg">
                To help businesses grow smarter by delivering modern, reliable, and results-driven digital solutions that create long-term success.
              </p>
            </article>
          </section>

          <section className="glass-card rounded-[32px] p-7 md:p-10">
            <h2 className="text-2xl font-bold text-[#0F4C97] md:text-3xl">Why Choose Us</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {whyChooseUs.map((item) => (
                <article key={item.text} className="rounded-2xl border border-white/75 bg-white/70 p-5 shadow-[0_12px_24px_rgba(120,90,190,0.1)]">
                  <div className="mb-3 inline-flex rounded-xl border border-white/80 bg-white/85 p-2 text-[#7c3aed]">
                    <item.icon size={18} />
                  </div>
                  <p className="text-sm font-semibold text-[#0F4C97]">{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="glass-card rounded-[28px] p-7 md:p-8">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h3 className="text-xl font-bold text-[#0F4C97] md:text-2xl">Ready to Grow Your Business Smarter?</h3>
                <p className="mt-2 text-sm leading-7 text-[#0F4C97] md:text-base">
                  Let&apos;s build your digital growth strategy with the right blend of creativity, systems, and technology.
                </p>
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_24px_rgba(124,58,237,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(168,85,247,0.35)]">
                Contact Us
                <ArrowRight size={16} />
              </Link>
            </div>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/75 bg-white/70 px-3 py-1 text-xs text-[#0F4C97]">
              <PhoneCall size={14} />
              Professional consultancy and implementation support
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
