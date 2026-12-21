import type { NextConfig } from "next";

// O portal geral usa as mesmas páginas das empresas, com a "empresa" sintaema.
// Os endereços dele não têm prefixo: /noticias é servido por /sintaema/noticias.
const GENERAL = "sintaema";
const generalPaths = [
  "historia",
  "sobre",
  "noticias",
  "agenda",
  "juridico",
  "filie-se",
  "contato",
  "busca",
  "diretoria",
  "convenios",
  "pdf",
];

const nextConfig: NextConfig = {
  // Geração de PDF roda no Node, fora do bundle.
  serverExternalPackages: ["@react-pdf/renderer", "sharp"],
  // Os PDFs leem do disco as fontes (src/pdf/fonts) e as fotos (public/).
  // A Vercel só leva para a função os arquivos importados no código, então
  // esses precisam ser incluídos aqui, senão todo PDF dá erro 500.
  outputFileTracingIncludes: {
    "/[empresa]/pdf/[...doc]": [
      "./src/pdf/fonts/*.woff",
      "./public/historia/**/*.{jpg,jpeg,png,webp}",
      "./public/images/**/*",
      "./public/empresas/**/*",
    ],
  },
  // Envio de imagens das matérias pelo painel (os documentos do acervo usam rota própria).
  experimental: {
    serverActions: { bodySizeLimit: "12mb" },
  },
  async redirects() {
    return [
      // Quem digitar /sintaema/... vai para o endereço limpo do portal geral.
      { source: `/${GENERAL}`, destination: "/", permanent: true },
      { source: `/${GENERAL}/:path*`, destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: `/${GENERAL}` },
        ...generalPaths.flatMap((path) => [
          { source: `/${path}`, destination: `/${GENERAL}/${path}` },
          { source: `/${path}/:rest*`, destination: `/${GENERAL}/${path}/:rest*` },
        ]),
      ],
      fallback: [],
    };
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
