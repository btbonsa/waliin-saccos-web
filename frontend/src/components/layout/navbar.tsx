import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Globe, Check } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTiktok, FaTelegram } from "react-icons/fa6";
import { motion, AnimatePresence } from "motion/react";
import logo from "../../assets/logo.jpg";
import { cn } from "../ui/utils";
import { useLang } from "../../context/LanguageContext";
import type { Lang } from "../../context/LanguageContext";

const PHONE_NUMBER = "+251 911 91 56 10";
const PHONE_HREF = "tel:+251911915610";

const LANGUAGES: { code: Lang; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "am", label: "አማርኛ", short: "AM" },
  { code: "om", label: "Oromiffa", short: "OM" },
];

const ABOUT_SUB = [
  { key: "overview" as const, path: "/about" },
  { key: "missionVision" as const, path: "/about#mission" },
  { key: "leadership" as const, path: "/about#leadership" },
];

const NAV_LINKS = [
  { key: "services" as const, path: "/services" },
  { key: "news" as const, path: "/news" },
  { key: "contact" as const, path: "/contact" },
];

const SOCIAL_LINKS = [
  { name: "TikTok", href: "https://tiktok.com/@waliinsacco", Icon: FaTiktok, color: "text-black" },
  { name: "Telegram", href: "https://t.me/waliinsacco", Icon: FaTelegram, color: "text-[#229ed9]" },
  { name: "Facebook", href: "https://www.facebook.com/share/p/1LvS29g9Jk/", Icon: FaFacebook, color: "text-[#1877f2]" },
  { name: "Instagram", href: "https://www.instagram.com/hailudelesa?stkn=M3hubnh6dTFyanN6", Icon: FaInstagram, color: "text-[#e1306c]" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/walin-saccos-ltd-082b612ab", Icon: FaLinkedin, color: "text-[#0a66c2]" },
];

function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();

  return (
    <div
      className={cn(
        "inline-flex items-center p-0.5",
        className,
      )}
    >
      {LANGUAGES.map((l) => {
        const active = lang === l.code;
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            title={l.label}
            aria-label={l.label}
            aria-pressed={active}
            className={cn(
              "rounded-full px-2.5 py-1 text-xs font-bold transition-all duration-200",
              active
                ? "bg-green-700/20 text-[#0e241d] shadow-xs"
                : "text-[#5d6f68] hover:text-[#0e241d]",
            )}
          >
            {l.short}
          </button>
        );
      })}
    </div>
  );
}

