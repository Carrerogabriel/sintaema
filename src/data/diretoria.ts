/**
 * Diretoria do SINTAEMA-SC, exibida em /diretoria.
 *
 * Preencha com a composição atual (dados enviados pelo sindicato):
 * - `photo`: arquivo em /public (ex.: "/diretoria/maria-silva.jpg"). Sem foto, aparecem as iniciais.
 * - `companies`: slugs das empresas pelas quais o diretor responde
 *   (ver src/data/companies.ts). No espaço de cada empresa, esses diretores
 *   aparecem primeiro, como contato da base.
 * - `email` e `phone` são opcionais e aparecem como links de contato.
 *
 * Enquanto a lista estiver vazia, a página mostra um aviso de "em breve".
 */
export type Director = {
  name: string;
  role: string;
  photo?: string;
  companies?: string[];
  email?: string;
  phone?: string;
};

/** Ex.: "Gestão 2025–2028". Vazio esconde a linha. */
export const boardTerm: string = "";

export const board: Director[] = [];
