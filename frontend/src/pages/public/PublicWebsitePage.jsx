import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Code2,
  Globe,
  Lightbulb,
  Mail,
  Megaphone,
  Menu,
  MessageCircle,
  Palette,
  Phone,
  Facebook,
  FileText,
  ImagePlay,
  Instagram,
  Linkedin,
  Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import geniesLogo from "../../assets/genies-logo.png";
import heroImage from "../../assets/nyasha-hero.jpg";
import officeBackground from "../../assets/genies-office-background.png.jpeg";
import fashionLaunchImage from "../../assets/fashion-launch.png";
import foodBrandPushImage from "../../assets/food-brand-push.png";
import wellnessCampaignImage from "../../assets/wellness-campaign.png";

const services = [
  {
    title: "Marketing Consulting Services",
    description: "Strategic guidance to help businesses position their brand, attract the right audience, and turn marketing efforts into measurable growth.",
    icon: Lightbulb,
  },
  {
    title: "Digital Marketing Services",
    description: "Social media management, content strategy, campaign planning, and online visibility solutions designed to grow engagement and sales.",
    icon: Megaphone,
  },
  {
    title: "AI Systems",
    description: "Smart automation tools, AI assistants, and intelligent systems that help businesses save time, improve workflows, and make better decisions.",
    icon: Bot,
  },
  {
    title: "Designing",
    description: "Modern brand visuals, social media graphics, promotional designs, and digital assets that make your business look professional and memorable.",
    icon: Palette,
  },
  {
    title: "Softwares",
    description: "Custom software solutions, business systems, dashboards, and digital platforms built to simplify operations and support business growth.",
    icon: Code2,
  },
];

const pricing = [
  {
    name: "Basic Package",
    price: "$110",
    period: "per month",
    whatsappMessage: "Hello, I am interested in the Basic Social Media Management Package for $110 per month.",
    features: [
      "1 platform management",
      "Monthly content calendar",
      "Basic hashtag research",
      "Caption writing and brand tone alignment",
      "Page optimization",
      "Monthly performance report",
      "1 marketing consulting visit",
      "2 social media adverts",
    ],
  },
  {
    name: "Standard Package",
    price: "$200",
    period: "per month",
    whatsappMessage: "Hello, I am interested in the Standard Social Media Management Package for $200 per month.",
    features: [
      "2 platforms management",
      "Reels/short-form video strategy",
      "Engagement management",
      "Replying to comments and DMs",
      "Competitor analysis",
      "Content strategy development",
      "Story content planning",
      "Monthly analytics deep-dive",
      "2 marketing consulting visits",
      "4 social media adverts",
    ],
  },
  {
    name: "Premium Package",
    price: "$300",
    period: "per month",
    featured: true,
    whatsappMessage: "Hello, I am interested in the Premium Social Media Management Package for $300 per month.",
    features: [
      "3 platforms management",
      "Advanced video/reels production strategy",
      "Full engagement management",
      "Lead generation strategy",
      "Funnel and conversion optimization guidance",
      "Paid ads strategy consultation",
      "Content shooting direction",
      "Weekly performance tracking",
      "Custom growth roadmap",
      "4 marketing consulting visits",
      "6 social media adverts",
    ],
  },
];

const erpCards = [
  { title: "Client Management", icon: Users },
  { title: "Campaign Calendar", icon: CalendarDays },
  { title: "Content Scheduling", icon: ClipboardList },
  { title: "Invoices", icon: FileText },
  { title: "Reports", icon: BarChart3 },
  { title: "AI Assistant", icon: BrainCircuit },
];

const defaultPortfolio = [
  { title: "Fashion Launch", tag: "Instagram Growth + Reels", metric: "+210% Reach", image: fashionLaunchImage },
  { title: "Food Brand Push", tag: "Paid Ads + Stories", metric: "4.8x ROAS", image: foodBrandPushImage },
  { title: "Wellness Campaign", tag: "Branding + Content", metric: "+92% Engagement", image: wellnessCampaignImage },
];

