import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Globe2,
  Layers3,
  Menu,
  MonitorSmartphone,
  Search,
  Settings2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from "lucide-react";

export const Route = createFileRoute(
  "/services/wordpress-website-development"
)({
  component: WordPressWebsiteDevelopment,
  head: () => ({
    meta: [
      {
        title: "WordPress Website Development Services | Touheed Dev",
      },
      {
        name: "description",
        content:
          "Professional WordPress website development services by Touheed Dev. Build fast, responsive, SEO-friendly and custom WordPress websites for businesses, agencies and professionals.",
      },
      {
        name: "robots",
        content: "index, follow",
      },
    ],
  }),
});

const nav = [
  { label: "Home", href: "/#home" },
  { label: "About Me", href: "/#about" },
  { label: "Skills & Tech Stack", href: "/#skills" },
  { label: "WordPress Services", href: "/#services" },
  { label: "Featured Projects", href: "/#projects" },
  { label: "Contact Me", href: "/#contact" },
];

const services = [
  {
    icon: Code2,
    title: "Custom WordPress Development",
    desc: "Custom WordPress websites developed around your business goals, content structure, branding, and functionality requirements.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive Website Development",
    desc: "Mobile-friendly WordPress websites that provide a consistent experience across desktops, tablets, and smartphones.",
  },
  {
    icon: Layers3,
    title: "Elementor Website Development",
    desc: "Professional Elementor websites with reusable sections, clean layouts, responsive controls, and easy content management.",
  },
  {
    icon: Settings2,
    title: "Theme Customization",
    desc: "Customize existing WordPress themes to match your design, functionality, branding, and business requirements.",
  },
  {
    icon: Globe2,
    title: "Business Website Development",
    desc: "Professional websites for businesses, agencies, consultants, startups, service providers, and personal brands.",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    desc: "Performance-focused development with optimized assets, clean code, caching compatibility, and Core Web Vitals in mind.",
  },
];

const benefits = [
  "Custom WordPress development based on your requirements",
  "Fully responsive and mobile-friendly layouts",
  "SEO-friendly website structure",
  "Clean and maintainable WordPress implementation",
  "Elementor, WPBakery and Semplice expertise",
  "Custom PHP, JavaScript and WordPress functionality",
  "Fast-loading and performance-focused websites",
  "Easy-to-manage WordPress admin experience",
  "Cross-browser and cross-device testing",
  "Security-conscious development practices",
];

const websiteTypes = [
  {
    title: "Business Websites",
    desc: "Professional websites designed to establish credibility and generate leads.",
  },
  {
    title: "Corporate Websites",
    desc: "Scalable WordPress websites for companies and organizations.",
  },
  {
    title: "Agency Websites",
    desc: "Modern agency websites with services, portfolios, case studies and contact flows.",
  },
  {
    title: "Portfolio Websites",
    desc: "Personal and professional portfolios designed to showcase skills and projects.",
  },
  {
    title: "Landing Pages",
    desc: "Conversion-focused WordPress landing pages for campaigns, products and services.",
  },
  {
    title: "WooCommerce Websites",
    desc: "WordPress-powered online stores with customized product and checkout experiences.",
  },
];

const process = [
  {
    number: "01",
    title: "Project Discovery",
    desc: "I understand your business, target audience, goals, required pages, functionality, and design expectations.",
  },
  {
    number: "02",
    title: "Planning & Structure",
    desc: "The website structure, content hierarchy, user flow, technical requirements, and WordPress approach are planned.",
  },
  {
    number: "03",
    title: "Development",
    desc: "The website is built using WordPress with responsive frontend development and the required custom functionality.",
  },
  {
    number: "04",
    title: "Testing & Optimization",
    desc: "I test responsiveness, forms, navigation, functionality, browser compatibility, performance, and basic SEO implementation.",
  },
  {
    number: "05",
    title: "Launch & Support",
    desc: "After final checks, the website is prepared for launch with ongoing maintenance and support available when required.",
  },
];

const faqs = [
  {
    question: "How much does a WordPress website cost?",
    answer:
      "The cost depends on the number of pages, design requirements, functionality, integrations, and whether the website requires custom development. I can provide a project-specific estimate after reviewing your requirements.",
  },
  {
    question: "Can you build a completely custom WordPress website?",
    answer:
      "Yes. I can develop custom WordPress websites using custom theme development, theme customization, Elementor, PHP, JavaScript, and WordPress hooks based on the project requirements.",
  },
  {
    question: "Will my WordPress website be mobile-friendly?",
    answer:
      "Yes. Responsive development is part of the process. The website is tested across common desktop, tablet, and mobile screen sizes.",
  },
  {
    question: "Can you use Elementor for my website?",
    answer:
      "Yes. Elementor is one of my primary WordPress development tools. I can build new websites with Elementor or customize an existing Elementor website.",
  },
  {
    question: "Can you optimize an existing WordPress website?",
    answer:
      "Yes. I can work on existing WordPress websites for speed optimization, responsive fixes, technical improvements, SEO-related improvements, bug fixing, theme customization, and functionality updates.",
  },
  {
    question: "Do you provide WordPress maintenance after development?",
    answer:
      "Yes. Ongoing WordPress maintenance can include updates, backups, security checks, bug fixes, performance improvements, content-related technical changes, and general website support.",
  },
];

