/*
FOLDER STRUCTURE

src/
 ├── components/
 │    ├── common/
 │    │    ├── LogoMark.jsx
 │    │    ├── MagneticButton.jsx
 │    │    ├── CursorAura.jsx
 │    │    ├── AnimatedBackground.jsx
 │    │    ├── SectionTitle.jsx
 │    │    └── TiltCard.jsx
 │    │
 │    ├── sections/
 │    │    ├── HeroSection.jsx
 │    │    ├── ServicesSection.jsx
 │    │    ├── WorkSection.jsx
 │    │    ├── AboutSection.jsx
 │    │    ├── IndustriesSection.jsx
 │    │    ├── ProcessSection.jsx
 │    │    ├── TechStackSection.jsx
 │    │    ├── TestimonialsSection.jsx
 │    │    ├── FAQSection.jsx
 │    │    └── ContactSection.jsx
 │    │
 │    ├── layout/
 │    │    ├── Navbar.jsx
 │    │    └── Footer.jsx
 │
 ├── data/
 │    ├── companyData.js
 │    ├── servicesData.js
 │    ├── worksData.js
 │    ├── faqData.js
 │    ├── testimonialData.js
 │    └── stackData.js
 │
 ├── App.jsx
 ├── main.jsx
 └── index.css

IMPORTANT:
Move each section from this file into separate JSX files.
Then import them inside App.jsx.

Example:
import Navbar from './components/layout/Navbar';
import HeroSection from './components/sections/HeroSection';

This current file contains all code in one place for easier copy-paste.
You can now split it component by component.
*/

