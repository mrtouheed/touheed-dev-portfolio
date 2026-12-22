import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  Code2, ShoppingCart, Palette, Puzzle, Zap, ShieldCheck,
  Github, Linkedin, MessageCircle, Mail, Phone, MapPin,
  Download, ArrowRight, Star, Menu, X, Sparkles, CheckCircle2,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.png";


export const Route = createFileRoute("/")({
  component: Portfolio,
});

const nav = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Skills & Tech Stack", href: "#skills" },
  { label: "WordPress Services", href: "#services" },
  { label: "Featured Projects", href: "#projects" },
  { label: "Contact Me", href: "#contact" },
];

const skills = [
  { name: "WordPress", level: 98 },
  { name: "Elementor / WPBakery / Semplice", level: 95 },
  { name: "WooCommerce", level: 92 },
  { name: "PHP / MySQL", level: 88 },
  { name: "HTML / CSS / JS", level: 95 },
  { name: "jQuery", level: 90 },
  { name: "Technical & On-Page SEO", level: 88 },
  { name: "Website Speed Optimization", level: 90 },
];

const services = [
  { icon: Code2, title: "Custom WordPress Website Development", desc: "Scalable, fully responsive WordPress websites built for high conversions, fast loading times, and intuitive content management." },
  { icon: ShoppingCart, title: "WooCommerce E-Commerce Solutions", desc: "End-to-end online store builds featuring secure payment gateways, seamless checkout flows, custom product filtering, and stock management." },
  { icon: Palette, title: "Custom Theme Development & Customization", desc: "Tailored theme modification using Elementor, WPBakery, or Semplice—delivering unique visual designs aligned with your brand identity." },
  { icon: Puzzle, title: "Plugin Development & Customization", desc: "Extend core site functionality and streamline business workflows with custom PHP plugin tweaks, integrations, and API connections." },
  { icon: Zap, title: "Speed & Core Web Vitals Optimization", desc: "Performance auditing, lean code refactoring, caching configuration, and media optimization to achieve 90+ Google PageSpeed scores." },
  { icon: ShieldCheck, title: "WordPress Security Hardening & Malware Cleanup", desc: "Emergency hacked site recovery, database sanitation, backdoor removal, and ongoing firewall protection against cyber threats." },
];

const projects = [
  { img: project1, title: "Luxury Car Rental Website (WordPress + Elementor)", tag: "WordPress + Elementor", desc: "High-end rental booking engine, real-time vehicle availability calendar, and luxury UI design." },
  { img: project2, title: "E-Commerce Fashion Store (WooCommerce)", tag: "WooCommerce", desc: "Custom multi-step checkout, personalized wishlists, AJAX product filters, and payment gateway integration." },
  { img: project3, title: "Corporate Business Portal (Custom Theme)", tag: "Custom Theme", desc: "Enterprise-grade CMS architecture, custom admin dashboards, and automated lead generation workflows." },
  { img: project4, title: "Instagram Reel Downloader", tag: "PHP + Bootstrap", desc: "Responsive web application for downloading Instagram Reels in HD quality with a clean UI, fast performance, and secure processing." },
];

const experience = [
  { year: "Jun 2023 – Present", role: "WordPress Developer", org: "Techno Fortress", desc: "Develop and maintain custom WordPress websites, themes, and plugins using PHP, MySQL, and WordPress core functionality. Build responsive, mobile-friendly interfaces with HTML, CSS, Bootstrap, Tailwind CSS, and JavaScript, and develop and optimize WooCommerce stores including product layouts and checkout. Also implement on-page and technical SEO improvements, website performance and page-speed optimization, and SEO-friendly site architecture." },
  { year: "Jul 2021 – Jun 2023", role: "WordPress & WooCommerce Developer", org: "Adsolutions", desc: "Developed and customized WooCommerce stores with tailored product pages, shopping carts, and checkout pages, integrated payment gateways, and improved e-commerce functionality. Created responsive websites using HTML, CSS, Bootstrap, Tailwind CSS, and JavaScript, improved website structure and SEO-friendly page layouts, and handled maintenance, bug fixing, and performance improvements." },
  { year: "Jul 2022 – Dec 2022", role: "WordPress Developer (Part-time)", org: "Tech Solutions", desc: "Customized client WordPress websites using HTML, CSS Flexbox, and page builders such as Elementor and WPBakery to enhance visual layouts and user experience. Assisted in routine site maintenance, bug fixing, content management, and updates to ensure website functionality and uptime." },
];

