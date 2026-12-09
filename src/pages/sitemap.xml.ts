/**
 * Sitemap propi (/sitemap.xml). Es genera amb les mateixes dades que les pàgines
 * (textos.json → "rutes" i els articles del blog), de manera que els hreflang
 * coincideixen sempre amb els de cada pàgina, encara que l'adreça canviï d'idioma
 * (p. ex. /com-treballo/ ↔ /es/como-trabajo/).
 */
import type { APIRoute } from "astro";
import { LANGS, rutes, negoci, type Lang } from "../i18n";
import { getPosts, postSlug, postUrl } from "../lib/blog";
import { NOINDEX_KEYS } from "../lib/seo";

type Entrada = { loc: string; lastmod?: string; alternates?: { ca: string; es: string } };

const abs = (path: string) => negoci.url + path;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async () => {
  const entrades: Entrada[] = [];

  for (const [key, urls] of Object.entries(rutes)) {
    if (NOINDEX_KEYS.has(key)) continue;
    for (const lang of LANGS) entrades.push({ loc: urls[lang], alternates: urls });
  }

  const posts = { ca: await getPosts("ca"), es: await getPosts("es") };
  const slugs = { ca: new Set(posts.ca.map(postSlug)), es: new Set(posts.es.map(postSlug)) };
  for (const lang of LANGS) {
    const other: Lang = lang === "ca" ? "es" : "ca";
    for (const post of posts[lang]) {
      const self = postUrl(lang, postSlug(post));
      const tr = post.data.traduccio && slugs[other].has(post.data.traduccio) ? post.data.traduccio : undefined;
      entrades.push({
        loc: self,
        lastmod: post.data.data.toISOString().slice(0, 10),
        alternates: tr ? ({ [lang]: self, [other]: postUrl(other, tr) } as { ca: string; es: string }) : undefined,
      });
    }
  }

  const urls = entrades.map((e) => {
    const links = e.alternates
      ? [
          `<xhtml:link rel="alternate" hreflang="ca" href="${esc(abs(e.alternates.ca))}"/>`,
          `<xhtml:link rel="alternate" hreflang="es" href="${esc(abs(e.alternates.es))}"/>`,
          `<xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(e.alternates.ca))}"/>`,
        ].join("")
      : "";
    return `<url><loc>${esc(abs(e.loc))}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ""}${links}</url>`;
  });

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    urls.join("\n") +
    `\n</urlset>\n`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
