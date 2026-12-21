import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { agreements } from "@/data/convenios";
import { resolveCompany, type CompanyParams } from "@/lib/company";

export const metadata = { title: "Convênios" };

export default async function AgreementsPage({ params }: CompanyParams) {
  const { base } = await resolveCompany(params);
  const groups = [...new Set(agreements.map((item) => item.category))].map((category) => ({
    category,
    items: agreements.filter((item) => item.category === category),
  }));

  return (
    <>
      <PageHero
        eyebrow="Para filiados"
        title="Convênios"
        description="Benefícios e descontos negociados pelo sindicato para quem é filiado ao SINTAEMA-SC."
        crumbs={[{ label: "Convênios" }]}
        base={base}
      />

      <div className="container-site">
        {groups.length === 0 ? (
          <Reveal variant="scale">
            <section className="card mx-auto max-w-2xl p-8 text-center sm:p-12">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-sand text-brand-blue">
                <Icon name="gift" className="h-7 w-7" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold uppercase text-brand-navy">Em breve</h2>
              <p className="mt-3 text-slate-600">
                A lista de convênios será publicada aqui. Para saber os benefícios vigentes, fale
                com a secretaria do sindicato.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href={`${base}/filie-se`} className="btn-primary">
                  <Icon name="heart" className="h-4 w-4" />
                  Filie-se
                </Link>
                <Link href={`${base}/contato`} className="btn-secondary">
                  Fale conosco
                </Link>
              </div>
            </section>
          </Reveal>
        ) : (
          <div className="grid gap-14">
            {groups.map((group) => (
              <section key={group.category}>
                <Reveal className="mb-6">
                  <h2 className="font-display text-3xl font-semibold uppercase text-brand-navy">{group.category}</h2>
                </Reveal>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((item, index) => (
                    <Reveal key={item.name} delay={(index % 3) * 80}>
                      <article className="card card-hover flex h-full flex-col p-6">
                        <h3 className="font-display text-xl font-semibold uppercase text-brand-navy">{item.name}</h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{item.benefit}</p>
                        {item.contact ? <p className="mt-4 text-sm font-semibold text-brand-ink">{item.contact}</p> : null}
                        {item.link?.startsWith("https://") ? (
                          <a href={item.link} target="_blank" rel="noreferrer" className="link-arrow mt-4">
                            Site do parceiro
                            <Icon name="external" className="h-4 w-4" />
                          </a>
                        ) : null}
                      </article>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
