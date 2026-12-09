/** Utilitats de SEO compartides per les pàgines i el sitemap. */

/** Pàgines (claus de textos.json → "rutes") que no s'han d'indexar ni sortir al sitemap. */
export const NOINDEX_KEYS = new Set(["avisLegal", "privacitat", "cookies"]);

/** Google talla els títols a uns 60 caràcters: només afegim la marca si hi cap. */
export function titolAmbMarca(titol: string, marca: string, max = 60): string {
  const complet = `${titol} | ${marca}`;
  return complet.length <= max ? complet : titol;
}

/** Google talla les descripcions a uns 155-160 caràcters: les retallem per una paraula. */
export function retallaDescripcio(text: string, max = 158): string {
  const net = text.replace(/\s+/g, " ").trim();
  if (net.length <= max) return net;
  const tall = net.slice(0, max - 1);
  return tall.slice(0, tall.lastIndexOf(" ")).replace(/[\s,.;:–-]+$/, "") + "…";
}