import React, { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";

const LOGO_SRC = "/logocodentrixx.png";

const company = {
  name: "Codentrixx",
  headline: "We Design Futuristic Digital Experiences",
  subline:
    "A creative technology portfolio for AI products, web platforms, cloud systems, analytics dashboards and automation solutions.",
  email: "info@codentrixx.in",
  phone: "+91 6260677238",
  location:
    "C-16, 2nd Floor Above Central Bank near Reliance Trends Indrapuri, Bhopal, MP India",
};

const nav = ["Studio", "Services", "Work", "About", "Process", "Contact"];

const services = [
  { no: "01", title: "AI & Machine Learning", text: "Prediction models, AI chatbots, automation workflows and intelligent business tools.", color: "from-fuchsia-500 to-pink-500", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80" },
  { no: "02", title: "Web Experiences", text: "Modern portfolios, SaaS websites, admin dashboards and custom full-stack platforms.", color: "from-cyan-400 to-blue-600", image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80" },
  { no: "03", title: "Cloud & DevOps", text: "Scalable deployment, CI/CD pipelines, Docker, AWS setup and monitoring systems.", color: "from-emerald-400 to-teal-600", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80" },
  { no: "04", title: "Data Analytics", text: "Real-time dashboards, charts, reports and high-volume data visualization systems.", color: "from-orange-400 to-red-500", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" },
  { no: "05", title: "Cybersecurity", text: "Secure APIs, authentication, authorization, RBAC and production-grade protection.", color: "from-violet-500 to-indigo-600", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80" },
  { no: "06", title: "IoT Integration", text: "Connected device dashboards, sensor monitoring, automation and realtime alerts.", color: "from-lime-400 to-green-600", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80" },
];

const works = [
  {
    title: "AI Hiring Intelligence",
    type: "AI Platform",
    stat: "92% faster screening",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80",
    points: ["AI resume screening", "Role-based dashboards", "Smart application tracking"],
  },
  {
    title: "Enterprise Analytics Hub",
    type: "Dashboard",
    stat: "50M+ records",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
    points: ["Big data visualization", "Advanced pagination", "Real-time business reports"],
  },
  {
    title: "Cloud Commerce Engine",
    type: "E-Commerce",
    stat: "99.9% uptime",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80",
    points: ["Secure checkout flow", "Order management", "Cloud-ready deployment"],
  },
  {
    title: "Secure Admin OS",
    type: "Cybersecurity",
    stat: "Role-based access",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80",
    points: ["JWT authentication", "RBAC security", "Admin monitoring system"],
  },
];

const stats = [
  ["500+", "Projects Delivered"],
  ["80+", "Happy Clients"],
  ["20+", "Tech Experts"],
  ["98%", "Success Rate"],
];

const stack = ["React", "Tailwind", "Java", "Spring Boot", "Node", "Python", "AWS", "Docker", "MySQL", "MongoDB", "TypeScript", "GitHub"];

const process = [
  ["Discover", "Research your business, users, competitors and digital goals."],
  ["Design", "Create premium UI direction, user flow and visual system."],
  ["Build", "Develop fast frontend, secure backend and scalable database."],
  ["Launch", "Deploy, optimize, monitor and improve after release."],
];

const industries = ["Healthcare", "Education", "Real Estate", "E-Commerce", "Finance", "Startups", "SaaS", "Automation"];

const values = [
  ["Innovation First", "We use modern technology and creative thinking to solve real business problems."],
  ["Performance Driven", "Every website and software is optimized for speed, SEO and smooth user experience."],
  ["Secure by Design", "Authentication, authorization and data protection are planned from day one."],
  ["Long-Term Support", "We provide maintenance, upgrades and technical guidance after launch."],
];

const whyChoose = [
  ["01", "Premium UI Design", "Modern, clean and conversion-focused interfaces that improve brand trust."],
  ["02", "Scalable Development", "Frontend, backend, database and deployment with proper architecture."],
  ["03", "Growth Focused", "Solutions designed to improve reach, leads, automation and business performance."],
];

const solutions = [
  ["Startup Launch Kit", "Landing page, product website, MVP dashboard and basic automation."],
  ["Enterprise Platform", "Secure admin panels, analytics dashboards, workflows and integrations."],
  ["AI Automation Suite", "Chatbots, recommendation engines, prediction tools and smart business flows."],
  ["Cloud Modernization", "Docker, AWS, CI/CD setup, monitoring and scalable deployment support."],
];

const achievements = [
  ["7+", "Business Domains"],
  ["24/7", "Support Mindset"],
  ["100%", "Responsive Layout"],
  ["Fast", "SEO Friendly Build"],
];


const testimonials = [
  ["Rahul Sharma", "Startup Founder", "Codentrixx converted our rough idea into a premium digital product with clean design and smooth performance."],
  ["Priya Mehta", "Business Owner", "The dashboard helped our team understand business data quickly. The UI quality and delivery process were excellent."],
  ["Amit Verma", "Operations Head", "Professional team, strong technical knowledge and a very modern way of presenting solutions."],
];

const faqs = [
  ["Do you build custom websites?", "Yes. We build landing pages, company websites, dashboards, portals and complete full-stack web applications."],
  ["Can you add backend and database?", "Yes. We can add secure APIs, authentication, admin panel, database, cloud deployment and integrations."],
  ["Do you provide support after delivery?", "Yes. We provide bug fixes, updates, hosting help, performance improvements and feature upgrades."],
  ["Which tech stack do you use?", "React, Tailwind CSS, Java Spring Boot, Node.js, Python, MySQL, MongoDB, Docker and AWS."],
];

const smoothEase = [0.22, 1, 0.36, 1];
const softSpring = { type: "spring", stiffness: 140, damping: 24, mass: 0.8 };
const hoverSpring = { type: "spring", stiffness: 180, damping: 20, mass: 0.7 };

const tests = [
  () => company.name.length > 0,
  () => services.length >= 6,
  () => works.length >= 4,
  () => stack.length >= 8,
  () => process.length === 4,
  () => testimonials.length >= 3,
  () => faqs.length >= 4,
];

export function runDataTests() {
  const failed = tests.map((test, index) => ({ index, ok: test() })).filter((item) => !item.ok);
  if (failed.length) console.warn("Portfolio data test failed:", failed);
  return failed.length === 0;
}

function LogoMark({ compact = false }) {
  const [logoError, setLogoError] = useState(false);
  return (
    <div className="w-[150px] rounded-[28px] border border-cyan-300/20 bg-white/5 px-0 py-1 backdrop-blur-2xl shadow-[0_0_45px_rgba(34,211,238,.12)]">
  <img
    src={LOGO_SRC}
    alt="Codentrixx Logo"
    className="w-full h-16 object-contain scale-125"
  />
</div>
  );
}

function MagneticButton({ children, href = "#contact", variant = "primary" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 18, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 120, damping: 18, mass: 0.6 });

  return (
    <motion.a
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * 0.1);
        y.set((e.clientY - rect.top - rect.height / 2) * 0.1);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.95 }}
      className={`group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-black uppercase tracking-[0.18em] transition ${
        variant === "primary"
          ? "bg-white text-black shadow-[0_0_60px_rgba(34,211,238,.45)] hover:bg-cyan-200"
          : "border border-white/15 bg-white/5 text-white backdrop-blur-xl hover:border-cyan-300/70 hover:bg-white/10"
      }`}
    >
      {children}
      <span className="transition group-hover:translate-x-1">→</span>
    </motion.a>
  );
}

function CursorAura() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    const enter = (e) => e.target.closest("a, button, input, textarea") && setHovering(true);
    const leave = (e) => e.target.closest("a, button, input, textarea") && setHovering(false);
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", enter);
    document.addEventListener("mouseout", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", enter);
      document.removeEventListener("mouseout", leave);
    };
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[999] hidden rounded-full border border-cyan-300/70 mix-blend-difference md:block"
        animate={{ x: pos.x - (hovering ? 28 : 14), y: pos.y - (hovering ? 28 : 14), width: hovering ? 56 : 28, height: hovering ? 56 : 28 }}
        transition={{ type: "spring", stiffness: 260, damping: 32, mass: 0.7 }}
      />
      <motion.div
        className="pointer-events-none fixed z-[998] hidden h-2 w-2 rounded-full bg-cyan-300 md:block"
        animate={{ x: pos.x - 4, y: pos.y - 4 }}
        transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.5 }}
      />
    </>
  );
}

