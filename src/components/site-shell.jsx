import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, MessageCircle, Moon, Phone, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlobalCursor } from "./fx";
import { LOGO_BLACK, LOGO_WHITE, SITE, packages, services } from "../data/site";

function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("light") ? "light" : "dark",
  );

  useEffect(() => {
    const syncTheme = () => {
      setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
    };
    window.addEventListener("codersarth-theme-change", syncTheme);
    return () => window.removeEventListener("codersarth-theme-change", syncTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("light", nextTheme === "light");
    document.documentElement.style.colorScheme = nextTheme;
    localStorage.setItem("codersarth-theme", nextTheme);
    setTheme(nextTheme);
    window.dispatchEvent(new Event("codersarth-theme-change"));
  };

  return { theme, toggleTheme };
}
export function SiteLink({ href, children, className, onClick, ...props }) {
  function handleClick(event) {
    onClick?.(event);

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target === "_blank" ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:")
    ) {
      return;
    }

    const destination = new URL(href, SITE);
    if (destination.origin !== SITE) return;

    const nextUrl = `${destination.pathname}${destination.search}${destination.hash}`;
    if (destination.hash && destination.pathname === window.location.pathname)
      return;

    event.preventDefault();
    window.history.pushState(null, "", nextUrl);
    window.scrollTo(0, 0);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  return (
    <a href={href} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
function Dropdown({ label, items, open, onOpen, onClose }) {
  const closeTimer = useRef(0);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(onClose, 140);
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          cancelClose();
          onOpen();
        }
      }}
      onMouseLeave={() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          scheduleClose();
        }
      }}
      onFocus={() => {
        cancelClose();
        onOpen();
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) scheduleClose();
      }}
    >
      <button
        type="button"
        className={`flex items-center gap-1 py-2 text-sm transition-colors ${open ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
        aria-expanded={open}
        onClick={() => {
          const hoverable = window.matchMedia(
            "(hover: hover) and (pointer: fine)",
          ).matches;
          if (hoverable) return;
          if (open) onClose();
          else onOpen();
        }}
      >
        {label}
        <ChevronDown
          className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        className={`absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3 transition-[opacity,transform] duration-200 ${open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-1 opacity-0"}`}
      >
        <div className="glass max-h-[70vh] overflow-y-auto rounded-2xl p-2 shadow-glow">
          {items.map(([title, href]) => (
            <SiteLink
              key={title}
              href={href}
              className="block rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              onClick={onClose}
            >
              {title}
            </SiteLink>
          ))}
        </div>
      </div>
    </div>
  );
}
function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(null);
  const headerRef = useRef(null);
  const { theme, toggleTheme } = useTheme();
  const mobileOpen = menu === "mobile";

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled((current) => (current ? y > 8 : y > 48));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const close = () => setMenu(null);
    const onKey = (event) => {
      if (event.key === "Escape") setMenu(null);
    };
    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenu(null);
    };
    window.addEventListener("popstate", close);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("popstate", close);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);
  const basics = [
    ["About Us", "/about-us"],
    ["Blog", "/blog"],
    ["Contact Us", "/contact"],
  ];
  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 px-4 transition-[padding] duration-300 xl:px-6 ${scrolled ? "py-3" : "py-5"}`}
    >
      <div
        className={`relative z-20 mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-5 py-3 ${scrolled ? "glass shadow-glow" : ""}`}
      >
        <SiteLink href="/" className="shrink-0">
          <img
            src={theme === "dark" ? LOGO_WHITE : LOGO_BLACK}
            alt="Logo Mark"
            className="h-9 w-auto"
          />
        </SiteLink>
        <nav className="hidden items-center gap-7 lg:flex">
          <SiteLink
            href="/about-us"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About Us
          </SiteLink>
          <Dropdown
            label="Services"
            items={services.map((service) => [service.t, service.href])}
            open={menu === "services"}
            onOpen={() => setMenu("services")}
            onClose={() =>
              setMenu((current) => (current === "services" ? null : current))
            }
          />
          <Dropdown
            label="Packages"
            items={packages}
            open={menu === "packages"}
            onOpen={() => setMenu("packages")}
            onClose={() =>
              setMenu((current) => (current === "packages" ? null : current))
            }
          />
          <SiteLink
            href="/blog"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Blog
          </SiteLink>
          <SiteLink
            href="/contact"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Contact Us
          </SiteLink>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl border border-border"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </Button>
          <a
            href="tel:+918081924217"
            className="flex items-center gap-2 rounded-xl border border-border px-3 py-1.5"
          >
            <Phone className="size-4 text-accent" />
            <span className="leading-tight">
              <span className="block text-[10px] text-muted-foreground">
                Talk to sales · 24×7
              </span>
              <span className="text-sm font-semibold">+91-8081924217</span>
            </span>
          </a>
          <Button
            asChild
            className="rounded-xl bg-brand px-5 py-2.5 font-semibold text-primary-foreground shadow-glow hover:opacity-90"
          >
            <SiteLink href="/free-consultancy">
              <MessageCircle className="size-4" />
              Free Consultancy
            </SiteLink>
          </Button>
        </div>
        <div className="flex items-center gap-2 lg:hidden">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-xl border border-border"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              setMenu((current) => (current === "mobile" ? null : "mobile"))
            }
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      <div
        className={`relative z-10 mx-auto max-w-7xl lg:hidden ${mobileOpen ? "pointer-events-auto mt-2" : "pointer-events-none"}`}
      >
        <div
          className={`glass max-h-[calc(100svh-6.5rem)] overflow-y-auto overscroll-contain rounded-2xl p-4 ${mobileOpen ? "mt-2 block" : "hidden"}`}
        >
          {basics.map(([title, href]) => (
            <SiteLink
              key={title}
              href={href}
              className="block rounded-xl px-2 py-2.5 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              onClick={() => setMenu(null)}
            >
              {title}
            </SiteLink>
          ))}
          <p className="px-2 pb-1 pt-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Services
          </p>
          {services.map((service) => (
            <SiteLink
              key={service.t}
              href={service.href}
              className="block rounded-xl px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              onClick={() => setMenu(null)}
            >
              {service.t}
            </SiteLink>
          ))}
          <p className="px-2 pb-1 pt-3 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Packages
          </p>
          {packages.map(([title, href]) => (
            <SiteLink
              key={href}
              href={href}
              className="block rounded-xl px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              onClick={() => setMenu(null)}
            >
              {title}
            </SiteLink>
          ))}
          <Button
            asChild
            className="mt-3 w-full rounded-xl bg-brand py-2.5 font-semibold text-primary-foreground"
          >
            <SiteLink href="/free-consultancy" onClick={() => setMenu(null)}>
              Free Consultancy
            </SiteLink>
          </Button>
        </div>
      </div>
    </header>
  );
}
function SiteFooter() {
  const { theme } = useTheme();
  const badges = [
    ["Google", "★ 4.9"],
    ["Clutch", "★ 5.0"],
    ["LinkedIn", "✓"],
    ["GoodFirms", "★ 4.8"],
  ];
  const companyLinks = [
    ["About Us", "/about-us"],
    ["Blog", "/blog"],
    ["Contact Us", "/contact"],
    ["Free Consultancy", "/free-consultancy"],
  ];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <SiteLink href="/" className="inline-flex">
            <img
              src={theme === "dark" ? LOGO_WHITE : LOGO_BLACK}
              alt="CodersArth Technologies"
              loading="lazy"
              className="h-10 w-auto"
            />
          </SiteLink>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Build. Grow. Scale. with digital solutions designed around your
            business.
          </p>
          <Button
            asChild
            className="mt-6 rounded-xl bg-brand px-5 py-3 font-semibold text-primary-foreground shadow-glow"
          >
            <SiteLink href="/free-consultancy">
              <MessageCircle className="size-4" />
              Start Your Project
            </SiteLink>
          </Button>
        </div>

        <nav aria-label="Company links">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">
            Company
          </h2>
          <ul className="mt-5 space-y-3">
            {companyLinks.map(([label, href]) => (
              <li key={href}>
                <SiteLink
                  href={href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">
            Services
          </h2>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.href}>
                <SiteLink
                  href={service.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {service.t}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider">
            Get in touch
          </h2>
          <p className="mt-5 text-sm text-muted-foreground">
            Talk to our team about your project.
          </p>
          <a
            href="tel:+918081924217"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-accent"
          >
            <Phone className="size-4 text-accent" />
            +91-8081924217
          </a>
          <a
            href="https://wa.me/918081924217"
            className="mt-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <MessageCircle className="size-4 text-accent" />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} CodersArth Technologies. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="mr-1">Reviewed on</span>
            {badges.map(([name, score]) => (
              <span key={name} className="glass rounded-full px-3 py-1">
                <b className="text-foreground">{name}</b> {score}
              </span>
            ))}
          </div>
        </div>
      </div>
      
      <a
        href="https://wa.me/918081924217"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 grid size-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-glow transition-transform hover:scale-110"
      >
        <MessageCircle className="size-6" />
      </a>
    </footer>
  );
}
export function SiteChrome({ children }) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <GlobalCursor />
      <SiteHeader />
      <div className="overflow-x-clip">{children}</div>
      <SiteFooter />
    </div>
  );
}
