import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Target, Eye } from "lucide-react";
import Container from "../components/ui/container";
import ScrollReveal from "../components/ui/ScrollReveal";
import hailuImage from "../assets/hailu.png";
import BirhanuImage from "../assets/Birahanu.png";
import members1Image from "../assets/members.png";
import members2Image from "../assets/members1.png";
import members3Image from "../assets/members2.png";
import members4Image from "../assets/members0.png"
import members5Image from "../assets/member1.png"
import { useLang } from "../context/LanguageContext";
import SEO from "../components/seo";
import bannerImage from "../assets/banner.png";

const memberPhotos = [members1Image, members2Image, members3Image, members4Image, members5Image];

const leadership = [
  { name: "Hailu Delesa", roleKey: "leadershipRole1" as const, image: hailuImage },
  { name: "Birhanu Tolesa", roleKey: "leadershipRole2" as const, image: BirhanuImage },
];

const EYEBROW = "inline-block rounded-full bg-[#0e241d]/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#0e241d]";
const H2 = "mt-4 text-3xl font-bold tracking-tight text-[#0e241d] sm:text-4xl";
const SUB = "mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5d6f68]";

export default function About() {
  const { t } = useLang();
  const { hash } = useLocation();

  const coreValues = [
    { value: t("coreValueEquality"), desc: t("coreValueEqualityDesc") },
    { value: t("coreValueSolidarity"), desc: t("coreValueSolidarityDesc") },
    { value: t("coreValueSelfHelp"), desc: t("coreValueSelfHelpDesc") },
    { value: t("coreValueSelfResponsibility"), desc: t("coreValueSelfResponsibilityDesc") },
    { value: t("coreValueDemocracy"), desc: t("coreValueDemocracyDesc") },
  ];

  const ethicalValues = [
    t("ethicalHonesty"),
    t("ethicalTransparency"),
    t("ethicalAccountability"),
    t("ethicalParticipation"),
    t("ethicalSocialResponsibility"),
    t("ethicalConsideration"),
  ];

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.replace("#", ""));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
  }, [hash]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <SEO
        title="About Us"
        description="Learn about Waliin SACCO Ltd — a member-owned savings and credit cooperative in Holeta, Ethiopia. Our mission, vision, values, leadership, and founding members."
        path="/about"
      />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[#0e241d]">
        <img
          src={bannerImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <Container className="relative py-24 text-center sm:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4a017]">
            {t("ourStory")}
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {t("aboutTitle")}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
            {t("aboutDescription")}
          </p>

          <nav className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-white/80">
            {[
              { id: "mission", label: t("missionAndVisionTitle") },
              { id: "values", label: t("whatWeStandFor") },
              { id: "leadership", label: t("leadershipTitle") },
              { id: "founding-members", label: t("foundingMembersTitle") },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="border-b border-transparent pb-0.5 transition-colors hover:border-[#d4a017] hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </Container>
      </section>

      {/* ── Mission & Vision ─────────────────────────────────────── */}
      <section id="mission" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <Container>
          <ScrollReveal>
            <div className="text-center">
              <span className={EYEBROW}>{t("purpose")}</span>
              <h2 className={H2}>{t("missionAndVisionTitle")}</h2>
            </div>
          </ScrollReveal>

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {[
              {
                icon: Target,
                title: t("missionVisionVisionTitle"),
                description: t("missionVisionVisionDescription"),
              },
              {
                icon: Eye,
                title: t("missionVisionMissionTitle"),
                description: t("missionVisionMissionDescription"),
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-[#e6e0d6] bg-[#f7f5f0] p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e241d]">
                    <item.icon className="h-5 w-5 text-[#d4a017]" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0e241d]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5d6f68]">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Values ───────────────────────────────────────────────── */}
      <section id="values" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <Container>
          <ScrollReveal>
            <div className="text-center">
              <span className={EYEBROW}>{t("whatWeStandFor")}</span>
              <h2 className={H2}>{t("coreEthicalValuesTitle")}</h2>
              <p className={SUB}>{t("coreValuesDescription")}</p>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((v, i) => (
              <ScrollReveal key={v.value} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-[#eadfc4] bg-gradient-to-br from-[#fffdf4] via-[#fbf3df] to-[#f3e7c8] p-6 shadow-sm">
                  <span className="mb-4 block h-1.5 w-12 rounded-full bg-gradient-to-r from-[#b8860b] via-[#d4a017] to-[#eab308]" />
                  <h3 className="text-base font-bold text-[#0e241d]">{v.value}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5d6f68]">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.1}>
            <div className="mt-14 border-t border-[#e6e0d6] pt-10">
              <h3 className="text-center text-lg font-bold text-[#0e241d]">{t("ethicalValues")}</h3>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {ethicalValues.map((v) => (
                  <div
                    key={v}
                    className="rounded-xl border border-[#eadfc4] bg-gradient-to-br from-[#fffdf4] to-[#f6ecd2] px-3 py-4 text-center"
                  >
                    <span className="mx-auto mb-2 block h-1 w-6 rounded-full bg-gradient-to-r from-[#d4a017] to-[#eab308]" />
                    <p className="text-xs font-semibold leading-snug text-[#0e241d]">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* ── Leadership ───────────────────────────────────────────── */}
      <section id="leadership" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <Container>
          <ScrollReveal>
            <div className="text-center">
              <span className={EYEBROW}>{t("leadershipTitle")}</span>
              <p className={SUB}>{t("leadershipDescription")}</p>
            </div>
          </ScrollReveal>

          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
            {leadership.map((person, i) => (
              <ScrollReveal key={person.name} delay={i * 0.1}>
                <div className="flex flex-col items-center rounded-2xl border border-[#e6e0d6] bg-[#f7f5f0] px-6 py-10 text-center">
                  <img
                    src={person.image}
                    alt={person.name}
                    loading="lazy"
                    className="h-28 w-28 rounded-2xl object-cover ring-2 ring-[#d4a017]/40"
                  />
                  <h3 className="mt-5 text-lg font-bold text-[#0e241d]">{person.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#d4a017]">
                    {t(person.roleKey)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Founding Members ─────────────────────────────────────── */}
      <section id="founding-members" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <Container>
          <ScrollReveal>
            <div className="text-center">
              <span className={EYEBROW}>{t("foundingMembersEyebrow")}</span>
              <h2 className={H2}>{t("foundingMembersTitle")}</h2>
              <p className={SUB}>{t("foundingMembersDescription")}</p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {memberPhotos.slice(0, 4).map((src, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-[#e6e0d6]">
                  <img
                    src={src}
                    alt={`Founding member ${i + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 pt-8">
                    <span className="inline-block rounded-full bg-gradient-to-r from-[#d4a017]/70 to-[#eab308]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
                      {t("foundingMemberBadge")}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {memberPhotos.slice(4).length > 0 && (
            <ScrollReveal delay={0.1}>
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#e6e0d6] bg-white md:grid md:grid-cols-[minmax(0,280px)_1fr]">
                {memberPhotos.slice(4).map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt="Committee"
                    loading="lazy"
                    className="h-56 w-full object-cover md:h-full"
                  />
                ))}
                <div className="flex flex-col justify-center p-6 sm:p-8">
                  <span className="w-fit rounded-full bg-[#0e241d]/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#0e241d]">
                    {t("committeeBadge")}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-[#0e241d]">{t("committeeTitle")}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5d6f68]">
                    {t("committeeDescription")}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          )}
        </Container>
      </section>
    </div>
  );
}
