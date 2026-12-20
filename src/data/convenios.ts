/**
 * Convênios e benefícios para filiados, exibidos em /convenios.
 *
 * Preencha com os convênios vigentes (dados enviados pelo sindicato).
 * `category` agrupa os cartões na página (ex.: "Saúde", "Educação", "Lazer").
 * Enquanto a lista estiver vazia, a página mostra um aviso de "em breve".
 */
export type Agreement = {
  name: string;
  category: string;
  benefit: string;
  /** Telefone, endereço ou outra forma de acesso. */
  contact?: string;
  /** Endereço https do parceiro. */
  link?: string;
};

export const agreements: Agreement[] = [];
