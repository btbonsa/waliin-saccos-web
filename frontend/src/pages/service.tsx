import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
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
    <div className="bg-white">
      <SEO
        title="Savings & Loan Products"
        description="Explore Waliin SACCO Ltd savings and loan products in Holeta, Ethiopia — personal, social, business, housing, vehicle, and salary-based credit with clear terms."
        path="/services"
      />
      <PageHero
        eyebrow={t("whatWeOffer")}
        title={t("servicesTitle")}
        description={t("servicesDescription")}
        image={banner1}
      />

      <section className="py-16 sm:py-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-[#0e241d]/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#0e241d]">
                {t("whatWeOffer")}
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#0e241d] sm:text-4xl">
                {t("savingsLoanProducts")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5d6f68] sm:text-base">
                {t("servicesIntro")}
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <ScrollReveal key={service.id} delay={(i % 4) * 0.06} className="h-full">
                  <Link
                    to={`/services/${service.id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e6e0d6] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a017]/50 hover:shadow-lg hover:shadow-[#0e241d]/5"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden bg-[#f7f5f0]">
                      {service.image ? (
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 bg-[#0e241d]" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0e241d]/30 to-transparent" />
                    </div>

                    {/* Icon badge — overlaps image and body */}
                    <div className="relative z-10 -mt-5 px-6">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#eab308] to-[#d4a017] shadow-md ring-4 ring-white">
                        <Icon className="h-5 w-5 text-white" strokeWidth={1.75} />
                      </div>
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#d4a017]">
                        {service.subtitle}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#0e241d]">
                        {service.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5d6f68]">
                        {service.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-4">
                        <span className="text-xs font-semibold text-[#0e241d]">
                          {service.interestRate}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#d4a017] transition-transform duration-200 group-hover:translate-x-0.5">
                          {t("learnMore")}
                          <ArrowUpRight size={13} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <ScrollReveal delay={0.15}>
            <div className="mt-16 flex flex-col items-center gap-3 text-center">
              <p className="text-sm text-[#5d6f68]">{t("unsureProduct")}</p>
              <Link
                to="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0e241d] px-7 text-sm font-bold text-white transition-colors hover:bg-[#1a3a30]"
              >
                {t("talkToUs")}
                <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
