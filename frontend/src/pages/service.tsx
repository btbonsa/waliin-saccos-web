
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

import { getServices } from "../data/services";
import banner1 from "../assets/banner1.png";

import PageHero from "../components/ui/page-hero";
import Container from "../components/ui/container";
import ScrollReveal from "../components/ui/ScrollReveal";
import { useLang } from "../context/LanguageContext";
import SEO from "../components/seo";

export default function ServicesPage() {
  const { lang, t } = useLang();
  const services = getServices(lang);

  return (
    <div className="min-h-screen bg-white text-[#0e241d]">

      {/* SEO */}

      <SEO
        title="Savings & Loan Products"
        description="Explore Waliin SACCO Ltd savings and loan products in Holeta, Ethiopia — personal, social, business, housing, vehicle, and salary-based credit with clear terms."
        path="/services"
      />

      {/* PAGE HERO */}

      <PageHero
        eyebrow={t("whatWeOffer")}
        title={t("servicesTitle")}
        description={t("servicesDescription")}
        image={banner1}
      />

      {/* SERVICES SECTION */}

      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">

        {/* Decorative Background */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#d4a017]/[0.035] blur-3xl"
        />

        <Container>

          {/* SECTION INTRODUCTION */}

          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">

           

              <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#0e241d] sm:text-4xl lg:text-5xl">
                {t("savingsLoanProducts")}
              </h2>


              <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#5d6f68] sm:text-base sm:leading-8">
                {t("servicesIntro")}
              </p>

            </div>
          </ScrollReveal>

          {/* SERVICE CARDS */}

          <div className="mt-14 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 xl:grid-cols-4">

            {services.map((service, i) => {
              const Icon = service.icon;

              return (
                <ScrollReveal
                  key={service.id}
                  delay={(i % 4) * 0.06}
                  className="h-full"
                >

                  <Link
                    to={`/services/${service.id}`}
                    aria-label={`${service.title} - ${t("learnMore")}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e6e0d6] bg-white shadow-[0_4px_20px_rgba(14,36,29,0.025)] outline-none transition-all duration-500 hover:-translate-y-2 hover:border-[#d4a017]/50 hover:shadow-[0_24px_50px_-20px_rgba(14,36,29,0.16)] focus-visible:ring-2 focus-visible:ring-[#d4a017] focus-visible:ring-offset-4"
                  >

                    {/* CARD IMAGE */}

                    <div className="relative aspect-[16/10] overflow-hidden bg-[#f7f5f0]">

                      {service.image ? (
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#0e241d]">

                          <Icon
                            size={32}
                            strokeWidth={1.4}
                            className="text-[#d4a017]/60"
                            aria-hidden="true"
                          />

                        </div>
                      )}

                      {/* IMAGE OVERLAY */}

                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e241d]/50 via-transparent to-[#0e241d]/10" />

                      {/* SMALL ICON - TOP LEFT */}

                      <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 bg-white/90 text-[#0e241d] shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#eab308] group-hover:to-[#d4a017] group-hover:text-white">

                        <Icon
                          className="h-4 w-4"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />

                      </div>

                      {/* NUMBER - TOP RIGHT */}

                      <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#0e241d]/40 text-[10px] font-bold tabular-nums text-white backdrop-blur-md">
                        {String(i + 1).padStart(2, "0")}
                      </div>

                      {/* SUBTITLE */}

                      {service.subtitle && (
                        <div className="absolute bottom-4 left-4">

                          <span className="rounded-full border border-white/20 bg-[#0e241d]/40 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                            {service.subtitle}
                          </span>

                        </div>
                      )}

                    </div>

                    {/* CARD CONTENT */}

                    <div className="flex flex-1 flex-col px-6 pb-6 pt-6">

                      {/* TITLE */}

                      <h3 className="text-lg font-bold leading-snug tracking-tight text-[#0e241d] transition-colors duration-300 group-hover:text-[#d4a017]">
                        {service.title}
                      </h3>

                      {/* DESCRIPTION */}

                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#5d6f68]">
                        {service.description}
                      </p>

                      {/* DIVIDER */}

                      <div className="my-5 h-px w-full bg-[#e6e0d6]" />

                      {/* INTEREST RATE + LEARN MORE */}

                      <div className="mt-auto flex items-center justify-between gap-3">

                        <div className="min-w-0">

                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#5d6f68]">
                            {t("interestRate")}
                          </p>

                          <p className="mt-1 text-sm font-extrabold tabular-nums text-[#0e241d]">
                            {service.interestRate}
                          </p>

                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0e241d]/5 px-3.5 py-2 text-[11px] font-bold text-[#d4a017] transition-all duration-300 group-hover:bg-[#0e241d] group-hover:text-white">

                          {t("learnMore")}

                          <ArrowUpRight
                            size={14}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />

                        </span>

                      </div>

                    </div>

                    {/* BOTTOM ACCENT */}

                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#eab308] to-[#d4a017] transition-all duration-500 group-hover:w-full" />

                  </Link>

                </ScrollReveal>
              );
            })}

          </div>

          {/* BOTTOM CALL TO ACTION */}

          <ScrollReveal delay={0.15}>

            <div className="relative mt-20 overflow-hidden rounded-3xl bg-[#0e241d] px-6 py-12 text-center sm:px-12 sm:py-14">

              {/* DECORATIVE GLOW */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#d4a017]/10 blur-3xl"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-[#eab308]/10 blur-3xl"
              />

              <div className="relative z-10 mx-auto max-w-2xl">

                {/* SMALL CTA ICON */}

                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-[#d4a017]/30 bg-[#d4a017]/10 text-[#eab308]">
                  <Sparkles size={17} />
                </div>

                {/* CTA HEADING */}

                <h3 className="mt-6 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {t("unsureProduct")}
                </h3>

                {/* CTA DESCRIPTION */}

                <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/65">
                  {t("servicesIntro")}
                </p>

                {/* CTA BUTTON */}

                <Link
                  to="/contact"
                  className="group mt-7 inline-flex h-12 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#eab308] to-[#d4a017] px-8 text-xs font-extrabold uppercase tracking-wider text-[#0e241d] shadow-lg shadow-[#d4a017]/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#d4a017]/20"
                >

                  {t("talkToUs")}

                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />

                </Link>

              </div>

            </div>

          </ScrollReveal>

        </Container>

      </section>

    </div>
  );
}
