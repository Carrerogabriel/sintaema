import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { isGeneral } from "@/data/companies";
import { site } from "@/data/content";
import { board, boardTerm, type Director } from "@/data/diretoria";
import { resolveCompany, type CompanyParams } from "@/lib/company";

export const metadata = { title: "Diretoria" };

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

function DirectorCard({ director, highlight }: { director: Director; highlight?: boolean }) {
  return (
    <article className={`card card-hover flex h-full flex-col items-center p-6 text-center ${highlight ? "ring-2 ring-brand-green" : ""}`}>
      <span className="relative grid h-28 w-28 place-items-center overflow-hidden rounded-full bg-brand-navy font-display text-3xl font-semibold text-white">
        {director.photo ? (
          <Image src={director.photo} alt={`Foto de ${director.name}`} fill className="object-cover" sizes="112px" />
        ) : (
          <span aria-hidden="true">{initials(director.name)}</span>
        )}
      </span>
      <h3 className="mt-5 font-display text-xl font-semibold uppercase text-brand-navy">{director.name}</h3>
      <p className="mt-1 text-sm font-semibold text-brand-green">{director.role}</p>
      {director.email || director.phone ? (
        <div className="mt-4 grid gap-1.5 text-sm">
          {director.email ? (
            <a href={`mailto:${director.email}`} className="inline-flex items-center justify-center gap-2 break-all text-brand-blue hover:underline">
              <Icon name="mail" className="h-4 w-4 shrink-0" />
              {director.email}
            </a>
          ) : null}
          {director.phone ? (
            <a href={`tel:${director.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center justify-center gap-2 text-brand-blue hover:underline">
              <Icon name="phone" className="h-4 w-4 shrink-0" />
              {director.phone}
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export default async function BoardPage({ params }: CompanyParams) {
  const { company, base } = await resolveCompany(params);
  const general = isGeneral(company);
  const responsible = general ? [] : board.filter((d) => d.companies?.includes(company.slug));
  const others = board.filter((d) => !responsible.includes(d));

  return (
    <>
      <PageHero
        eyebrow="Quem somos"
        title="Diretoria"
        description={`A direção do ${site.name}${boardTerm ? `, ${boardTerm.toLowerCase()}` : ""}: trabalhadoras e trabalhadores eleitos pela categoria para conduzir o sindicato.`}
        crumbs={[{ label: "Diretoria" }]}
        base={base}
      />

      <div className="container-site">
        {board.length === 0 ? (
          <Reveal variant="scale">
            <section className="card mx-auto max-w-2xl p-8 text-center sm:p-12">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-sand text-brand-blue">
                <Icon name="users" className="h-7 w-7" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold uppercase text-brand-navy">
                Em breve
              </h2>
              <p className="mt-3 text-slate-600">
                A composição da diretoria será publicada aqui. Enquanto isso, fale com a
                secretaria do sindicato.
              </p>
              <Link href={`${base}/contato`} className="btn-primary mt-6">
                Fale conosco
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </section>
          </Reveal>
        ) : (
          <>
            {responsible.length > 0 ? (
              <section className="mb-14">
                <Reveal className="mb-6">
                  <p className="eyebrow text-brand-green">{company.name}</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold uppercase text-brand-navy">
                    Diretoria responsável pela sua base
                  </h2>
                </Reveal>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {responsible.map((director, index) => (
                    <Reveal key={director.name} delay={index * 80}>
                      <DirectorCard director={director} highlight />
                    </Reveal>
                  ))}
                </div>
              </section>
            ) : null}
            {others.length > 0 ? (
              <section>
                {responsible.length > 0 ? (
                  <Reveal className="mb-6">
                    <h2 className="font-display text-3xl font-semibold uppercase text-brand-navy">Toda a diretoria</h2>
                  </Reveal>
                ) : null}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {others.map((director, index) => (
                    <Reveal key={director.name} delay={(index % 4) * 80}>
                      <DirectorCard director={director} />
                    </Reveal>
                  ))}
                </div>
              </section>
            ) : null}
          </>
        )}
      </div>
    </>
  );
}
