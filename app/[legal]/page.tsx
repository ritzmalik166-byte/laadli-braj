import type { Metadata } from "next";
import legal from "@/lib/legal.json";

type Params = { params: Promise<{ legal: string }> };
const pages = legal as unknown as Record<string, { title: string; blocks: [string, string][] }>;

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pages).map((p) => ({ legal: p }));
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  return { title: pages[(await params).legal].title };
}

export default async function LegalPage({ params }: Params) {
  const page = pages[(await params).legal];
  return (
    <main className="legal">
      <h1>{page.title}</h1>
      {page.blocks.map(([tag, text], i) => (tag === "h2" ? <h2 key={i}>{text}</h2> : tag === "li" ? <p key={i} className="legal-item">{text}</p> : <p key={i}>{text}</p>))}
    </main>
  );
}
