import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BadgePercent,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  HandCoins,
  Layers,
  PiggyBank,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { getLocalizedService } from "../data/services";
import Container from "../components/ui/container";
import ScrollReveal from "../components/ui/ScrollReveal";
import SEO from "../components/seo";
import { useLang } from "../context/LanguageContext";

const EYEBROW = "inline-block rounded-full bg-[#0e241d]/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#0e241d]";
const H2 = "mt-3 text-2xl font-bold tracking-tight text-[#0e241d] sm:text-3xl";

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lang, t } = useLang();
  const service = getLocalizedService(id, lang);

  if (!service) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <SEO
          title="Service Not Found"
          description="The savings or loan product you are looking for does not exist on the Waliin SACCO Ltd website."
          path={`/services/${id ?? ""}`}
          noindex
        />
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f7f5f0]">
          <ShieldCheck className="h-6 w-6 text-[#5d6f68]" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#0e241d]">{t("serviceNotFound")}</h2>
          <p className="mt-1 text-sm text-[#5d6f68]">{t("serviceNotFoundDescription")}</p>
        </div>
        <Link
          to="/services"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#0e241d] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1a3a30]"
        >
          <ArrowLeft size={15} /> {t("backToServices")}
        </Link>
      </div>
    );
  }

  const Icon = service.icon;

  const keyFacts = [
    { label: t("interestRate"), value: service.interestRate, icon: BadgePercent },
    { label: t("tenure"), value: service.tenure, icon: CalendarClock },
    { label: t("requiredSavings"), value: `${service.savingsPercent} ${t("continuous")}`, icon: PiggyBank },
  ];

  return (
    <div className="bg-white">
      <SEO
        title={`${service.title} — ${service.subtitle}`}
        description={`${service.description} Interest ${service.interestRate}, tenure ${service.tenure}. Waliin SACCO Ltd, Holeta, Ethiopia.`}
        path={`/services/${service.id}`}
        image={service.image}
      />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0e241d]">
        {service.image && (
          <img
            src={service.image}
            alt={service.title}
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e241d] via-[#0e241d]/60 to-[#0e241d]/20" />

        <Container className="relative py-24 sm:py-32">
          {/* Top row: back + breadcrumb */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate("/services")}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/80 backdrop-blur-sm transition-colors hover:bg-white/20 hover:text-white"
            >
              <ArrowLeft size={14} /> {t("backToServices")}
            </button>
            <nav className="hidden items-center gap-1.5 text-xs font-medium text-white/50 sm:flex" aria-label="Breadcrumb">
              <Link to="/" className="transition-colors hover:text-white">{t("home")}</Link>
              <ChevronRight size={12} />
              <Link to="/services" className="transition-colors hover:text-white">{t("services")}</Link>
              <ChevronRight size={12} />
              <span className="text-[#d4a017]">{service.title}</span>
            </nav>
          </div>

          {/* Title block */}
          <div className="mt-16 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a017]/40 bg-[#d4a017]/15 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d4a017]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#eab308]">{service.subtitle}</span>
            </div>

            <div className="mt-5 flex items-center gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#eab308] to-[#d4a017] shadow-lg">
                <Icon className="h-7 w-7 text-white" strokeWidth={1.75} />
              </div>
              <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
              {service.description}
            </p>
          </div>

          {/* Stats bar */}
          <div className="mt-12 flex flex-wrap gap-3">
            {keyFacts.map((item) => {
              const FactIcon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-md"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d4a017]/20">
                    <FactIcon size={16} className="text-[#eab308]" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-white/50">{item.label}</p>
                    <p className="text-sm font-bold text-white">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── Content ──────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24">
        <Container className="max-w-4xl">
          <ScrollReveal>
            <span className={EYEBROW}>{t("aboutThisProduct")}</span>
            <p className="mt-4 text-base leading-relaxed text-[#5d6f68]">{service.overview}</p>
          </ScrollReveal>

          {/* Key facts */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {keyFacts.map((item, i) => {
              const FactIcon = item.icon;
              return (
                <ScrollReveal key={item.label} delay={i * 0.06}>
                  <div className="rounded-2xl border border-[#e6e0d6] bg-[#f7f5f0] p-5 text-center">
                    <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[#0e241d]">
                      <FactIcon size={18} className="text-[#d4a017]" />
                    </span>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#5d6f68]">{item.label}</p>
                    <p className="mt-1 text-base font-bold text-[#0e241d]">{item.value}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Savings types */}
          {service.subTypes && service.subTypes.length > 0 && (
            <div className="mt-14">
              <ScrollReveal>
                <h2 className={H2}><Layers className="mr-2 inline h-5 w-5 text-[#d4a017]" />{t("typesOfSavings")}</h2>
              </ScrollReveal>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.subTypes.map((sub, i) => (
                  <ScrollReveal key={sub.name} delay={i * 0.05}>
                    <div className="h-full rounded-2xl border border-[#e6e0d6] bg-white p-5 transition-colors hover:border-[#d4a017]/40">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0e241d]/5 text-[#d4a017]">
                          <HandCoins size={15} />
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-[#0e241d]">{sub.name}</h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#5d6f68]">{sub.desc}</p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* Loan tiers */}
          <div className="mt-14">
            <ScrollReveal>
              <h2 className={H2}><HandCoins className="mr-2 inline h-5 w-5 text-[#d4a017]" />{t("loanTiers")}</h2>
            </ScrollReveal>
            <div className="mt-6 space-y-3">
              {service.tiers.map((tier, i) => (
                <ScrollReveal key={tier.label} delay={i * 0.05}>
                  <div className="flex flex-col gap-4 rounded-2xl border border-[#e6e0d6] bg-white p-5 transition-colors hover:border-[#d4a017]/40 sm:flex-row sm:items-center sm:gap-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0e241d] text-sm font-bold text-[#d4a017]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2 sm:gap-6">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5d6f68]/70">{tier.label}</p>
                        <p className="mt-1 text-sm leading-relaxed text-[#5d6f68]">{tier.condition}</p>
                      </div>
                      <div className="sm:border-l sm:border-[#e6e0d6] sm:pl-6">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5d6f68]/70">{t("loanInformation")}</p>
                        <p className="mt-1 flex items-start gap-2 text-sm font-semibold text-[#0e241d]">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#d4a017]" />
                          {tier.limit}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* CTA */}
          <ScrollReveal delay={0.1}>
            <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl bg-[#0e241d] px-6 py-10 text-center sm:px-12">
              <h3 className="text-xl font-bold text-white">{t("readyToApply")}</h3>
              <p className="max-w-md text-sm leading-relaxed text-white/60">{t("applyDescription")}</p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#eab308] to-[#d4a017] px-7 text-sm font-bold text-[#0e241d] transition-transform hover:scale-[1.02]"
                >
                  <PhoneCall size={15} /> {t("contactUs")}
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  {t("becomeMember")} <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