function AnimatedBackground() {
  const shouldReduceMotion = useReducedMotion();
  const orbs = useMemo(() => Array.from({ length: 12 }, (_, i) => i), []);
  const grid = useMemo(() => Array.from({ length: 50 }, (_, i) => i), []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030014]">
      <motion.div
        className="absolute inset-0 opacity-40"
        animate={shouldReduceMotion ? {} : { backgroundPosition: ["0% 0%", "100% 80%", "0% 0%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(0,255,255,.24), transparent 32%), radial-gradient(circle at 80% 10%, rgba(255,0,200,.18), transparent 28%), radial-gradient(circle at 50% 85%, rgba(70,90,255,.22), transparent 34%)",
          backgroundSize: "130% 130%",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:70px_70px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />
      <motion.div className="absolute left-1/2 top-1/2 h-[780px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/10" animate={shouldReduceMotion ? {} : { rotate: 360, scale: [1, 1.04, 1] }} transition={{ rotate: { duration: 70, repeat: Infinity, ease: "linear" }, scale: { duration: 12, repeat: Infinity, ease: "easeInOut" } }} />
      <motion.div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fuchsia-300/10" animate={shouldReduceMotion ? {} : { rotate: -360, scale: [1.05, 0.98, 1.05] }} transition={{ rotate: { duration: 52, repeat: Infinity, ease: "linear" }, scale: { duration: 11, repeat: Infinity, ease: "easeInOut" } }} />
      {orbs.map((i) => (
        <motion.span key={i} className="absolute h-2 w-2 rounded-full bg-cyan-300/70 shadow-[0_0_24px_rgba(34,211,238,.8)]" style={{ left: `${(i * 19) % 100}%`, top: `${(i * 37) % 100}%` }} animate={shouldReduceMotion ? {} : { y: [0, -42, 0], x: [0, i % 2 ? 26 : -26, 0], opacity: [0.12, 0.7, 0.12] }} transition={{ duration: 12 + (i % 6), repeat: Infinity, delay: i * 0.22, ease: "easeInOut" }} />
      ))}
      <div className="absolute bottom-0 left-0 right-0 grid grid-cols-10 gap-px opacity-10">
        {grid.map((i) => (
          <motion.div key={i} className="h-20 bg-white" animate={shouldReduceMotion ? {} : { opacity: [0.03, 0.13, 0.03] }} transition={{ duration: 5 + (i % 5), repeat: Infinity, delay: i * 0.06, ease: "easeInOut" }} />
        ))}
      </div>
    </div>
  );
}


function SectionTitle({ eyebrow, title, text }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-120px" }} transition={{ duration: 0.95, ease: smoothEase }} className="mx-auto max-w-4xl text-center">
      <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-2 text-xs font-black uppercase tracking-[0.25em] text-cyan-200 backdrop-blur-xl">{eyebrow}</span>
      <h2 className="mt-5 text-4xl font-black leading-tight text-white md:text-6xl">{title}</h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">{text}</p>
    </motion.div>
  );
}

function TiltCard({ children, className = "" }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-120, 120], [4, -4]);
  const rotateY = useTransform(x, [-120, 120], [-4, 4]);

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left - r.width / 2);
        y.set(e.clientY - r.top - r.height / 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileHover={{ scale: 1.018 }}
      transition={hoverSpring}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [menu, setMenu] = useState(false);
  const [activeFaq, setActiveFaq] = useState(0);
  useMemo(() => runDataTests(), []);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    document.body.style.overscrollBehavior = "none";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
      document.body.style.overscrollBehavior = "auto";
    };
  }, []);

  return (
    <div className="relative min-h-screen cursor-none overflow-hidden bg-[#030014] text-white selection:bg-cyan-300 selection:text-black">
      <CursorAura />
      <AnimatedBackground />

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-2xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#studio" className="group"><LogoMark /></a>
          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-xl md:flex">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="rounded-full px-5 py-2 text-sm font-bold text-slate-300 transition hover:bg-white/10 hover:text-white">{item}</a>
            ))}
          </div>
          <button onClick={() => setMenu(!menu)} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-black md:hidden">{menu ? "Close" : "Menu"}</button>
          <a href="#contact" className="hidden rounded-full bg-white px-5 py-3 text-sm font-black text-black transition hover:bg-cyan-200 md:block">Start Project</a>
        </nav>
        {menu && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: smoothEase }} className="border-t border-white/10 bg-black/70 px-5 py-4 backdrop-blur-2xl md:hidden">
            {nav.map((item) => (
              <a key={item} onClick={() => setMenu(false)} href={`#${item.toLowerCase()}`} className="block rounded-2xl px-4 py-4 font-bold text-slate-200 hover:bg-white/10">{item}</a>
            ))}
          </motion.div>
        )}
      </header>

      <main className="relative z-10">
        <section id="studio" className="relative flex min-h-screen items-center px-5 pb-20 pt-32">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.95, ease: smoothEase }} className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-5 py-2 text-sm font-bold text-cyan-100 backdrop-blur-xl">
                <span className="relative flex h-3 w-3"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" /><span className="relative inline-flex h-3 w-3 rounded-full bg-cyan-300" /></span>
                Available for digital transformation
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.05, delay: 0.1, ease: smoothEase }} className="max-w-5xl text-5xl font-black leading-[0.95] tracking-[-0.06em] md:text-8xl lg:text-9xl">
                {company.headline.split("Futuristic")[0]}
                <span className="block bg-gradient-to-r from-cyan-200 via-fuchsia-300 to-orange-200 bg-clip-text text-transparent">Futuristic</span>
                <span className="block">Digital Experiences</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.95, delay: 0.25, ease: smoothEase }} className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">{company.subline}</motion.p>
              <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.95, delay: 0.38, ease: smoothEase }} className="mt-10 flex flex-col gap-4 sm:flex-row">
                <MagneticButton href="#work">View Portfolio</MagneticButton>
                <MagneticButton href="#services" variant="ghost">Explore Studio</MagneticButton>
              </motion.div>
            </div>

            <TiltCard className="relative mx-auto w-full max-w-lg rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-4 shadow-[0_30px_120px_rgba(0,0,0,.55)] backdrop-blur-2xl">
              <div className="absolute -inset-1 rounded-[2.7rem] bg-gradient-to-r from-cyan-400/30 via-fuchsia-500/20 to-orange-400/30 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/40">
                <div className="relative h-56 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80" alt="Digital team working" className="h-full w-full object-cover opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute bottom-5 left-5"><LogoMark compact /></div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4">
                    {stats.map(([num, label], i) => (
                      <motion.div key={label} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.1, duration: 0.8, ease: smoothEase }} className="rounded-3xl border border-white/10 bg-white/[0.06] p-5">
                        <p className="text-3xl font-black text-white">{num}</p><p className="mt-1 text-sm text-slate-400">{label}</p>
                      </motion.div>
                    ))}
                  </div>
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="mt-5 rounded-3xl bg-gradient-to-br from-cyan-400/20 via-fuchsia-500/20 to-orange-400/20 p-6">
                    <p className="text-sm font-black uppercase tracking-[0.22em] text-cyan-200">Digital Engine</p><h3 className="mt-3 text-3xl font-black">Strategy + Design + Code</h3>
                    <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400" animate={{ width: ["20%", "96%", "55%", "88%"] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} /></div>
                  </motion.div>
                </div>
              </div>
            </TiltCard>
          </div>
        </section> 

        <section id="services" className="px-5 py-28">
          <SectionTitle eyebrow="Capabilities" title="Not a Template. A Digital Experience System." text="Every section is designed like a futuristic portfolio: animated cards, moving background, cursor aura, glassmorphism and premium gradients." />
          <div className="mx-auto mt-16 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((item, i) => (
              <TiltCard key={item.title} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] backdrop-blur-2xl">
                <div className="relative h-48 overflow-hidden"><img src={item.image} alt={item.title} className="h-full w-full object-cover opacity-75 transition duration-1000 ease-out group-hover:scale-105" /><div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-30`} /></div>
                <div className="relative p-7">
                  <div className="flex items-center justify-between"><span className={`rounded-2xl bg-gradient-to-r ${item.color} px-4 py-2 text-sm font-black text-white shadow-lg`}>{item.no}</span><motion.span animate={{ rotate: [0, 360] }} transition={{ duration: 22 + i, repeat: Infinity, ease: "linear" }} className="text-3xl">✦</motion.span></div>
                  <h3 className="mt-8 text-2xl font-black text-white">{item.title}</h3><p className="mt-4 leading-7 text-slate-300">{item.text}</p>
                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5"><span className="text-xs font-black uppercase tracking-[0.22em] text-slate-400">Explore</span><span className="grid h-11 w-11 place-items-center rounded-full bg-white text-black transition group-hover:rotate-[-35deg]">→</span></div>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        <section id="work" className="px-5 py-28">
          <SectionTitle eyebrow="Selected Work" title="Portfolio Built Like a Product Showcase" text="Real looking case-study blocks with images, metrics and premium presentation." />
          <div className="mx-auto mt-16 max-w-7xl space-y-7">
            {works.map((work, i) => (
              <motion.div key={work.title} initial={{ opacity: 0, x: i % 2 ? 80 : -80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.95, ease: smoothEase }} className={`group grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] backdrop-blur-2xl md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative min-h-80 overflow-hidden"><img src={work.image} alt={work.title} className="h-full min-h-80 w-full object-cover opacity-80 transition duration-700 group-hover:scale-110" /><div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-fuchsia-500/20 to-black/70" /><motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }} className="absolute bottom-7 left-7 right-7 rounded-3xl border border-white/10 bg-black/60 p-5 backdrop-blur-xl"><p className="text-xs font-black uppercase tracking-[0.25em] text-cyan-200">Project Highlights</p><div className="mt-4 grid gap-3">{work.points.map((point) => (<div key={point} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-bold text-white"><span className="grid h-7 w-7 place-items-center rounded-full bg-cyan-300 text-black">✓</span>{point}</div>))}</div></motion.div></div>
                <div className="flex flex-col justify-center p-8 md:p-12"><p className="text-sm font-black uppercase tracking-[0.25em] text-cyan-200">{work.type}</p><h3 className="mt-4 text-3xl font-black md:text-5xl">{work.title}</h3><p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">Premium interface, scalable architecture, clean code and conversion-focused user journey.</p><div className="mt-8 inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-5 py-3 font-black text-white">{work.stat}</div></div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="about" className="px-5 py-28">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1.2fr]">
            <motion.div initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[2.5rem] border border-white/10 bg-white/[0.055] p-8 backdrop-blur-2xl md:p-12">
              <span className="text-sm font-black uppercase tracking-[0.25em] text-cyan-200">About Codentrixx</span>
              <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">A creative tech studio for modern brands.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">Codentrixx works at the intersection of design, engineering and business growth. We create digital systems that look premium, perform fast and scale with your goals.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">{values.map(([title, text]) => (<div key={title} className="rounded-3xl border border-white/10 bg-black/30 p-5"><h3 className="font-black text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{text}</p></div>))}</div>
            </motion.div>
            <div className="grid gap-5 sm:grid-cols-2">
              <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80" alt="Team collaboration" className="h-80 w-full rounded-[2rem] object-cover opacity-85" />
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80" alt="Business meeting" className="h-80 w-full rounded-[2rem] object-cover opacity-85 sm:mt-16" />
              <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/20 to-fuchsia-500/20 p-7 backdrop-blur-xl sm:col-span-2"><h3 className="text-2xl font-black">What makes us different?</h3><p className="mt-3 leading-7 text-slate-300">We do not only build pages. We build brand presence, user journeys, business dashboards and scalable product foundations.</p></div>
            </div>
          </div>
        </section>

        <section className="px-5 py-28">
          <SectionTitle eyebrow="Industries" title="We Build for Multiple Business Domains" text="Flexible solutions for startups, enterprises, institutions and growing digital brands." />
          <div className="mx-auto mt-14 grid max-w-7xl grid-cols-2 gap-4 md:grid-cols-4">
            {industries.map((item, i) => (<motion.div key={item} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.7, ease: smoothEase }} className="rounded-3xl border border-white/10 bg-white/[0.055] p-6 text-center font-black backdrop-blur-2xl hover:bg-white/10">{item}</motion.div>))}
          </div>
        </section>

        <section id="process" className="px-5 py-28">
          <SectionTitle eyebrow="Process" title="From Raw Idea to Launch-Ready System" text="A smooth animated process flow that shows how projects move from planning to production." />
          <div className="mx-auto mt-16 grid max-w-7xl gap-6 md:grid-cols-4">
            {process.map(([title, text], i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.75, ease: smoothEase }} className="relative rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 backdrop-blur-2xl">
                <div className="absolute -top-5 left-7 grid h-12 w-12 place-items-center rounded-2xl bg-white text-xl font-black text-black">{i + 1}</div><h3 className="mt-10 text-2xl font-black">{title}</h3><p className="mt-4 leading-7 text-slate-300">{text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="px-5 py-28">
          <SectionTitle eyebrow="Tech Stack" title="Modern Tools. Fast Execution." text="Technologies are displayed as moving tags to make the page feel dynamic and modern." />
          <div className="mx-auto mt-14 max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] py-8 backdrop-blur-2xl"><motion.div className="flex gap-4 whitespace-nowrap" animate={{ x: [0, -900] }} transition={{ duration: 36, repeat: Infinity, ease: "linear" }}>{[...stack, ...stack, ...stack].map((t, i) => (<span key={`${t}-${i}`} className="rounded-full border border-white/10 bg-black/40 px-7 py-4 text-lg font-black text-white shadow-xl">{t}</span>))}</motion.div></div>
        </section>

        <section className="px-5 py-28">
          <SectionTitle eyebrow="Why Choose Us" title="More Than Development, We Build Digital Trust" text="Codentrixx focuses on premium design, scalable engineering and growth-ready digital presence." />
          <div className="mx-auto mt-16 grid max-w-7xl gap-6 md:grid-cols-3">
            {whyChoose.map(([no, title, text]) => (
              <motion.div key={title} whileHover={{ y: -8 }} className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-8 backdrop-blur-2xl">
                <span className="text-5xl font-black text-cyan-200">{no}</span>
                <h3 className="mt-6 text-2xl font-black">{title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="px-5 py-28">
          <SectionTitle eyebrow="Solutions" title="Complete Digital Solutions for Growing Brands" text="From idea validation to launch, we create practical technology systems for modern businesses." />
          <div className="mx-auto mt-16 grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
            {solutions.map(([title, text], i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.75, ease: smoothEase }} className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 backdrop-blur-2xl">
                <div className="mb-7 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-fuchsia-300 text-xl font-black text-black">{i + 1}</div>
                <h3 className="text-2xl font-black">{title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="px-5 py-20">
          <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.055] backdrop-blur-2xl lg:grid-cols-[1fr_1.2fr]">
            <div className="bg-gradient-to-br from-cyan-300 via-fuchsia-300 to-orange-300 p-10 text-black md:p-14">
              <p className="text-sm font-black uppercase tracking-[0.25em]">Company Impact</p>
              <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">Built for speed, trust and scale.</h2>
              <p className="mt-5 text-lg font-semibold leading-8">A bigger website needs stronger brand proof. This section adds metrics, credibility and a clean corporate feel.</p>
            </div>
            <div className="grid gap-4 p-8 sm:grid-cols-2 md:p-10">
              {achievements.map(([num, label]) => (
                <div key={label} className="rounded-3xl border border-white/10 bg-black/30 p-7">
                  <p className="text-4xl font-black text-white">{num}</p>
                  <p className="mt-2 text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-white/10 bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-orange-300 p-10 text-center text-black md:p-16">
            <h2 className="text-4xl font-black md:text-6xl">Let’s Build Your Digital Presence</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg font-semibold">From company websites to AI platforms, Codentrixx delivers modern, secure and scalable digital solutions.</p>
            <a href="#contact" className="mt-8 inline-flex rounded-full bg-black px-8 py-4 font-black text-white">Start Your Project →</a>
          </div>
        </section>

        <section className="px-5 py-28">
          <SectionTitle eyebrow="Clients" title="What Our Clients Say" text="Feedback from businesses that trust our design and development process." />
          <div className="mx-auto mt-14 grid max-w-7xl gap-5 md:grid-cols-3">{testimonials.map(([name, role, text]) => (<motion.div key={name} whileHover={{ y: -6 }} className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 backdrop-blur-2xl"><div className="mb-5 text-yellow-300">★★★★★</div><p className="leading-7 text-slate-300">“{text}”</p><div className="mt-7 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-full bg-white text-black font-black">{name[0]}</div><div><h4 className="font-black">{name}</h4><p className="text-sm text-slate-400">{role}</p></div></div></motion.div>))}</div>
        </section>

        <section className="px-5 py-28">
          <SectionTitle eyebrow="FAQ" title="Questions Before Starting?" text="Here are simple answers for common project discussions." />
          <div className="mx-auto mt-14 max-w-4xl space-y-4">{faqs.map(([q, a], i) => (<div key={q} className="rounded-3xl border border-white/10 bg-white/[0.055] backdrop-blur-2xl"><button onClick={() => setActiveFaq(activeFaq === i ? -1 : i)} className="flex w-full items-center justify-between p-6 text-left font-black"><span>{q}</span><span>{activeFaq === i ? "−" : "+"}</span></button>{activeFaq === i && <p className="border-t border-white/10 px-6 pb-6 pt-4 leading-7 text-slate-300">{a}</p>}</div>))}</div>
        </section>

        <section id="contact" className="px-5 py-28">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.9fr_1.1fr]">
            <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.055] p-8 backdrop-blur-2xl md:p-12"><LogoMark /><span className="mt-8 block text-sm font-black uppercase tracking-[0.25em] text-cyan-200">Contact</span><h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">Ready to build something different?</h2><p className="mt-6 text-lg leading-8 text-slate-300">Tell us your idea and we will create a powerful digital experience for your brand.</p><div className="mt-8 space-y-4 text-slate-300"><p>✉ {company.email}</p><p>☎ {company.phone}</p><p>⌖ {company.location}</p></div></div>
            <form className="rounded-[2.5rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-2xl md:p-8"><div className="grid gap-5 md:grid-cols-2"><input className="rounded-3xl border border-white/10 bg-black/35 px-6 py-5 font-bold text-white outline-none placeholder:text-slate-500 focus:border-cyan-300" placeholder="Your name" /><input className="rounded-3xl border border-white/10 bg-black/35 px-6 py-5 font-bold text-white outline-none placeholder:text-slate-500 focus:border-cyan-300" placeholder="Email address" /><input className="rounded-3xl border border-white/10 bg-black/35 px-6 py-5 font-bold text-white outline-none placeholder:text-slate-500 focus:border-cyan-300 md:col-span-2" placeholder="Project type" /><textarea className="min-h-44 rounded-3xl border border-white/10 bg-black/35 px-6 py-5 font-bold text-white outline-none placeholder:text-slate-500 focus:border-cyan-300 md:col-span-2" placeholder="Tell us about your project" /></div><button type="button" className="mt-6 w-full rounded-3xl bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-orange-300 px-8 py-5 text-lg font-black text-black transition hover:scale-[1.02]">Send Project Request →</button></form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-[#030014] px-5 py-16 text-white">
  {/* Background Effects */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,.14),transparent_30%),radial-gradient(circle_at_80%_40%,rgba(217,70,239,.12),transparent_28%)]" />

  <div className="relative mx-auto max-w-7xl">
    
    {/* TOP CTA */}
    <div className="mb-16 overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl md:p-12">
      <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
        
        <div>
          <span className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">
            Newsletter
          </span>

          <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
            Stay <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-orange-300 bg-clip-text text-transparent">Updated</span>
          </h2>

          <p className="mt-4 max-w-xl text-slate-300">
            Subscribe to get the latest updates, AI insights, cloud innovations and software engineering trends from our team.
          </p>
        </div>

        <div className="flex w-full max-w-xl flex-col gap-4 sm:flex-row">
          <input
            type="email"
            placeholder="Enter your email"
            className="h-14 flex-1 rounded-2xl border border-white/10 bg-white/5 px-5 text-white outline-none backdrop-blur-xl placeholder:text-slate-500 focus:border-cyan-300"
          />

          <button className="h-14 rounded-2xl bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-orange-300 px-8 text-sm font-black uppercase tracking-[0.16em] text-black transition hover:scale-105">
            Subscribe
          </button>
        </div>
      </div>
    </div>

    {/* MAIN FOOTER */}
    <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
      
      {/* COMPANY INFO */}
      <div>
        <LogoMark />

        <p className="mt-6 max-w-md text-lg leading-8 text-slate-300">
          Powering your digital presence with AI, cloud, analytics and modern
          software solutions. We build fast, secure and scalable digital products.
        </p>

        <div className="mt-8 space-y-5">
          <a
            href="mailto:info@codentrixx.in"
            className="flex items-center gap-3 text-slate-300 transition hover:text-cyan-200"
          >
            ✉ info@codentrixx.in
          </a>

          <a
            href="tel:+916260677238"
            className="flex items-center gap-3 text-slate-300 transition hover:text-cyan-200"
          >
            ☎ +91 6260677238
          </a>

          <p className="flex items-start gap-3 text-slate-300">
            ⌖ C-16, 2nd Floor Above Central Bank near Reliance Trends
            Indrapuri, Bhopal, MP India
          </p>
        </div>
      </div>

      {/* COMPANY */}
      <div>
        <h3 className="text-lg font-black text-white">
          Company
        </h3>

        <div className="mt-6 space-y-4 text-slate-400">
          <a href="/about" className="block transition hover:text-cyan-200">
            About Us
          </a>

          <a href="/portfolio" className="block transition hover:text-cyan-200">
            Portfolio
          </a>

          <a href="/careers" className="block transition hover:text-cyan-200">
            Careers
          </a>

          <a href="/contact" className="block transition hover:text-cyan-200">
            Contact
          </a>
        </div>
      </div>

      {/* SERVICES */}
      <div>
        <h3 className="text-lg font-black text-white">
          Services
        </h3>

        <div className="mt-6 space-y-4 text-slate-400">
          <a href="/services#ai" className="block transition hover:text-cyan-200">
            AI & Machine Learning
          </a>

          <a href="/services#web" className="block transition hover:text-cyan-200">
            Web Development
          </a>

          <a href="/services#cloud" className="block transition hover:text-cyan-200">
            Cloud & DevOps
          </a>

          <a href="/services#analytics" className="block transition hover:text-cyan-200">
            Data Analytics
          </a>
        </div>
      </div>

      {/* RESOURCES */}
      <div>
        <h3 className="text-lg font-black text-white">
          Resources
        </h3>

        <div className="mt-6 space-y-4 text-slate-400">
          <a href="/blog" className="block transition hover:text-cyan-200">
            Blog
          </a>

          <a href="/case-study" className="block transition hover:text-cyan-200">
            Case Studies
          </a>

          <a href="/docs" className="block transition hover:text-cyan-200">
            Documentation
          </a>

          <a href="/support" className="block transition hover:text-cyan-200">
            Support
          </a>
        </div>
      </div>

      {/* CONNECT */}
      <div>
        <h3 className="text-lg font-black text-white">
          Connect
        </h3>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://www.linkedin.com/company/codentrixx/"
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-sm font-black uppercase text-slate-300 backdrop-blur-xl transition hover:bg-white hover:text-black"
          >
            in
          </a>

          <a
            href="https://www.instagram.com/codentrixx.in"
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-sm font-black uppercase text-slate-300 backdrop-blur-xl transition hover:bg-white hover:text-black"
          >
            ig
          </a>

          <a
            href="https://github.com/harshpatle10"
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-sm font-black uppercase text-slate-300 backdrop-blur-xl transition hover:bg-white hover:text-black"
          >
            gh
          </a>

          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-sm font-black uppercase text-slate-300 backdrop-blur-xl transition hover:bg-white hover:text-black"
          >
            x
          </a>
        </div>

        <a
          href="/contact"
          className="mt-8 inline-flex rounded-full bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-orange-300 px-6 py-4 text-sm font-black uppercase tracking-[0.16em] text-black transition hover:scale-105"
        >
          Start Project →
        </a>
      </div>
    </div>

    {/* BOTTOM */}
    <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
      <p className="text-slate-400">
        © 2026{" "}
        <span className="font-black text-white">
          CODENTRIXX INNOVATION SOLUTIONS Pvt Ltd.
        </span>{" "}
        All rights reserved.
      </p>

      <div className="flex gap-6 text-sm font-bold text-slate-400">
        <a href="/privacy" className="transition hover:text-cyan-200">
          Privacy Policy
        </a>

        <a href="/terms" className="transition hover:text-cyan-200">
          Terms
        </a>

        <a href="/support" className="transition hover:text-cyan-200">
          Support
        </a>
      </div>
    </div>
  </div>

  {/* SCROLL TOP */}
  <a
    href="#hero"
    className="fixed bottom-8 right-8 z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400 text-2xl text-black shadow-[0_0_40px_rgba(34,211,238,.5)] transition hover:scale-110"
  >
    ↑
  </a>
</footer>

    </div>
  );
}

export default App;
