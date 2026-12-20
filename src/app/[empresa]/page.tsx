import Image from "next/image";
import Link from "next/link";
import { CompanyLogo } from "@/components/CompanyLogo";
import { CountUp } from "@/components/CountUp";
import { Icon, type IconName } from "@/components/Icon";
import { NewsCard } from "@/components/NewsCard";
import { Reveal } from "@/components/Reveal";
import { Sidebar } from "@/components/Sidebar";
import { Bubbles, Caustics, DropRipples, MovingWave, Ocean, UnderwaterScene } from "@/components/water/WaterFx";
import { WaterJourney } from "@/components/water/WaterJourney";
import { companies, isGeneral } from "@/data/companies";
import { bulletinsFor, postsFor, site } from "@/data/content";
import { resolveCompany, type CompanyParams } from "@/lib/company";
import { categoryStyles, formatDate } from "@/lib/format";


// Lê o banco (editado pelo painel): renderiza a cada acesso.
export const dynamic = "force-dynamic";

const stats = [
  { value: 1977, label: "Ano de fundação", suffix: "" },
  { value: new Date().getFullYear() - 1977, label: "Anos de luta", suffix: "" },
  { value: 20, label: "Pontos no plano de lutas", suffix: "" },
  { value: 1, label: "Contribuição sobre o salário fixo", suffix: "%" },
];

type Service = { icon: IconName; title: string; text: string; path: string };

/** Atalhos do portal geral: quem é o sindicato e os serviços abertos a todos. */
const generalServices: Service[] = [
  {
    icon: "users",
    title: "Diretoria",
    text: "Quem conduz o SINTAEMA-SC e como falar com a direção.",
    path: "/diretoria",
  },
  {
    icon: "scale",
    title: "Assessoria jurídica",
    text: "Plantão com advogados para questões trabalhistas e previdenciárias.",
    path: "/juridico",
  },
  {
    icon: "gift",
    title: "Convênios",
    text: "Benefícios e descontos para quem é filiado ao sindicato.",
    path: "/convenios",
  },
  {
    icon: "heart",
    title: "Filiação",
    text: "Organização, informação e defesa coletiva da categoria.",
    path: "/filie-se",
  },
];

const services: Service[] = [
  {
    icon: "scale",
    title: "Assessoria jurídica",
    text: "Plantão com advogados para questões trabalhistas e previdenciárias.",
    path: "/juridico",
  },
  {
    icon: "users",
    title: "Filiação",
    text: "Organização, informação e defesa coletiva da categoria.",
    path: "/filie-se",
  },
  {
    icon: "megaphone",
    title: "Campanhas",
    text: "Mobilização em defesa do saneamento público e dos direitos.",
    path: "/noticias?categoria=Lutas",
  },
  {
    icon: "calendar",
    title: "Agenda",
    text: "Assembleias, atos e atividades da categoria.",
    path: "/agenda",
  },
];

