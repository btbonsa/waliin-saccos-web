
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgePercent,
  CalendarClock,
  CheckCircle2,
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

/*
  Original palette preserved:
  Deep green  #0e241d
  Gold        #d4a017
  Neutrals    #faf8f4 · #f7f5f0 · #e6e0d6 · #5d6f68
*/

function SectionHeading({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0e241d] text-[#d4a017]">
        {icon}
      </span>

      <h2 className="text-2xl font-bold tracking-tight text-[#0e241d] sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLang();

  const service = getLocalizedService(id, lang);

  if (!service) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 text-center">
        <SEO
          title="Service Not Found"
          description="The requested Waliin SACCO service could not be found."
          path={`/services/${id ?? ""}`}
          noindex
        />

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#e6e0d6] bg-white text-[#0e241d] shadow-sm">
          <ShieldCheck size={24} strokeWidth={1.5} />
        </div>

        <h2 className="mt-6 text-2xl font-bold text-[#0e241d]">
          {t("serviceNotFound")}
        </h2>

        <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5d6f68]">
          {t("serviceNotFoundDescription")}
        </p>

        <Link
          to="/services"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0e241d] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#1a3a30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a017]"
        >
          <ArrowLeft size={14} />
          {t("backToServices")}
        </Link>
      </div>
    );
  }

  const keyFacts = [
    {
      label: t("interestRate"),
      value: service.interestRate,
      icon: BadgePercent,
    },
    {
      label: t("tenure"),
      value: service.tenure,
      icon: CalendarClock,
    },
    {
      label: t("requiredSavings"),
      value: `${service.savingsPercent} ${t("continuous")}`,
      icon: PiggyBank,
    },
  ];

  const hasSubTypes =
    service.subTypes && service.subTypes.length > 0;

  const hasTiers =
    service.tiers && service.tiers.length > 0;

  return (
    <div className="min-h-screen overflow-hidden bg-white text-[#0e241d] selection:bg-[#d4a017]/25">

      {/* SEO */}

      <SEO
        title={`${service.title} — ${service.subtitle}`}
        description={`${service.description} Interest ${service.interestRate}, tenure ${service.tenure}. Waliin SACCO Ltd, Holeta, Ethiopia.`}
        path={`/services/${service.id}`}
        image={service.image}
      />

      {/* ==========================================
          HERO SECTION
      ========================================== */}

      <header className="relative isolate overflow-hidden bg-[#0e241d]">

        {/* Background Image */}

        {service.image && (
          <img
            src={service.image}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-60"
          />
        )}

        {/* Overlays */}

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0e241d] via-[#0e241d]/70 to-[#0e241d]/30"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0e241d]/80 via-[#0e241d]/30 to-transparent"
        />

        <Container className="relative z-10">

          {/* Navigation */}

          <div className="flex items-center justify-between border-b border-white/10 py-5">

            <Link
              to="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a017]"
            >
              <ArrowLeft
                size={13}
                className="transition-transform group-hover:-translate-x-0.5"
              />
              {t("back")}
            </Link>

            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60 sm:inline">
              Waliin SACCO Ltd
            </span>

          </div>

          {/* Hero Content */}

          <div className="py-20 sm:py-28 lg:py-32">

            <div className="max-w-3xl">

              <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {service.title}
              </h1>


              <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                {service.description}
              </p>

            </div>

            {/* Key Facts */}

            <dl className="mt-12 grid max-w-4xl divide-y divide-white/15 overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md sm:grid-cols-3 sm:divide-x sm:divide-y-0">

              {keyFacts.map((fact) => {
                const FactIcon = fact.icon;

                return (
                  <div
                    key={fact.label}
                    className="flex min-w-0 items-center gap-3 p-5"
                  >

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#eab308]">
                      <FactIcon size={16} strokeWidth={1.75} />
                    </span>

                    <div className="min-w-0">

                      <dt className="text-[11px] font-medium uppercase tracking-wider text-white/55">
                        {fact.label}
                      </dt>

                      <dd className="mt-0.5 break-words text-sm font-bold tabular-nums text-white sm:text-base">
                        {fact.value}
                      </dd>

                    </div>

                  </div>
                );
              })}

            </dl>

          </div>
        </Container>
      </header>

      {/* ==========================================
          MAIN CONTENT
      ========================================== */}

      <main className="bg-white py-16 sm:py-24">

        <Container>

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">

            {/* LEFT CONTENT */}

            <div className="min-w-0 space-y-16 lg:col-span-8">

              {/* Overview */}

              <ScrollReveal>
                <section>

                  <p className="max-w-3xl text-lg leading-9 text-[#34493f] sm:text-xl sm:leading-10">
                    {service.overview}
                  </p>

                </section>
              </ScrollReveal>

              {/* SAVINGS TYPES */}

              {hasSubTypes && (
                <section className="border-t border-[#e6e0d6] pt-14">

                  <ScrollReveal>
                    <SectionHeading icon={<Layers size={15} />}>
                      {t("typesOfSavings")}
                    </SectionHeading>
                  </ScrollReveal>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">

                    {service.subTypes!.map((sub, i) => (
                      <ScrollReveal
                        key={sub.name}
                        delay={i * 0.05}
                      >

                        <article className="group h-full rounded-2xl border border-[#e6e0d6] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4a017]/60 hover:shadow-[0_18px_40px_-20px_rgba(14,36,29,0.2)]">

                          {/* Compact Icon */}

                          <div className="flex items-center justify-between">

                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f7f5f0] text-[#0e241d] transition-colors group-hover:bg-[#0e241d] group-hover:text-[#d4a017]">
                              <HandCoins size={15} />
                            </span>

                            <span className="text-xs font-semibold tabular-nums text-[#b8b2a5]">
                              {String(i + 1).padStart(2, "0")}
                            </span>

                          </div>

                          <h3 className="mt-5 text-lg font-bold text-[#0e241d]">
                            {sub.name}
                          </h3>

                          <p className="mt-2 text-sm leading-7 text-[#5d6f68]">
                            {sub.desc}
                          </p>

                        </article>

                      </ScrollReveal>
                    ))}

                  </div>
                </section>
              )}

              {/* LOAN TIERS */}

              {hasTiers && (
                <section className="border-t border-[#e6e0d6] pt-14">

                  <ScrollReveal>
                    <SectionHeading icon={<HandCoins size={15} />}>
                      {t("loanTiers")}
                    </SectionHeading>
                  </ScrollReveal>

                  <div className="mt-8 space-y-4">

                    {service.tiers.map((tier, i) => (
                      <ScrollReveal
                        key={tier.label}
                        delay={i * 0.05}
                      >

                        <article className="group rounded-2xl border border-[#e6e0d6] bg-white p-5 transition-all duration-300 hover:border-[#d4a017]/60 hover:shadow-[0_14px_35px_-18px_rgba(14,36,29,0.18)] sm:p-6">

                          <div className="flex items-start gap-4">

                            {/* Number Badge */}

                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f7f5f0] text-xs font-bold tabular-nums text-[#0e241d] transition-colors group-hover:bg-[#0e241d] group-hover:text-[#d4a017]">
                              {String(i + 1).padStart(2, "0")}
                            </span>

                            <div className="min-w-0 flex-1">

                              <p className="text-xs font-bold uppercase tracking-wider text-[#0e241d]">
                                {tier.label}
                              </p>

                              <p className="mt-2 text-sm leading-7 text-[#5d6f68]">
                                {tier.condition}
                              </p>

                              {/* Loan Information */}

                              <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#f7f5f0] px-4 py-3.5">

                                <CheckCircle2
                                  size={14}
                                  className="mt-0.5 shrink-0 text-[#d4a017]"
                                />

                                <div className="min-w-0">

                                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5d6f68]/80">
                                    {t("loanInformation")}
                                  </p>

                                  <p className="mt-0.5 text-sm font-bold text-[#0e241d]">
                                    {tier.limit}
                                  </p>

                                </div>

                              </div>

                            </div>

                          </div>

                        </article>

                      </ScrollReveal>
                    ))}

                  </div>
                </section>
              )}

            </div>

            {/* ==========================================
                STICKY SIDEBAR
            ========================================== */}

            <aside className="lg:sticky lg:top-24 lg:col-span-4">

              <ScrollReveal delay={0.1}>

                <div className="overflow-hidden rounded-3xl border border-[#e6e0d6] bg-white shadow-[0_20px_50px_-25px_rgba(14,36,29,0.25)]">

                  {/* KEY FACTS */}

                  <ul className="divide-y divide-[#eee9df] p-6 sm:p-7">

                    {keyFacts.map((item) => {
                      const FactIcon = item.icon;

                      return (
                        <li
                          key={item.label}
                          className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                        >

                          <div className="flex min-w-0 items-center gap-3">

                            {/* Smaller Summary Icon */}

                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f7f5f0] text-[#0e241d]">
                              <FactIcon size={15} />
                            </span>

                            <span className="text-xs font-medium text-[#5d6f68]">
                              {item.label}
                            </span>

                          </div>

                          <span className="text-right text-sm font-bold tabular-nums text-[#0e241d]">
                            {item.value}
                          </span>

                        </li>
                      );
                    })}

                  </ul>

                  {/* APPLY SECTION */}

                  <div className="border-t border-[#eee9df] bg-[#f7f5f0] p-6 sm:p-7">

                    <h3 className="text-lg font-bold text-[#0e241d]">
                      {t("readyToApply")}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#5d6f68]">
                      {t("applyDescription")}
                    </p>

                    <div className="mt-6 flex flex-col gap-3">

                      <Link
                        to="/contact"
                        className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0e241d] px-5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#1a3a30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a017]"
                      >

                        <PhoneCall size={13} />

                        {t("contactUs")}

                      </Link>

                      <Link
                        to="/contact"
                        className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#d9d2c4] bg-white px-5 text-xs font-bold uppercase tracking-wider text-[#0e241d] transition-colors hover:border-[#0e241d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a017]"
                      >

                        {t("becomeMember")}

                        <ArrowUpRight
                          size={13}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />

                      </Link>

                    </div>

                  </div>

                </div>

              </ScrollReveal>

            </aside>

          </div>

        </Container>

      </main>

    </div>
  );
}
