import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  PlayCircle,
  Plus,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  services,
  clients,
  techGroups,
  faqs,
  testimonials,
} from "../data/site";
import { Counter, Spot, useReveal } from "../components/fx";
export const homeMeta = [
  { title: "CodersArth Technologies — Build. Grow. Scale" },
  {
    name: "description",
    content:
      "From startups to established brands, we turn your ideas into high-performing digital experiences that drive visibility, engagement, and measurable growth.",
  },
  {
    property: "og:title",
    content: "CodersArth Technologies — Build. Grow. Scale",
  },
  {
    property: "og:description",
    content:
      "Web Development, Digital Marketing, App Development, Custom CRM solutions, and Free Consulting.",
  },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
];
const u = (p) => p;
export function HomePage() {
  useReveal();
  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <Hero />
      <WhatWeDo />
      <Services />
      <Clients />
      <TechStack />
      <Cta />
      <Faq />
      <Testimonials />
    </div>
  );
}
function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
      <span className="size-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
      {children}
    </span>
  );
}
function Hero() {
  const avatars = ["AK", "RS", "MP", "VT", "NK"];
  return (
    <section className="relative flex min-h-screen items-center pt-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0" />
        <div className="blob left-[-10%] top-[10%] size-[520px] bg-primary" />
        <div className="blob right-[-8%] top-[30%] size-[460px] bg-accent [animation-delay:-5s]" />
        <div className="blob bottom-[-20%] left-[35%] size-[400px] bg-chart-3 [animation-delay:-9s]" />
      </div>
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="reveal">
            <Eyebrow>CodersArth Technologies</Eyebrow>
          </div>
          <h1 className="reveal mt-6 font-display text-5xl font-bold leading-[1.02] tracking-tight [transition-delay:100ms] md:text-7xl">
            Build. Grow. Scale <br />
            <span className="text-gradient">
              - With CodersArth Technologies
            </span>
          </h1>
          <p className="reveal mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground [transition-delay:200ms]">
            From startups to established brands, we turn your ideas into
            high-performing digital experiences that drive visibility,
            engagement, and measurable growth. We help businesses grow through
            Web Development, Digital Marketing, App Development, Custom CRM
            solutions, and Free Consulting.
          </p>
          <div className="reveal mt-9 flex flex-wrap gap-4 [transition-delay:300ms]">
            <a
              href={u("/free-consultancy")}
              className="group flex items-center gap-2 rounded-xl bg-brand px-7 py-4 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-1"
            >
              Get Free Consultation{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="glass flex items-center gap-2 rounded-xl px-7 py-4 font-semibold transition-colors hover:bg-secondary"
            >
              <PlayCircle className="size-5 text-accent" /> See Our Work
            </a>
          </div>
          <div className="reveal mt-10 flex items-center gap-4 [transition-delay:400ms]">
            <div className="flex -space-x-3">
              {avatars.map((a, i) => (
                <span
                  key={a}
                  className="grid size-10 place-items-center rounded-full border-2 border-background bg-brand text-xs font-bold text-primary-foreground"
                  style={{ filter: `hue-rotate(${i * 25}deg)` }}
                >
                  {a}
                </span>
              ))}
            </div>
            <div>
              <div className="flex text-chart-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                <b className="text-foreground">4.9/5</b> from 130+ verified
                reviews
              </p>
            </div>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
function HeroVisual() {
  const visualRef = useRef(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;
    const image = visual.querySelector("img");
    if (!image) return;

    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const positionEyes = () => {
      const visualRect = visual.getBoundingClientRect();
      const imageRect = image.getBoundingClientRect();

      visual.style.setProperty(
        "--left-eye-x",
        `${imageRect.left - visualRect.left + imageRect.width * 0.52}px`,
      );
      visual.style.setProperty(
        "--left-eye-y",
        `${imageRect.top - visualRect.top + imageRect.height * 0.492}px`,
      );
      visual.style.setProperty(
        "--right-eye-x",
        `${imageRect.left - visualRect.left + imageRect.width * 0.637}px`,
      );
      visual.style.setProperty(
        "--right-eye-y",
        `${imageRect.top - visualRect.top + imageRect.height * 0.492}px`,
      );
    };

    const moveEyes = (event) => {
      const rect = visual.getBoundingClientRect();
      const centerX = rect.left + rect.width * 0.58;
      const centerY = rect.top + rect.height * 0.4;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(
        4.5,
        Math.hypot(dx, dy) / Math.max(rect.width * 0.08, 1),
      );

      visual.style.setProperty(
        "--eye-x",
        `${Math.cos(angle) * distance}px`,
      );
      visual.style.setProperty(
        "--eye-y",
        `${Math.sin(angle) * distance}px`,
      );
    };

    const resetEyes = () => {
      visual.style.setProperty("--eye-x", "0px");
      visual.style.setProperty("--eye-y", "0px");
    };

    window.addEventListener("mousemove", moveEyes, { passive: true });
    document.documentElement.addEventListener("mouseleave", resetEyes);
    window.addEventListener("resize", positionEyes);
    positionEyes();
    const observer = new ResizeObserver(positionEyes);
    observer.observe(image);
    observer.observe(visual);

    return () => {
      window.removeEventListener("mousemove", moveEyes);
      document.documentElement.removeEventListener("mouseleave", resetEyes);
      window.removeEventListener("resize", positionEyes);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={visualRef}
      className="reveal hero-robot relative mx-auto hidden aspect-square w-full max-w-md lg:block [transition-delay:300ms]"
    >
      <div className="ring-spin absolute inset-0 rounded-full opacity-60 blur-2xl" />
      <div className="glass absolute inset-6 grid rounded-full overflow-hidden">
        <div className="flex h-full w-full items-center justify-center text-center">
          <img
            src="/assets/home/enterprise-ai-business.svg"
            alt="Enterprise AI Business"
            loading="lazy"
            className="h-auto max-h-full w-full max-w-full object-contain"
          />
          <span className="robot-eye robot-eye-left" aria-hidden="true">
            <span className="robot-pupil" />
          </span>
          <span className="robot-eye robot-eye-right" aria-hidden="true">
            <span className="robot-pupil" />
          </span>
        </div>
        <div className="text-center mb-5">
          <p className="font-display text-7xl font-bold text-gradient">
            <Counter to={98} suffix="%" />
          </p>
          <p className="mt-2 text-sm uppercase tracking-[0.25em] text-muted-foreground">
            Client satisfaction
          </p>
        </div>
      </div>
      <div
        className="glass absolute -left-6 top-12 rounded-2xl px-5 py-4 shadow-glow"
        style={{ animation: "float 9s ease-in-out infinite" }}
      >
        <p className="font-display text-3xl font-bold">
          <Counter to={20} suffix="+" />
        </p>
        <p className="text-xs text-muted-foreground">Projects delivered</p>
      </div>
      <div
        className="glass absolute -right-4 bottom-16 rounded-2xl px-5 py-4 shadow-glow"
        style={{ animation: "float 11s ease-in-out infinite reverse" }}
      >
        <p className="font-display text-3xl font-bold">
          <Counter to={8} suffix="+" />
        </p>
        <p className="text-xs text-muted-foreground">Services offered</p>
      </div>
    </div>
  );
}
function WhatWeDo() {
  return (
    <section className="relative py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-end">
        <div className="reveal">
          <Eyebrow>What We Do</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">
            End-to-End Digital Solutions{" "}
            <span className="text-gradient">Under One Roof</span>
          </h2>
        </div>
        <div className="reveal [transition-delay:150ms]">
          <p className="text-lg leading-relaxed text-muted-foreground">
            We provide end-to-end digital solutions to help your business grow,
            streamline operations, and build a strong online presence. Our
            services are designed to support startups, small businesses, and
            growing brands with scalable and result-driven technology.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={u("/contact")}
              className="group flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-primary-foreground"
            >
              Get a Free Proposal{" "}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="glass rounded-xl px-6 py-3 font-semibold hover:bg-secondary"
            >
              View Case Studies
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function Services() {
  const stats = [
    [20, "+", "Projects delivered"],
    [8, "+", "Services offered"],
    [98, "%", "Client satisfaction"],
  ];
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Eyebrow>Our Services</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-6xl">
            Everything your business{" "}
            <span className="text-gradient">needs online</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            A full-stack digital partner — design, development, AI, and growth —
            all under one roof. We turn complex ideas into scalable digital
            solutions.
          </p>
        </div>
        <div className="reveal mt-14 grid gap-4 sm:grid-cols-3">
          {stats.map(([n, s, l]) => (
            <div key={l} className="glass rounded-2xl p-6 text-center">
              <p className="font-display text-4xl font-bold text-gradient">
                <Counter to={n} suffix={s} />
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{l}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-6 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-accent" /> Full-stack digital
            partner
          </span>
          <span className="opacity-40">•</span>
          <span>Trusted by 50+ brands</span>
        </div>
        <h3 className="sr-only">Everything Your Business Needs Online</h3>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Spot
              key={s.t}
              href={u(s.href)}
              className={`reveal group glass flex flex-col rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 ${i === 0 ? "lg:col-span-2" : ""}`}
            >
              <div className="relative flex items-start justify-between">
                <span className="font-display text-5xl font-bold text-foreground/10 transition-colors group-hover:text-primary/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-border px-3 py-1 text-xs text-accent">
                  {s.tag}
                </span>
              </div>
              <h4 className="relative mt-4 font-display text-xl font-semibold">
                {s.t}
              </h4>
              <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {s.d}
              </p>
              <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all group-hover:gap-3 group-hover:text-accent">
                Learn more <ArrowUpRight className="size-4" />
              </span>
            </Spot>
          ))}
        </div>
      </div>
    </section>
  );
}
function Clients() {
  const row = [...clients, ...clients];
  return (
    <section className="border-y border-border py-16">
      <p className="reveal text-center text-sm uppercase tracking-[0.3em] text-muted-foreground">
        Trusted by Teams at
      </p>
      <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="marquee flex w-max gap-6">
          {row.map((c, i) => (
            <div
              key={i}
              className="glass flex items-center gap-4 rounded-2xl px-6 py-4"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-foreground p-1.5">
                <img
                  src={c.img}
                  alt={i < clients.length ? c.alt : ""}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </span>
              <span className="whitespace-nowrap font-semibold">{c.n}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function TechStack() {
  const [tab, setTab] = useState(0);
  const g = techGroups[tab] ?? { title: "", items: [] };
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="reveal text-center">
          <Eyebrow>Tech Stack</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">
            Built With the <span className="text-gradient">Best Tools</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We use battle-tested, modern technologies to build scalable products
            that last.
          </p>
        </div>
        <div
          className="reveal mt-10 flex flex-wrap justify-center gap-2"
          role="tablist"
        >
          {techGroups.map((x, i) => (
            <button
              key={x.title}
              role="tab"
              aria-selected={i === tab}
              onClick={() => setTab(i)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${i === tab ? "bg-brand text-primary-foreground shadow-glow" : "glass text-muted-foreground hover:text-foreground"}`}
            >
              {x.title}
            </button>
          ))}
        </div>
        <h3 className="sr-only">{g.title}</h3>
        <div
          key={tab}
          className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
        >
          {g.items.map((it, i) => {
            const inner = (
              <>
                <span className="grid size-14 place-items-center rounded-2xl bg-foreground p-2.5 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <img
                    src={it.img}
                    alt={it.n}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </span>
                <span className="mt-4 text-xs uppercase tracking-wider text-accent">
                  {it.c}
                </span>
                <span className="mt-1 font-semibold">{it.n}</span>
              </>
            );
            const cls =
              "group glass flex flex-col items-center rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/50";
            return it.href ? (
              <Spot key={it.n} href={it.href} className={cls}>
                <div
                  className="relative flex flex-col items-center"
                  style={{ animation: `fade-up .5s ${i * 40}ms both` }}
                >
                  {inner}
                </div>
              </Spot>
            ) : (
              <Spot key={it.n} className={cls}>
                <div
                  className="relative flex flex-col items-center"
                  style={{ animation: `fade-up .5s ${i * 40}ms both` }}
                >
                  {inner}
                </div>
              </Spot>
            );
          })}
        </div>
      </div>
    </section>
  );
}
function Cta() {
  return (
    <section className="px-6 py-10">
      <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand p-12 text-center md:p-20">
        <div className="grid-lines absolute inset-0 opacity-40" />
        <p className="relative text-sm font-semibold uppercase tracking-[0.3em] text-primary-foreground/80">
          Ready to build something great?
        </p>
        <h2 className="relative mx-auto mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl">
          Let's Turn Your Idea Into a Live Product
        </h2>
        <div className="relative mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={u("/contact")}
            className="rounded-xl bg-background px-7 py-4 font-semibold text-foreground transition-transform hover:-translate-y-1"
          >
            Get Free Proposal
          </a>
          <a
            href={u("/contact")}
            className="rounded-xl border border-primary-foreground/40 px-7 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            Talk to an Expert →
          </a>
        </div>
      </div>
    </section>
  );
}
function Faq() {
  const [open, setOpen] = useState(0);
  const stats = [
    [20, "+", "Projects Delivered"],
    [98, "%", "Client Satisfaction"],
    [10, "+", "Years Experience"],
  ];
  return (
    <section className="py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">
            Find Questions <span className="text-gradient">& Answers.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Don't find the answer you need? Our team is here to help you with
            anything from project scoping to technical consultation.
          </p>
          <a
            href={u("/contact")}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-primary-foreground"
          >
            Contact Us <ArrowRight className="size-4" />
          </a>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {stats.map(([n, s, l]) => (
              <div key={l} className="glass rounded-2xl p-4">
                <p className="font-display text-2xl font-bold text-gradient">
                  <Counter to={n} suffix={s} />
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{l}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          {faqs.map(([q, a], i) => (
            <div
              key={q}
              className={`reveal glass rounded-2xl transition-colors ${open === i ? "border-primary/50" : ""}`}
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold"
              >
                <span className="min-w-0">{q}</span>
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${open === i ? "rotate-45 bg-brand text-primary-foreground" : "bg-secondary"}`}
                >
                  <Plus className="size-4" />
                </span>
              </button>
              <div
                className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <p className="overflow-hidden px-5 text-muted-foreground">
                  <span className="block pb-5 leading-relaxed">{a}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="blob left-[20%] top-[20%] size-[400px] bg-primary opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Client Testimonials</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-bold tracking-tight md:text-5xl">
              What Our <em className="text-gradient not-italic">Clients</em> Are
              Saying
            </h2>
          </div>
          <div className="glass flex items-center gap-4 rounded-2xl px-6 py-4">
            <span className="font-display text-4xl font-bold">4.9</span>
            <div>
              <div className="flex text-chart-4">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Based on 200+ verified reviews
              </p>
            </div>
          </div>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <Spot
              key={t.n}
              className={`reveal glass flex flex-col rounded-3xl p-8 ${i % 2 ? "md:translate-y-10" : ""}`}
            >
              <Quote className="relative size-8 text-accent" />
              <p className="relative mt-4 flex-1 leading-relaxed text-muted-foreground">
                {t.q}
              </p>
              <div className="relative mt-6 flex items-center gap-3 border-t border-border pt-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-sm font-bold text-primary-foreground">
                  {t.i}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{t.n}</p>
                  <p className="text-sm text-muted-foreground">{t.r}</p>
                </div>
                <span className="text-xs text-muted-foreground">Google</span>
              </div>
            </Spot>
          ))}
        </div>
      </div>
    </section>
  );
}