const testimonials = [
  { name: "Sarah Mitchell", role: "Marketing Director, LumaCo", stars: 5, quote: "Touheed rebuilt our WooCommerce store from the ground up. Load times dropped by 65% and sales are up. Absolute pro." },
  { name: "David Chen", role: "Founder, NorthPeak", stars: 5, quote: "Cleaned a nasty malware infection overnight and hardened our site. Communication was clear and fast. Highly recommended." },
  { name: "Amelia Rossi", role: "CEO, Rossi Studio", stars: 5, quote: "The custom Elementor build exceeded expectations. Pixel-perfect, fully responsive, and easy for my team to update." },
];

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "100+", label: "Projects Completed" },
  { value: "25+", label: "Happy Clients" },
  { value: "99%", label: "Client Satisfaction" },
];

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  const text = `Name: ${name}
Email: ${email}
Subject: ${subject}
Message: ${message}`;

  window.open(
    `https://wa.me/923170772520?text=${encodeURIComponent(text)}`,
    "_blank"
  );
};

function Portfolio() {
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed left-0 top-0 z-[60] h-[3px] w-full bg-transparent">
        <div className="h-full gradient-bg transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 max-w-7xl px-4">
          <div className="glass flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl gradient-bg font-bold text-primary-foreground">T</span>
              <span className="font-display text-lg font-bold">Touheed<span className="gradient-text">.dev</span></span>
            </a>
            <nav className="hidden items-center gap-8 md:flex">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="text-sm text-muted-foreground transition hover:text-foreground">{n.label}</a>
              ))}
            </nav>
            <div className="hidden md:block">
              <a href="https://wa.me/923170772520" className="inline-flex items-center gap-2 rounded-xl gradient-bg px-4 py-2 text-sm font-semibold text-primary-foreground glow transition hover:scale-105">
                Hire Me <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <button aria-label="Menu" onClick={() => setMenuOpen((v) => !v)} className="rounded-lg p-2 md:hidden">
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          {menuOpen && (
            <div className="glass mt-2 rounded-2xl p-4 md:hidden">
              <nav className="flex flex-col gap-3">
                {nav.map((n) => (
                  <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="text-sm text-muted-foreground hover:text-foreground">{n.label}</a>
                ))}
                <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl gradient-bg px-4 py-2 text-sm font-semibold text-primary-foreground">Hire Me</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      <section id="home" className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
        <div className="pointer-events-none absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-2">
          <div className="animate-fade-in">
            <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs">
              <Sparkles className="h-3.5 w-3.5 text-accent" /> Available for Freelance Projects
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl" style={{ fontSize: "" }}>
             Building <span className="gradient-text">Fast, Secure</span> & SEO-Optimized WordPress Websites
            </h1>
            <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
              Hi, I'm Touheed Amjad — a WordPress Developer & SEO Expert based in Gujrat, Punjab, Pakistan, with 4+ years of hands-on experience building fast, secure, and SEO-friendly WordPress and WooCommerce websites. I specialize in Elementor, custom themes and plugins, and WooCommerce stores, with technical/on-page SEO and website speed optimization.            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-xl gradient-bg px-6 py-3 font-semibold text-primary-foreground glow transition hover:scale-105">
                View Projects <ArrowRight className="h-4 w-4" />
              </a>
              <a href="/Touheed-Amjad-CV.pdf" download className="glass inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold transition hover:bg-white/10">
                <Download className="h-4 w-4" /> Download CV
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-3xl gradient-bg opacity-30 blur-3xl" />
            <div className="glass relative overflow-hidden rounded-3xl p-2 animate-float">
              <img src={heroImg} alt="WordPress developer workspace" width={1280} height={1280} className="h-auto w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold gradient-text sm:text-4xl">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="section-pad">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl gradient-bg opacity-20 blur-2xl" />
              <div className="glass relative rounded-3xl p-8">
                {/* <div className="grid h-20 w-20 place-items-center rounded-2xl gradient-bg text-3xl font-black text-primary-foreground">TD</div> */}
                <h3 className="mt-6 font-display text-2xl font-bold">Services</h3>
                <p className="text-sm text-muted-foreground">Touheed Amjad — WordPress Developer & SEO Expert</p>
                <div className="mt-6 space-y-3 text-sm">
                  {["WordPress Website Development","WooCommerce Store Development","Elementor Website Design","Custom Themes & Plugins","Landing Page Design","Website Maintenance & Security","Bug Fixes & Performance Optimization","Technical SEO & On-Page SEO","Website Speed Optimization"].map((t) => (
                    <div key={t} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-accent" /> {t}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">About Me</div>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Crafting High-Performance WordPress Solutions  <span className="gradient-text">That Drive Results</span></h2>
            <p className="mt-6 text-muted-foreground">
              I am Touheed Amjad, a WordPress Developer with 4+ years of experience in WordPress and WooCommerce development, custom themes and plugins, and technical site maintenance. My workflow bridges pixel-perfect frontend design (Elementor, WPBakery, Semplice) with robust backend PHP/MySQL development.    
            </p>
            <p className="mt-4 text-muted-foreground">
              Alongside development, I work on technical and on-page SEO, Google Core Web Vitals, speed optimization, and security hardening, so the websites I build are not only fast and responsive but also ready to rank. I focus on clean code, user-focused design, and websites that support long-term business growth.     
             </p>
          </div>
        </div>
      </section>

      <section id="skills" className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Technical Skills & Expertise</div>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">A full toolkit for <span className="gradient-text">modern WordPress</span></h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
            {skills.map((s) => (
              <div key={s.name} className="glass rounded-2xl p-5 transition hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{s.name}</span>
                  <span className="text-sm text-muted-foreground">{s.level}%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/5">
                  <div className="h-full rounded-full gradient-bg" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Services Offered</div>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Professional WordPress  <span className="gradient-text">Development Services</span></h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="group glass relative overflow-hidden rounded-3xl p-7 transition hover:-translate-y-1">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full gradient-bg opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
                <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Featured Projects</div>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-3xl">Selected WordPress <span className="gradient-text">Projects & Case Studies</span></h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {projects.map((p) => (
              <article key={p.title} className="group glass overflow-hidden rounded-3xl transition hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={p.img} alt={p.title} width={1024} height={768} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80" />
                </div>
                <div className="p-6">
                  <div className="text-xs font-semibold uppercase tracking-widest text-accent">{p.tag}</div>
                  <h3 className="mt-2 font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                  <a href="#contact" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">Start a similar project <ArrowRight className="h-4 w-4" /></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Experience</div>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">A track record of <span className="gradient-text">shipping</span></h2>
          </div>
          <div className="relative mt-14 pl-8">
            <div className="absolute inset-y-0 left-3 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
            {experience.map((e) => (
              <div key={e.year} className="relative mb-10">
                <div className="absolute -left-[22px] top-2 h-4 w-4 rounded-full gradient-bg glow" />
                <div className="glass rounded-2xl p-6">
                  <div className="text-xs font-semibold uppercase tracking-widest text-accent">{e.year}</div>
                  <h3 className="mt-1 font-display text-lg font-bold">{e.role}
                    <span className="font-normal text-muted-foreground"> {e.org} </span></h3>
                  <p className="mt-2 text-sm text-muted-foreground">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Testimonials</div>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Loved by <span className="gradient-text">clients worldwide</span></h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="glass rounded-3xl p-7">
                <div className="flex gap-1 text-accent">
                  {Array.from({ length: t.stars }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="mt-4 text-sm text-muted-foreground">"{t.quote}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full gradient-bg font-bold text-primary-foreground">
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-pad">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-accent">Contact</div>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Let's build something <span className="gradient-text">great together</span></h2>
            <p className="mt-4 text-muted-foreground">Have a project in mind? Send a message and I'll get back within 24 hours.</p>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
            <div className="space-y-4 lg:col-span-2">
              {[
                { icon: Phone, label: "Phone", val: "+92 317 0772520", href: "tel:+923170772520" },
                { icon: Mail, label: "Email", val: "mehartouheed2@gmail.com", href: "mailto:mehartouheed2@gmail.com" },
                { icon: MapPin, label: "Location", val: "Gujrat, Punjab, Pakistan", href: undefined },
              ].map(({ icon: Icon, label, val, href }) => (
                <div key={label} className="glass flex items-center gap-4 rounded-2xl p-5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-bg text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
                    {href ? (
                      <a href={href} className="block truncate font-semibold hover:text-accent">{val}</a>
                    ) : (
                      <div className="truncate font-semibold">{val}</div>
                    )}
                  </div>
                </div>
              ))}
              <div className="glass rounded-2xl p-5">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Follow</div>
                <div className="mt-3 flex gap-3">
                  {[
                    { Icon: Github, href: "https://github.com/mrtouheed/", label: "GitHub" },
                    { Icon: Linkedin, href: "https://www.linkedin.com/in/touheed-wordpress-expert/", label: "LinkedIn" },
                    { Icon: MessageCircle, href: "https://wa.me/923170772520", label: "WhatsApp" },
                  ].map(({ Icon, href, label }) => (
                    <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer noopener"
                      className="glass grid h-11 w-11 place-items-center rounded-xl transition hover:text-primary-foreground hover:gradient-bg">
                      <Icon className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
              <form onSubmit={handleSubmit} className="glass rounded-3xl p-7 lg:col-span-3">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Name" name="name" placeholder="Your name" required />
                <Field label="Email" name="email" type="email" placeholder="you@example.com" required />
              </div>
              <div className="mt-4">
                <Field label="Subject" name="subject" placeholder="Project inquiry" required />
              </div>
              <div className="mt-4">
                <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Message</label>
                <textarea name="message" rows={5} placeholder="Tell me about your project..." className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-accent" required />
              </div>
              <button type="submit" className="mt-6 inline-flex items-center gap-2 rounded-xl gradient-bg px-6 py-3 font-semibold text-primary-foreground glow transition hover:scale-[1.02]">
                Send Message <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 pb-8 pt-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
            <div className="md:col-span-1">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl gradient-bg font-bold text-primary-foreground">T</span>
                <span className="font-display text-lg font-bold">Touheed<span className="gradient-text">.dev</span></span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Touheed Amjad — WordPress Developer & SEO Expert building fast, secure, and SEO-friendly WordPress and WooCommerce websites for businesses worldwide.</p>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold">Quick Links</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {nav.map((n) => <li key={n.href}><a href={n.href} className="hover:text-foreground">{n.label}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold">Services</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {services.map((s) => <li key={s.title}><a href="#services" className="hover:text-foreground">{s.title}</a></li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold">Contact</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> <a href="tel:+923170772520" className="hover:text-foreground">+92 317 0772520</a></li>
                <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> <a href="mailto:mehartouheed2@gmail.com" className="hover:text-foreground">mehartouheed2@gmail.com</a></li>
                <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Gujrat, Punjab, Pakistan</li>
              </ul>
              <div className="mt-4 flex gap-2">
                <a href="https://github.com/mrtouheed/" aria-label="GitHub" className="glass grid h-9 w-9 place-items-center rounded-lg hover:text-primary-foreground hover:gradient-bg"><Github className="h-4 w-4" /></a>
                <a href="https://www.linkedin.com/in/touheed-wordpress-expert/" aria-label="LinkedIn" className="glass grid h-9 w-9 place-items-center rounded-lg hover:text-primary-foreground hover:gradient-bg"><Linkedin className="h-4 w-4" /></a>
                <a href="https://wa.me/923170772520" aria-label="WhatsApp" className="glass grid h-9 w-9 place-items-center rounded-lg hover:text-primary-foreground hover:gradient-bg"><MessageCircle className="h-4 w-4" /></a>
              </div>
            </div>
          </div>
          <div className="mt-12 flex flex-col items-center justify-center gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>© 2026 Touheed Amjad. All rights reserved.</p>
            {/* <p>Crafted with care in Lahore.</p> */}
          </div>
        </div>
      </footer>
    </div>
  );
}

function Field({ label, name, type = "text", required = false, placeholder }: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition focus:border-accent"
      />
    </div>
  );
}