function DesktopLanguageMenu() {
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const activeLang = LANGUAGES.find((l) => l.code === lang)!;

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-full border border-[#e6e0d6] bg-[#f7f5f0] px-3.5 py-1.5 text-xs font-bold text-[#0e241d] transition-colors hover:border-[#d4a017]/50"
      >
        <Globe size={14} className="text-[#d4a017]" aria-hidden="true" />
        {activeLang.short}
        <ChevronDown
          size={13}
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute right-0 top-full pt-3"
          >
            <div className="w-44 overflow-hidden rounded-2xl border border-[#e6e0d6] bg-white p-1.5 shadow-lg shadow-black/5">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => { setLang(l.code); setOpen(false); }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition-colors hover:bg-[#f7f5f0] hover:text-[#0e241d]",
                    lang === l.code ? "text-[#0e241d]" : "text-[#5d6f68]",
                  )}
                >
                  {l.label}
                  {lang === l.code && <Check size={14} className="text-[#d4a017]" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [aboutHovered, setAboutHovered] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const { t } = useLang();
  const location = useLocation();
  const navigate = useNavigate();
  const isAboutActive = location.pathname.startsWith("/about");

  const closeMenu = () => {
    setIsOpen(false);
    setMobileAboutOpen(false);
    setAboutHovered(false);
  };

  const goToAbout = (path: string) => {
    closeMenu();
    const [route, hash] = path.split("#");
    if (location.pathname === route && hash) {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(path);
    }
  };

  const navTextClass = (active: boolean) =>
    cn(
      "relative py-1 text-sm font-semibold transition-colors duration-200",
      active ? "text-[#0e241d]" : "text-[#5d6f68] hover:text-[#0e241d]",
    );

  return (
    <div className="sticky top-0 z-50">
      {/* Top Bar: Brand gold/yellow with deep forest green text */}
      <aside aria-label="Contact and social links" className="bg-yellow-400 text-[#0e241d]">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 text-xs font-bold tracking-wide transition-opacity hover:opacity-75"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{PHONE_NUMBER}</span>
          </a>

          <div className="flex items-center gap-4">
            <span className="hidden text-[11px] font-bold uppercase tracking-widest text-[#0e241d]/80 sm:inline">
              {t("connectWithUs")}
            </span>
            <span className="hidden h-3.5 w-px bg-[#0e241d]/30 sm:inline" aria-hidden="true" />
            {SOCIAL_LINKS.map(({ name, href, Icon, color }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Waliin SACCO on ${name}`}
                className={cn("transition-opacity hover:opacity-70", color)}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Sticky Header */}
      <header className="border-b border-[#e6e0d6]/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link to="/" onClick={closeMenu} className="group flex shrink-0 items-center gap-3">
            <img
              src={logo}
              alt="Waliin SACCO Ltd"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-[#e6e0d6] transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <p className="text-base font-extrabold tracking-tight text-[#0e241d]">WALIN</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#d4a017]">
                SACCOS Ltd
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            <NavLink to="/" end className={({ isActive }) => navTextClass(isActive)}>
              {({ isActive }) => (
                <>
                  {t("home")}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#d4a017]"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAboutHovered(true)}
              onMouseLeave={() => setAboutHovered(false)}
              onFocus={() => setAboutHovered(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setAboutHovered(false);
              }}
            >
              <button
                type="button"
                aria-expanded={aboutHovered}
                className={cn(navTextClass(isAboutActive), "flex items-center gap-1")}
              >
                <span>{t("about")}</span>
                <ChevronDown
                  size={14}
                  className={cn("transition-transform duration-200", aboutHovered && "rotate-180")}
                />
                {isAboutActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#d4a017]"
                  />
                )}
              </button>

              <AnimatePresence>
                {aboutHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute left-0 top-full pt-3"
                  >
                    <div className="w-52 overflow-hidden rounded-2xl border border-[#e6e0d6] bg-white p-1.5 shadow-lg shadow-black/5">
                      {ABOUT_SUB.map((sub) => (
                        <button
                          key={sub.path}
                          type="button"
                          onClick={() => goToAbout(sub.path)}
                          className="block w-full rounded-xl px-3.5 py-2 text-left text-sm font-medium text-[#5d6f68] transition-colors hover:bg-[#f7f5f0] hover:text-[#0e241d]"
                        >
                          {t(sub.key)}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.map((link) => (
              <NavLink key={link.path} to={link.path} className={({ isActive }) => navTextClass(isActive)}>
                {({ isActive }) => (
                  <>
                    {t(link.key)}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#d4a017]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Language Switcher */}
          <div className="hidden md:flex">
            <DesktopLanguageMenu />
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="rounded-xl p-2 text-[#0e241d] transition-colors hover:bg-[#f7f5f0] md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeInOut" }}
              className="overflow-hidden border-t border-[#e6e0d6] bg-white md:hidden"
            >
              <div className="space-y-1 px-4 py-4">
                <NavLink
                  to="/"
                  end
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    cn(
                      "block rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                      isActive
                        ? "bg-[#f7f5f0] text-[#0e241d]"
                        : "text-[#5d6f68] hover:bg-[#f7f5f0] hover:text-[#0e241d]",
                    )
                  }
                >
                  {t("home")}
                </NavLink>

                {/* Mobile About Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileAboutOpen((prev) => !prev)}
                    aria-expanded={mobileAboutOpen}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                      isAboutActive
                        ? "bg-[#f7f5f0] text-[#0e241d]"
                        : "text-[#5d6f68] hover:bg-[#f7f5f0] hover:text-[#0e241d]",
                    )}
                  >
                    <span>{t("about")}</span>
                    <ChevronDown
                      size={16}
                      className={cn("transition-transform duration-200", mobileAboutOpen && "rotate-180")}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileAboutOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-4"
                      >
                        <div className="mt-1 space-y-1 border-l-2 border-[#e6e0d6] pl-3">
                          {ABOUT_SUB.map((sub) => (
                            <button
                              key={sub.path}
                              type="button"
                              onClick={() => goToAbout(sub.path)}
                              className="block w-full rounded-lg py-2 text-left text-sm font-medium text-[#5d6f68] hover:text-[#0e241d]"
                            >
                              {t(sub.key)}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      cn(
                        "block rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors",
                        isActive
                          ? "bg-[#f7f5f0] text-[#0e241d]"
                          : "text-[#5d6f68] hover:bg-[#f7f5f0] hover:text-[#0e241d]",
                      )
                    }
                  >
                    {t(link.key)}
                  </NavLink>
                ))}

                <div className="pt-3">
                  <div className="flex items-center justify-between border-t border-[#e6e0d6] pt-4">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#5d6f68]">
                      Language
                    </span>
                    <LanguageToggle />
                  </div>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}