export default async function CompanyHomePage({ params }: CompanyParams) {
  const { company, base } = await resolveCompany(params);
  const general = isGeneral(company);
  const posts = postsFor(company.slug);
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const others = posts.filter((post) => post.slug !== featured?.slug);
  const headlines = others.slice(0, 2);
  // Grade de duas colunas: número par de cartões para não sobrar um sozinho.
  const latest = others.slice(0, Math.min(6, others.length - (others.length % 2)) || others.length);
  const bulletins = bulletinsFor(company.slug);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-brand-navy-dark text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/natureza.jpg"
            alt=""
            fill
            priority
            className="animate-ken-burns object-cover opacity-45"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-dark via-brand-navy-dark/85 to-brand-navy/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark via-transparent to-brand-blue/20" />
          <UnderwaterScene bubbles={16} seed={5} />
          <DropRipples count={4} seed={9} className="left-1/2" />
        </div>

        <div className="container-site grid gap-10 pb-36 pt-10 sm:pt-14 md:pb-48 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:pt-20">
          <div>
            {general ? (
              <p className="eyebrow animate-fade-up text-brand-cyan">
                Sindicato dos Trabalhadores em Água, Esgoto e Meio Ambiente de SC
              </p>
            ) : (
              <div className="flex animate-fade-up flex-wrap items-center gap-4">
                <CompanyLogo company={company} size="md" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-sky-200/90">
                  SINTAEMA-SC
                  <br />
                  <span className="text-brand-cyan">na {company.name}</span>
                </span>
              </div>
            )}
            <h1 className="mt-7 animate-fade-up font-display text-[2.1rem] font-semibold uppercase leading-[1.05] tracking-tight [animation-delay:100ms] sm:text-5xl xl:text-6xl">
              {company.tagline}
            </h1>
            <p className="mt-5 max-w-2xl animate-fade-up text-base leading-relaxed text-sky-100/90 [animation-delay:200ms] md:text-lg">
              {company.description}
            </p>
            <div className="mt-8 flex animate-fade-up flex-wrap gap-3 [animation-delay:300ms]">
              {general ? (
                <>
                  <Link href="/historia" className="btn-primary">
                    Conheça o Sintaema
                    <Icon name="arrowRight" className="h-4 w-4" />
                  </Link>
                  <Link href="/empresas" className="btn-ghost">
                    <Icon name="building" className="h-4 w-4" />
                    Sua empresa
                  </Link>
                </>
              ) : (
                <>
                  <Link href={`${base}/filie-se`} className="btn-primary">
                    <Icon name="heart" className="h-4 w-4" />
                    Filie-se
                  </Link>
                  <Link href={`${base}/noticias`} className="btn-ghost">
                    Notícias da categoria
                  </Link>
                </>
              )}
            </div>
          </div>

          {featured ? (
            <div className="grid gap-3">
              <Link
                href={`${base}/noticias/${featured.slug}`}
                className="group animate-fade-up overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md transition duration-500 [animation-delay:350ms] hover:border-white/25 hover:bg-white/10"
              >
                <div className="relative aspect-[16/8] overflow-hidden">
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 480px, 100vw"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-brand-green px-3 py-1 text-[11px] font-bold uppercase tracking-wide">
                    <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" />
                    Destaque
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs text-sky-200/80">{formatDate(featured.date)}</p>
                  <p className="mt-1 line-clamp-3 font-display text-xl font-medium leading-snug transition group-hover:text-brand-cyan">
                    {featured.title}
                  </p>
                </div>
              </Link>
              {headlines.map((post, index) => (
                <Link
                  key={post.slug}
                  href={`${base}/noticias/${post.slug}`}
                  className="group hidden animate-fade-up items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition duration-300 hover:border-white/25 hover:bg-white/10 md:flex"
                  style={{ animationDelay: `${450 + index * 90}ms` }}
                >
                  <span
                    className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${categoryStyles[post.category]}`}
                  >
                    {post.category}
                  </span>
                  <span className="line-clamp-2 font-semibold leading-snug transition group-hover:text-brand-cyan">
                    {post.title}
                  </span>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
        <Ocean />
      </section>

      {/* STATS */}
      <section className="container-site relative z-10 -mt-14 md:-mt-20">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 90}>
              <div className="card card-hover relative h-full overflow-hidden p-5 text-center sm:p-6">
                <span className="tank-fill absolute inset-x-0 bottom-0 h-[38%]" aria-hidden="true">
                  <MovingWave fill="rgb(var(--c-highlight) / 0.14)" variant="b" className="!bottom-auto top-0 h-8 animate-wave-slow" />
                  <MovingWave fill="rgb(var(--c-secondary) / 0.12)" className="!bottom-auto top-1.5 h-8 animate-wave [animation-duration:9s]" />
                  <span className="absolute inset-x-0 bottom-0 top-7 bg-brand-blue/[0.12]" />
                </span>
                <p className="relative font-display text-4xl font-semibold text-brand-navy sm:text-5xl">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="relative mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SUA EMPRESA (portal geral) */}
      {general ? (
        <section className="container-site mt-16 md:mt-20">
          <Reveal variant="scale">
            <div className="card grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
              <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-gradient-to-br from-brand-navy to-brand-blue p-7 text-white sm:p-10">
                <div className="absolute -right-16 -top-16 h-56 w-56 animate-float rounded-full bg-white/10" aria-hidden="true" />
                <Bubbles count={10} seed={17} rise="520px" />
                <MovingWave fill="rgb(255 255 255 / 0.08)" className="h-16 animate-wave-slow" />
                <div className="relative">
                  <p className="eyebrow text-brand-cyan">Sua empresa</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold uppercase leading-tight sm:text-4xl">
                    Informação da sua base
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-sky-100">
                    Trabalha no saneamento catarinense? Escolha a sua empresa para ver as notícias,
                    a agenda e os informativos da sua base.
                  </p>
                </div>
                <Link
                  href="/empresas"
                  className="group relative inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-white"
                >
                  Ver todas as empresas
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <ul className="grid grid-cols-2 gap-3 p-6 sm:grid-cols-4 sm:p-8">
                {companies.map((item, index) => (
                  <Reveal as="li" key={item.slug} delay={index * 60}>
                    <Link
                      href={`/${item.slug}`}
                      className="group flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-brand-sand/60 p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-card-hover"
                    >
                      <CompanyLogo company={item} size="sm" />
                      <span className="text-xs font-semibold leading-snug text-brand-navy">{item.name}</span>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>
      ) : null}

      {/* ABOUT THE COMPANY */}
      {general ? null : (
        <section className="container-site mt-16 md:mt-20">
          <Reveal variant="scale">
            <div className="card grid overflow-hidden lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
              <div className="relative flex flex-col justify-between gap-8 overflow-hidden bg-gradient-to-br from-brand-navy to-brand-blue p-7 text-white sm:p-10">
                <div className="absolute -right-16 -top-16 h-56 w-56 animate-float rounded-full bg-white/10" aria-hidden="true" />
                <Bubbles count={10} seed={17} rise="520px" />
                <MovingWave fill="rgb(255 255 255 / 0.08)" className="h-16 animate-wave-slow" />
                <MovingWave fill="rgb(255 255 255 / 0.08)" variant="b" className="h-12 animate-wave [animation-duration:10s]" />
                <div className="relative">
                  <p className="eyebrow text-brand-cyan">A empresa</p>
                  <h2 className="mt-3 font-display text-3xl font-semibold uppercase leading-tight sm:text-4xl">
                    {company.fullName}
                  </h2>
                  <p className="mt-3 inline-flex items-center gap-2 text-sm text-sky-100">
                    <Icon name="pin" className="h-4 w-4" />
                    {company.region}
                  </p>
                </div>
                <Link
                  href="/empresas"
                  className="group relative inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/90 transition hover:text-white"
                >
                  <Icon name="arrowLeft" className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  Escolher outra empresa
                </Link>
              </div>
              <div className="p-7 sm:p-10">
                <p className="eyebrow text-brand-green">O que o sindicato faz por você</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {company.highlights.map((item, index) => (
                    <Reveal as="li" key={item} delay={index * 80} className="flex gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-green-light text-brand-green-dark">
                        <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
                      </span>
                      <span className="text-sm leading-relaxed text-slate-700">{item}</span>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* NEWS + SIDEBAR */}
      <section className="container-site mt-16 grid gap-10 md:mt-20 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-brand-green">Comunicação</p>
              <h2 className="mt-2 font-display text-3xl font-semibold uppercase text-brand-navy md:text-4xl">
                Últimas notícias
              </h2>
            </div>
            <Link href={`${base}/noticias`} className="link-arrow">
              Ver todas
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            {latest.map((post, index) => (
              <Reveal key={post.slug} delay={(index % 2) * 100}>
                <NewsCard post={post} base={base} />
              </Reveal>
            ))}
          </div>
        </div>
        <Sidebar company={company} />
      </section>

      {/* CAMINHO DA ÁGUA */}
      <div className="mt-20 md:mt-28">
        <WaterJourney where={general ? "em Santa Catarina" : `na ${company.name}`} />
      </div>

      {/* SERVICES */}
      <section className="relative overflow-hidden bg-white pb-16 pt-4 md:pb-24">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center text-brand-green">Como atuamos</p>
            <h2 className="mt-2 font-display text-3xl font-semibold uppercase text-brand-navy md:text-4xl">
              O sindicato ao seu lado
            </h2>
            <p className="mt-3 text-slate-600">
              {general
                ? "Do plantão jurídico às mobilizações, o SINTAEMA organiza quem faz o saneamento funcionar em Santa Catarina."
                : `Do plantão jurídico às mobilizações, o SINTAEMA organiza a categoria da ${company.name} em defesa dos seus direitos.`}
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(general ? generalServices : services).map((service, index) => (
              <Reveal key={service.title} delay={index * 90}>
                <Link
                  href={`${base}${service.path}`}
                  className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-brand-sand/60 p-6 transition duration-500 hover:-translate-y-1 hover:border-transparent hover:shadow-card-hover"
                >
                  <span
                    className="absolute inset-x-0 -bottom-16 top-0 -z-10 translate-y-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-[10%] group-focus-visible:translate-y-[10%]"
                    aria-hidden="true"
                  >
                    <MovingWave fill="rgb(var(--c-secondary) / 0.6)" variant="b" className="!bottom-auto -top-6 h-10 animate-wave [animation-duration:5s]" />
                    <MovingWave fill="rgb(var(--c-primary))" className="!bottom-auto -top-5 h-10 animate-wave [animation-direction:reverse] [animation-duration:7s]" />
                    <span className="absolute inset-x-0 bottom-0 top-[14px] bg-brand-navy" />
                  </span>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-brand-blue shadow-card transition duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 group-hover:bg-brand-green group-hover:text-white">
                    <Icon name={service.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold uppercase text-brand-navy transition group-hover:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 transition group-hover:text-sky-100">
                    {service.text}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-blue transition group-hover:text-brand-cyan">
                    Acessar
                    <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BULLETINS */}
      {bulletins.length > 0 ? (
        <section className="container-site mt-16 md:mt-24">
          <Reveal className="mb-8">
            <p className="eyebrow text-brand-green">Publicações</p>
            <h2 className="mt-2 font-display text-3xl font-semibold uppercase text-brand-navy md:text-4xl">
              Informativos
            </h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {bulletins.map((item, index) => (
              <Reveal key={item.name} delay={index * 100}>
                <article className="card card-hover group relative h-full overflow-hidden p-6">
                  <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-green to-brand-cyan transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-green-light text-brand-green-dark">
                      <Icon name="file" />
                    </span>
                    <span className="rounded-full bg-brand-sand px-3 py-1 text-xs font-semibold text-brand-blue">
                      {item.issue}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-brand-navy">{item.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
      ) : null}

      {/* SLOGAN BANNER */}
      <section className="container-site mt-16 md:mt-24">
        <Reveal variant="scale">
          <div className="relative isolate overflow-hidden rounded-3xl bg-brand-navy px-6 py-14 text-center text-white sm:px-12 md:py-20">
            <Image
              src="/images/natureza.jpg"
              alt=""
              fill
              className="-z-10 object-cover opacity-35"
              sizes="(min-width: 1280px) 1216px, 100vw"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy-dark via-brand-navy/70 to-brand-blue/40" />
            <Caustics className="-z-10" />
            <Bubbles count={12} seed={29} rise="600px" className="-z-10" />
            <DropRipples count={3} seed={13} className="-z-10" />
            <MovingWave fill="rgb(255 255 255 / 0.07)" className="-z-10 h-20 animate-wave-slow" />
            <Icon name="drop" className="mx-auto h-10 w-10 animate-float text-brand-cyan" />
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-brand-green">
              Lema da entidade
            </p>
            <p className="mx-auto mt-3 max-w-3xl font-display text-3xl font-semibold uppercase leading-tight sm:text-4xl md:text-5xl">
              {site.slogan}
            </p>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-sky-100 md:text-base">
              Desde 9 de novembro de 1977, o SINTAEMA organiza a categoria em defesa da água
              pública e dos direitos de quem faz o saneamento funcionar em Santa Catarina.
            </p>
            <Link href={`${base}/historia`} className="btn-ghost mt-8">
              Conheça nossa história
              <Icon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