function WordPressWebsiteDevelopment() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 max-w-7xl px-4">
          <div className="glass flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
            <a href="/#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-bg font-bold text-primary-foreground">
                T
              </span>

              <span className="font-display text-lg font-bold">
                Touheed<span className="gradient-text">.dev</span>
              </span>
            </a>

            <nav className="hidden items-center gap-8 md:flex">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground transition hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden md:block">
              <a
                href="https://wa.me/923170772520"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl gradient-bg px-4 py-2 text-sm font-semibold text-primary-foreground glow transition hover:scale-105"
              >
                Hire Me
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <button
              aria-label="Menu"
              onClick={() => setMenuOpen((value) => !value)}
              className="rounded-lg p-2 md:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          {menuOpen && (
            <div className="glass mt-2 rounded-2xl p-4 md:hidden">
              <nav className="flex flex-col gap-3">
                {nav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-sm text-muted-foreground transition hover:text-foreground"
                  >
                    {item.label}
                  </a>
                ))}

                <a
                  href="https://wa.me/923170772520"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl gradient-bg px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  Hire Me
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />

        <div className="relative mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              WordPress Website Development
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Build a{" "}
              <span className="gradient-text">
                Fast, Professional & SEO-Friendly
              </span>{" "}
              WordPress Website
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">
              I provide professional WordPress website development services
              for businesses, agencies, professionals, and brands. With 4+
              years of hands-on WordPress experience, I build responsive,
              secure, high-performance websites that are easy to manage and
              designed around your business goals.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl gradient-bg px-6 py-3 font-semibold text-primary-foreground glow transition hover:scale-105"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="/#projects"
                className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition hover:bg-white/10"
              >
                View My Projects
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="glass rounded-3xl p-6 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-primary-foreground">
                <Code2 className="h-6 w-6" />
              </div>

              <h3 className="mt-4 font-display text-lg font-bold">
                4+ Years Experience
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Hands-on WordPress development experience across different
                website types and requirements.
              </p>
            </div>

            <div className="glass rounded-3xl p-6 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-primary-foreground">
                <Smartphone className="h-6 w-6" />
              </div>

              <h3 className="mt-4 font-display text-lg font-bold">
                Fully Responsive
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Websites designed and developed to work smoothly across
                desktop, tablet, and mobile devices.
              </p>
            </div>

            <div className="glass rounded-3xl p-6 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-primary-foreground">
                <Search className="h-6 w-6" />
              </div>

              <h3 className="mt-4 font-display text-lg font-bold">
                SEO-Friendly
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Clean website structures and performance-conscious development
                to support your SEO strategy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl gradient-bg opacity-20 blur-2xl" />

              <div className="glass relative rounded-3xl p-8">
                <div className="grid h-14 w-14 place-items-center rounded-2xl gradient-bg text-primary-foreground">
                  <Globe2 className="h-7 w-7" />
                </div>

                <h2 className="mt-6 font-display text-2xl font-bold">
                  WordPress Development Built Around Your Business
                </h2>

                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  Your website should not only look professional. It should
                  also be fast, responsive, easy to manage, secure, and ready
                  to support your business goals.
                </p>

                <div className="mt-6 space-y-3 text-sm">
                  {[
                    "Custom website structure",
                    "Responsive frontend development",
                    "SEO-friendly implementation",
                    "Performance-focused development",
                    "Easy WordPress management",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">
              WordPress Website Development
            </div>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Professional WordPress Websites{" "}
              <span className="gradient-text">
                Designed to Perform
              </span>
            </h2>

            <p className="mt-6 text-muted-foreground">
              I develop WordPress websites that combine professional design,
              responsive frontend development, reliable WordPress
              functionality, and a strong technical foundation. Whether you
              need a new business website or want to rebuild an existing
              WordPress site, I can help turn your requirements into a
              practical and scalable website.
            </p>

            <p className="mt-4 text-muted-foreground">
              My development approach focuses on clean implementation,
              usability, performance, SEO-friendly structure, and easy content
              management. I work with WordPress, Elementor, WPBakery,
              Semplice, PHP, JavaScript, jQuery, MySQL, and WooCommerce to
              create websites that fit the specific needs of each project.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                "Custom WordPress Development",
                "Elementor Development",
                "Theme Customization",
                "WooCommerce Development",
              ].map((item) => (
                <div
                  key={item}
                  className="glass flex items-center gap-3 rounded-2xl p-4"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">
              What I Can Build
            </div>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              WordPress Development{" "}
              <span className="gradient-text">Services</span>
            </h2>

            <p className="mt-5 text-muted-foreground">
              From a simple business website to a fully customized WordPress
              solution, I provide development services based on your goals,
              design, functionality, and content requirements.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group glass relative overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full gradient-bg opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />

                <div className="relative">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-accent">
                Why Work With Me
              </div>

              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                A WordPress Website{" "}
                <span className="gradient-text">
                  Built for Your Goals
                </span>
              </h2>

              <p className="mt-6 text-muted-foreground">
                I focus on more than just visual design. Every website needs a
                strong technical foundation, responsive implementation, good
                performance, and a structure that allows you to manage and
                grow your website over time.
              </p>

              <a
                href="/#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-xl gradient-bg px-6 py-3 font-semibold text-primary-foreground glow transition hover:scale-105"
              >
                Discuss Your Website
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="glass rounded-3xl p-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Website Types */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">
              Website Types
            </div>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              WordPress Websites{" "}
              <span className="gradient-text">I Develop</span>
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {websiteTypes.map((item) => (
              <div
                key={item.title}
                className="glass rounded-3xl p-6 transition hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-bg text-primary-foreground">
                    <Globe2 className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">
              Development Process
            </div>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              From Idea to{" "}
              <span className="gradient-text">Live Website</span>
            </h2>

            <p className="mt-5 text-muted-foreground">
              A straightforward development process helps keep the project
              organized, transparent, and focused on the final business goal.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
            {process.map((item) => (
              <div
                key={item.number}
                className="glass rounded-3xl p-6"
              >
                <div className="text-3xl font-extrabold gradient-text">
                  {item.number}
                </div>

                <h3 className="mt-5 font-display text-lg font-bold">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Expertise */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="glass overflow-hidden rounded-3xl p-8 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-accent">
                  Technical Expertise
                </div>

                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  Modern WordPress{" "}
                  <span className="gradient-text">Development Stack</span>
                </h2>

                <p className="mt-5 text-muted-foreground">
                  I use a combination of WordPress tools and web technologies
                  to build flexible websites while keeping the implementation
                  maintainable and performance-focused.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  "WordPress",
                  "Elementor",
                  "WooCommerce",
                  "PHP",
                  "MySQL",
                  "JavaScript",
                  "jQuery",
                  "HTML",
                  "CSS",
                  "WPBakery",
                  "Semplice",
                  "ACF",
                ].map((technology) => (
                  <div
                    key={technology}
                    className="glass rounded-xl px-4 py-3 text-center text-sm font-medium"
                  >
                    {technology}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="mx-auto max-w-4xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">
              Frequently Asked Questions
            </div>

            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              WordPress Development{" "}
              <span className="gradient-text">FAQs</span>
            </h2>
          </div>

          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="glass overflow-hidden rounded-2xl"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-6 p-5 text-left"
                  >
                    <span className="font-semibold">
                      {faq.question}
                    </span>

                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg gradient-bg text-primary-foreground">
                      {isOpen ? (
                        <X className="h-4 w-4" />
                      ) : (
                        <ArrowRight className="h-4 w-4 rotate-90" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/5 px-5 pb-5 pt-4">
                      <p className="text-sm leading-6 text-muted-foreground">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
            <div className="absolute inset-0 gradient-bg opacity-10" />
            <div className="absolute -inset-20 gradient-bg opacity-10 blur-3xl" />

            <div className="relative">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl gradient-bg text-primary-foreground">
                <ShieldCheck className="h-7 w-7" />
              </div>

              <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl">
                Ready to Build Your{" "}
                <span className="gradient-text">
                  WordPress Website?
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
                Whether you need a new business website, a custom WordPress
                solution, or improvements to an existing website, let's
                discuss your project and requirements.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="/#contact"
                  className="inline-flex items-center gap-2 rounded-xl gradient-bg px-6 py-3 font-semibold text-primary-foreground glow transition hover:scale-105"
                >
                  Contact Me
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="https://wa.me/923170772520"
                  target="_blank"
                  rel="noreferrer"
                  className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition hover:bg-white/10"
                >
                  WhatsApp Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="/#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-bg font-bold text-primary-foreground">
                T
              </span>

              <span className="font-display text-lg font-bold">
                Touheed<span className="gradient-text">.dev</span>
              </span>
            </a>

            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              Professional WordPress website development focused on
              performance, responsive design, SEO-friendly structure, and
              reliable functionality.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-muted-foreground">
            <a
              href="/#about"
              className="transition hover:text-foreground"
            >
              About
            </a>

            <a
              href="/#services"
              className="transition hover:text-foreground"
            >
              Services
            </a>

            <a
              href="/#projects"
              className="transition hover:text-foreground"
            >
              Projects
            </a>

            <a
              href="/#contact"
              className="transition hover:text-foreground"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-7xl border-t border-white/5 px-4 pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Touheed.dev. All rights reserved.
        </div>
      </footer>
    </div>
  );
}