const defaultTestimonials = [
  {
    name: "Fashion Launch",
    company: "Fashion Brand",
    rating: 5,
    message: "Genies Business Consultancy helped us grow our Instagram reach and create stronger fashion content that attracted more engagement.",
    image: "",
  },
  {
    name: "Food Brand Push",
    company: "Food Brand",
    rating: 5,
    message: "Our food campaign became more visible online through better reels, paid ads, and social media strategy.",
    image: "",
  },
  {
    name: "Wellness Campaign",
    company: "Wellness Brand",
    rating: 5,
    message: "Genies Business Consultancy improved our wellness brand presentation with clean content, better branding, and consistent engagement.",
    image: "",
  },
];

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export default function PublicWebsitePage({ initialSection = null }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroFailed, setHeroFailed] = useState(false);
  const [activeService, setActiveService] = useState(null);
  const [portfolio, setPortfolio] = useState(defaultPortfolio);
  const [portfolioLoading, setPortfolioLoading] = useState(false);
  const [testimonials, setTestimonials] = useState(defaultTestimonials);
  const [testimonialsLoading, setTestimonialsLoading] = useState(false);
  const [testimonialForm, setTestimonialForm] = useState({
    fullName: "",
    companyName: "",
    rating: "",
    message: "",
    profileImage: "",
  });
  const [testimonialError, setTestimonialError] = useState("");
  const [testimonialSuccess, setTestimonialSuccess] = useState("");

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/nyasha.taru.5?igsh=MmZtdWZjcDR1eHFn", label: "Instagram" },
    { icon: Facebook, href: "https://www.facebook.com/share/1BDeTWD4re/", label: "Facebook" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/nyasha-taru-978083262?utm_source=share_via&utm_content=profile&utm_medium=member_android", label: "LinkedIn" },
  ];

  const navLinks = [
    { to: "/services#services-section", label: "Services" },
    { to: "/about", label: "About Us" },
    { to: "/testimonials", label: "Testimonials" },
    { to: "/portfolio", label: "Portfolio" },
    { to: "/contact", label: "Contact" },
  ];

  const scrollToContact = () => {
    document.getElementById("contact-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToPackages = () => {
    document.getElementById("packages")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (location.hash === "#services-section") {
      const timer = setTimeout(() => {
        document.getElementById("services-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  useEffect(() => {
    const explicitHash = location.hash?.replace("#", "");
    const target =
      explicitHash ||
      initialSection ||
      (location.pathname === "/portfolio" ? "portfolio" : location.pathname === "/testimonials" ? "testimonials" : null);

    if (!target) return undefined;
    const timer = setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => clearTimeout(timer);
  }, [initialSection, location.hash, location.pathname]);

  useEffect(() => {
    const normalizePortfolio = (items) =>
      items.map((item, idx) => ({
        title: item.title || defaultPortfolio[idx]?.title || "Portfolio Project",
        tag: item.tag || item.category || defaultPortfolio[idx]?.tag || "Campaign",
        metric: item.metric || item.result || defaultPortfolio[idx]?.metric || "Performance Result",
        image: defaultPortfolio.find((d) => d.title === item.title)?.image || defaultPortfolio[idx % defaultPortfolio.length].image,
      }));

    const loadPortfolio = async () => {
      setPortfolioLoading(true);
      try {
        const response = await fetch(`${API_BASE_URL}/api/portfolio`);
        if (!response.ok) throw new Error(`Portfolio API returned ${response.status}`);
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setPortfolio(normalizePortfolio(data));
        } else {
          setPortfolio(defaultPortfolio);
        }
      } catch {
        setPortfolio(defaultPortfolio);
      } finally {
        setPortfolioLoading(false);
      }
    };
    loadPortfolio();
  }, []);

  useEffect(() => {
    const normalizeTestimonials = (items) =>
      items
        .map((item) => ({
          name: item.name || item.clientName || "Client Testimonial",
          company: item.company || "Business Client",
          rating: Number(item.rating || 5),
          message: item.message || item.quote || "",
        }))
        .filter((item) => item.message);

    const loadTestimonials = async () => {
      setTestimonialsLoading(true);
      try {
        const response = await fetch(`${API_BASE_URL}/api/testimonials`);
        if (!response.ok) throw new Error(`Testimonials API returned ${response.status}`);
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          const normalized = normalizeTestimonials(data);
          setTestimonials(normalized.length > 0 ? normalized : defaultTestimonials);
          window.localStorage.setItem("genies_testimonials", JSON.stringify(normalized.length > 0 ? normalized : defaultTestimonials));
          return;
        }
      } catch {
        // Silent fallback to local storage/default data.
      } finally {
        setTestimonialsLoading(false);
      }

      const stored = window.localStorage.getItem("genies_testimonials");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setTestimonials(parsed);
            return;
          }
        } catch {
          // Ignore malformed localStorage payload.
        }
      }
      setTestimonials(defaultTestimonials);
    };

    loadTestimonials();
  }, []);

  const handleTestimonialChange = (field, value) => {
    setTestimonialForm((prev) => ({ ...prev, [field]: value }));
    setTestimonialError("");
    setTestimonialSuccess("");
  };

  const handleTestimonialImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      handleTestimonialChange("profileImage", "");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      handleTestimonialChange("profileImage", typeof reader.result === "string" ? reader.result : "");
    };
    reader.readAsDataURL(file);
  };

  const handleTestimonialSubmit = async (event) => {
    event.preventDefault();

    const fullName = testimonialForm.fullName.trim();
    const companyName = testimonialForm.companyName.trim();
    const message = testimonialForm.message.trim();
    const rating = Number(testimonialForm.rating);

    if (!fullName || !companyName || !message || !rating) {
      setTestimonialError("Please complete all required fields before submitting.");
      setTestimonialSuccess("");
      return;
    }

    const entry = {
      name: fullName,
      company: companyName,
      rating,
      message,
      image: testimonialForm.profileImage || "",
    };

    let persisted = false;
    try {
      const response = await fetch(`${API_BASE_URL}/api/testimonials`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: fullName,
          company: companyName,
          rating,
          quote: message,
        }),
      });
      if (response.ok) {
        const saved = await response.json();
        const apiEntry = {
          name: saved.clientName || fullName,
          company: saved.company || companyName,
          rating: Number(saved.rating || rating),
          message: saved.quote || message,
          image: testimonialForm.profileImage || "",
        };
        const nextFromApi = [apiEntry, ...testimonials];
        setTestimonials(nextFromApi);
        window.localStorage.setItem("genies_testimonials", JSON.stringify(nextFromApi));
        persisted = true;
      }
    } catch {
      // Use fallback below.
    }

    if (!persisted) {
      const nextTestimonials = [entry, ...testimonials];
      setTestimonials(nextTestimonials);
      window.localStorage.setItem("genies_testimonials", JSON.stringify(nextTestimonials));
    }

    setTestimonialForm({ fullName: "", companyName: "", rating: "", message: "", profileImage: "" });
    setTestimonialError("");
    setTestimonialSuccess("Thank you! Your testimonial has been submitted.");
  };

  return (
    <div
      className="homepage-bg relative min-h-screen overflow-x-hidden overflow-y-visible text-[#0F4C97]"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.35)), url(${officeBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(0,0,0,0.16),transparent_35%),radial-gradient(circle_at_84%_16%,rgba(0,0,0,0.12),transparent_42%)]" />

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
                className="relative py-1 text-[#1e293b] transition-colors duration-300 hover:text-[#334155] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#8b5cf6] after:transition-all after:duration-300 hover:after:w-full"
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
                className="rounded-xl border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-[#0F4C97]"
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

        <main className="mx-auto mt-10 flex w-full max-w-7xl flex-col gap-14">
          <motion.section
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-[32px] p-7 md:p-10"
          >
            <div className="grid items-center gap-7 md:grid-cols-[51%_45%] md:justify-between">
              <div className="rounded-[28px] border border-white/70 bg-white/58 p-7 backdrop-blur-lg md:p-8">
                <p className="w-fit rounded-full border border-white/70 bg-white/70 px-3 py-1 text-xs text-[#0F4C97]">Social Media + ERP Platform</p>
                <h1 className="mt-5 text-4xl font-extrabold leading-tight text-[#0F4C97] md:text-6xl">
                  Grow Your Brand Through
                  <span className="block bg-gradient-to-r from-[#8b5cf6] to-[#a78bfa] bg-clip-text text-transparent">Strategic Social Media</span>
                </h1>
                <p className="mt-5 text-base leading-8 text-[#0F4C97] md:text-lg">
                  Genies Business Consultancy helps businesses increase visibility, engagement, and sales through structured content strategy, branding, and performance-driven campaigns.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/contact" className="neon-btn font-semibold">Get Started</Link>
                  <button
                    type="button"
                    onClick={scrollToPackages}
                    className="rounded-full border border-[#c4b5fd]/60 bg-white/55 px-5 py-3 font-semibold text-[#0F4C97] backdrop-blur-md transition hover:bg-white/80"
                  >
                    View Packages
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-[30px] border border-white/75 bg-white/58 shadow-[0_10px_40px_rgba(180,160,255,0.08)]">
                {heroFailed ? (
                  <div className="flex h-[460px] items-center justify-center bg-gradient-to-br from-[#FCFAF5] to-[#FFFFFF] px-6 text-center text-sm text-[#0F4C97] md:h-[620px]">
                    Genies Business Consultancy portrait unavailable right now.
                  </div>
                ) : (
                  <img
                    src={heroImage}
                    alt="Genies Business Consultancy portrait"
                    className="h-[460px] w-full object-cover object-top md:h-[620px]"
                    onError={() => setHeroFailed(true)}
                  />
                )}
              </div>
            </div>

            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {[["150+ Campaigns", "Delivered across brands and categories"], ["92% Engagement", "Average audience interaction improvement"], ["24/7 Support", "Client communication and campaign monitoring"]].map(([title, text]) => (
                <div key={title} className="rounded-2xl border border-white/75 bg-white/55 p-5 backdrop-blur-md">
                  <p className="text-2xl font-bold text-[#0F4C97]">{title}</p>
                  <p className="mt-1 text-sm text-[#0F4C97]">{text}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <section id="services-section" className="glass-card rounded-[32px] p-6 md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#D4A64F]">Our Services</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#0F4C97] md:text-4xl">Smart Systems. Powerful Marketing. Real Growth.</h2>
            <p className="mt-3 max-w-3xl text-[#0F4C97]">Build Your Brand With Smart Systems for Digital Growth.</p>
            <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div key={service.title} className="glass-card rounded-2xl p-5 text-[#0F4C97] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(212,166,79,0.16)]">
                    <div className="mb-3 inline-flex rounded-xl border border-[#D4A64F]/45 bg-[#D4A64F]/12 p-2.5 text-[#D4A64F]">
                      <Icon size={18} />
                    </div>
                    <h3 className="text-lg font-bold text-[#0F4C97]">{service.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#0F4C97]">{service.description}</p>
                    <button className="mt-4 rounded-full border border-[rgba(15,76,151,0.2)] bg-white/80 px-4 py-2 text-sm font-semibold text-[#0F4C97] transition hover:border-[#0F4C97] hover:text-[#2563EB]" onClick={() => setActiveService(service)}>
                      Learn More
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 rounded-2xl border border-[#D4A64F]/35 bg-white/75 p-6">
              <h3 className="text-2xl font-bold text-[#0F4C97]">Ready to grow smarter?</h3>
              <p className="mt-2 max-w-3xl text-[#0F4C97]">Let Genies Business Consultancy help you build systems, marketing, and digital tools that move your business forward.</p>
              <button className="neon-btn mt-4 font-semibold" onClick={scrollToContact}>Contact Us</button>
            </div>
          </section>

          <section className="glass-card rounded-[32px] p-6 md:p-8" id="packages">
            <h2 className="text-3xl font-extrabold text-[#0F4C97] md:text-4xl">Social Media Management Packages</h2>
            <p className="mt-2 text-[#0F4C97]">Choose a social media package designed to grow your brand, increase engagement, and improve online visibility.</p>

            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {pricing.map((pkg) => (
                <div
                  key={pkg.name}
                  className={`rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                    pkg.featured
                      ? "border-[1.5px] border-[rgba(212,166,79,0.62)] bg-[rgba(255,255,255,0.12)] backdrop-blur-[18px] shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
                      : "border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.12)] backdrop-blur-[14px] shadow-[0_10px_30px_rgba(15,76,151,0.08)]"
                  }`}
                >
                  {pkg.featured ? <p className="mb-3 inline-flex rounded-full border border-[#D4A64F]/60 bg-[#D4A64F]/15 px-3 py-1 text-xs font-semibold text-[#D4A64F]">Featured</p> : null}
                  <p className="text-sm text-[#0F4C97]">{pkg.name}</p>
                  <div className="mt-1 flex items-end gap-2">
                    <p className="text-4xl font-extrabold text-[#0F4C97]">{pkg.price}</p>
                    <p className="pb-1 text-sm text-[#0F4C97]">{pkg.period}</p>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-[#0F4C97]">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#D4A64F]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/263783444044?text=${encodeURIComponent(pkg.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Get started with ${pkg.name} on WhatsApp`}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition ${pkg.featured ? "bg-gradient-to-r from-[#0F4C97] to-[#2563EB] text-white shadow-[0_12px_28px_rgba(15,76,151,0.25)] hover:border-[#0F4C97] hover:bg-[rgba(219,234,254,0.85)] hover:bg-none hover:text-[#0F4C97]" : "border border-[rgba(15,76,151,0.18)] bg-white/75 text-[#0F4C97] hover:border-[#0F4C97] hover:bg-[rgba(219,234,254,0.85)] hover:text-[#0F4C97]"}`}
                  >
                    Get Started <ArrowRight size={16} />
                  </a>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-5 md:grid-cols-3">
            {erpCards.map(({ title, icon: Icon }) => (
              <div key={title} className="glass-card rounded-2xl p-6 transition duration-300 hover:-translate-y-1">
                <Icon className="text-[#D4A64F]" />
                <p className="mt-3 font-semibold text-[#0F4C97]">{title}</p>
              </div>
            ))}
          </section>

          <section className="glass-card rounded-[30px] p-6 md:p-8" id="portfolio">
            <h2 className="text-3xl font-extrabold text-[#0F4C97] md:text-4xl">Portfolio</h2>
            <p className="mt-2 text-[#0F4C97]">Recent brand growth, campaign, and digital transformation projects.</p>
            {portfolioLoading ? <p className="mt-3 text-sm text-[#0F4C97]">Loading portfolio projects...</p> : null}
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {portfolio.map((item) => (
                <article
                  key={item.title}
                  className="portfolio-card overflow-hidden rounded-[24px] border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.12)] p-5 backdrop-blur-[14px] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(15,76,151,0.16)]"
                >
                  <div className="overflow-hidden rounded-[18px]">
                    <img
                      src={item.image}
                      alt={`${item.title} project`}
                      className="portfolio-image block h-[200px] w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <p className="mt-4 text-lg font-semibold text-[#0F4C97]">{item.title}</p>
                  <p className="mt-1 text-sm text-[#0F4C97]">Category: {item.tag}</p>
                  <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3 py-1 text-xs text-[#0F4C97]">
                    <ImagePlay size={13} /> Result: {item.metric}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="glass-card rounded-[30px] p-6 md:p-8" id="testimonials">
            <h2 className="text-3xl font-extrabold text-[#0F4C97] md:text-4xl">Testimonials</h2>
            <p className="mt-2 text-[#0F4C97]">Share your experience and see what clients are saying.</p>
            {testimonialsLoading ? <p className="mt-3 text-sm text-[#0F4C97]">Loading testimonials...</p> : null}

            <form onSubmit={handleTestimonialSubmit} className="mt-6 grid gap-4 rounded-2xl border border-white/70 bg-white/55 p-5 backdrop-blur-md md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium text-[#0F4C97]">
                Full Name
                <input
                  className="field"
                  type="text"
                  value={testimonialForm.fullName}
                  onChange={(e) => handleTestimonialChange("fullName", e.target.value)}
                  placeholder="Your full name"
                  required
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-[#0F4C97]">
                Company/Business Name
                <input
                  className="field"
                  type="text"
                  value={testimonialForm.companyName}
                  onChange={(e) => handleTestimonialChange("companyName", e.target.value)}
                  placeholder="Your company or business"
                  required
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-[#0F4C97]">
                Rating
                <select
                  className="field"
                  value={testimonialForm.rating}
                  onChange={(e) => handleTestimonialChange("rating", e.target.value)}
                  required
                >
                  <option value="">Select rating</option>
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Very Good</option>
                  <option value="3">3 - Good</option>
                  <option value="2">2 - Fair</option>
                  <option value="1">1 - Poor</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm font-medium text-[#0F4C97] md:col-span-2">
                Testimonial Message
                <textarea
                  className="field min-h-[120px]"
                  value={testimonialForm.message}
                  onChange={(e) => handleTestimonialChange("message", e.target.value)}
                  placeholder="Tell us about your experience"
                  required
                />
              </label>
              <label className="grid gap-2 text-sm font-medium text-[#0F4C97] md:col-span-2">
                Optional Profile Image
                <input
                  className="field"
                  type="file"
                  accept="image/*"
                  onChange={handleTestimonialImageChange}
                  aria-label="Upload optional profile image"
                />
              </label>
              <div className="md:col-span-2">
                {testimonialError ? <p className="mb-3 text-sm text-rose-600">{testimonialError}</p> : null}
                {testimonialSuccess ? <p className="mb-3 text-sm text-emerald-700">{testimonialSuccess}</p> : null}
                <button type="submit" className="rounded-full border border-[#d6ccff] bg-white/80 px-5 py-3 text-sm font-semibold text-[#0F4C97] transition hover:bg-white">
                  Submit Testimonial
                </button>
              </div>
            </form>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {testimonials.map((item, i) => (
                <motion.article
                  key={`${item.name}-${item.company}-${i}`}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="overflow-hidden rounded-[24px] border border-[rgba(255,255,255,0.18)] bg-[rgba(255,255,255,0.12)] p-5 backdrop-blur-[14px]"
                >
                  <div className="mb-3 flex items-center gap-3">
                    {item.image ? (
                      <img src={item.image} alt={`${item.name} profile`} className="h-10 w-10 rounded-full border border-white/60 object-cover" />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/45 text-xs font-bold text-[#0F4C97]">
                        {item.name?.slice(0, 1) || "C"}
                      </div>
                    )}
                    <div className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold text-[#0F4C97]">
                      {"★".repeat(item.rating)}
                    </div>
                  </div>
                  <p className="leading-8 text-[#0F4C97]">&quot;{item.message}&quot;</p>
                  <p className="mt-4 font-semibold text-[#0F4C97]">{item.name}</p>
                  <p className="text-sm text-[#0F4C97]">{item.company}</p>
                </motion.article>
              ))}
            </div>
          </section>

          <section className="glass-card rounded-[30px] p-7 md:p-10" id="contact-section">
            <div className="grid gap-7 md:grid-cols-2">
              <div>
                <h2 className="text-3xl font-extrabold text-[#0F4C97]">Book Your Consultation</h2>
                <p className="mt-3 leading-8 text-[#0F4C97]">Plan your campaign strategy, content workflow, and ERP setup in one focused session.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://wa.me/263783444044?text=Hello%2C%20I%20would%20like%20to%20book%20a%20consultation%20with%20Genies%20Business%20Consultancy."
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Book consultation on WhatsApp"
                    className="rounded-full bg-[#25d366] px-5 py-3 font-semibold text-white shadow-[0_10px_20px_rgba(37,211,102,0.22)]"
                  >
                    WhatsApp CTA
                  </a>
                  <Link to="/contact" aria-label="Open contact page to book consultation" className="neon-btn font-semibold">Book Consultation</Link>
                </div>
              </div>
              <div className="grid gap-3">
                <input className="field" placeholder="Your Name" />
                <input className="field" placeholder="Email Address" />
                <textarea className="field min-h-[110px]" placeholder="Project Details" />
                <button className="rounded-full border border-[#d6ccff] bg-white/80 px-4 py-3 font-semibold text-[#0F4C97]">Send Message</button>
              </div>
            </div>
          </section>

          <section className="glass-card rounded-[30px] p-7 md:p-10">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/75 bg-white/68 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-[#0F4C97]">Contact</p>
                <h3 className="mt-3 text-3xl font-bold text-[#0F4C97]">Genies Business Consultancy</h3>
                <p className="mt-2 text-lg text-[#0F4C97]">Social Media Manager</p>
                <p className="mt-5 text-sm leading-8 text-[#0F4C97]">Reach out for social media management, branding strategy, and performance-driven campaign support.</p>
              </div>

              <div className="grid gap-3">
                {[
                  { label: "Phone", value: "+263 783 444 044", href: "tel:+263783444044", icon: Phone },
                  { label: "Website", value: "www.nyashataru.com", href: "https://www.nyashataru.com", icon: Globe, external: true },
                  { label: "Email", value: "nyashataru@gmail.com", href: "mailto:nyashataru@gmail.com", icon: Mail },
                  { label: "WhatsApp", value: "+263 783 444 044", href: "https://wa.me/263783444044", icon: MessageCircle, external: true },
                ].map(({ label, value, href, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/75 bg-white/68 p-4 transition hover:-translate-y-0.5"
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={`${label}: ${value}`}
                  >
                    <span className="rounded-xl border border-[rgba(22,163,74,0.18)] bg-[rgba(255,255,255,0.75)] p-2.5 text-[#16A34A] transition-all duration-300 group-hover:bg-[rgba(220,252,231,0.9)] group-hover:text-[#15803D]"><Icon size={18} /></span>
                    <span>
                      <p className="text-xs uppercase tracking-wider text-[#0F4C97]">{label}</p>
                      <p className="text-sm font-medium text-[#0F4C97] group-hover:text-[#2563EB]">{value}</p>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <footer className="glass-card rounded-2xl px-6 py-5 text-sm text-[#0F4C97]">
            <div className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
              <p>© {new Date().getFullYear()} Genies Business Consultancy. All rights reserved.</p>
              <p>Social Media Management • Branding • Campaign Strategy</p>
            </div>
          </footer>
        </main>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="pointer-events-none fixed bottom-6 right-6 z-20 hidden gap-3 md:flex">
          {socialLinks.map(({ icon: Icon, href, label }, i) => (
            <motion.div
              key={label}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2.1 + i * 0.2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-auto group rounded-full border border-[rgba(15,76,151,0.2)] bg-[#0F4C97] p-3 shadow-[0_8px_24px_rgba(15,76,151,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-[3px] hover:bg-[#0c3f7e]"
            >
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="block text-white transition-colors duration-300 group-hover:text-white"><Icon size={18} /></a>
            </motion.div>
          ))}
        </motion.div>
      </div>
      {activeService ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4 backdrop-blur-sm">
          <div className="glass-card w-full max-w-xl rounded-3xl p-6 text-[#0F4C97]">
            <div className="mb-4 flex items-start justify-between gap-4">
              <h3 className="text-2xl font-bold">{activeService.title}</h3>
              <button className="rounded-full border border-[rgba(15,76,151,0.2)] px-3 py-1 text-sm font-semibold hover:text-[#2563EB]" onClick={() => setActiveService(null)}>Close</button>
            </div>
            <p className="leading-8">{activeService.description}</p>
            <button className="mt-5 rounded-full border border-[rgba(15,76,151,0.2)] bg-white/80 px-4 py-2 text-sm font-semibold text-[#0F4C97] transition hover:border-[#0F4C97] hover:text-[#2563EB]" onClick={scrollToContact}>
              Contact Us
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}







