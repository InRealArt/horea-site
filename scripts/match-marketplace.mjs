// Associe chaque œuvre du site à sa fiche sur la boutique https://alsace-rebelle.com.
// Rapprochement approché sur le titre : on ne demande pas une égalité exacte.
// Entrée : data/marketplace-products.json (catalogue relevé sur la boutique). Sortie : lib/marketplace.ts.
// Lancer : pnpm marketplace:match   (--report pour voir le détail sans écrire)
import { readFileSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const products = JSON.parse(readFileSync(new URL('data/marketplace-products.json', root), 'utf8'))
const dataSrc = readFileSync(new URL('lib/data.ts', root), 'utf8')
const works = [...dataSrc.matchAll(/\{id:"([^"]+)",s:"([^"]+)",t:"([^"]+)",sub:"([^"]*)"[^}]*?(sold:1)?\}/g)].map((m) => ({
  id: m[1], s: m[2], t: m[3], sold: Boolean(m[5]),
}))

const STOP = new Set(['la', 'le', 'les', 'l', 'de', 'du', 'des', 'd', 'un', 'une', 'et', 'a', 'au', 'sous', 'sur'])
const norm = (x) => x.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const tokens = (x) => norm(x).split(' ').filter((t) => t && !STOP.has(t))

function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 0; j <= b.length; j++) d[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + Number(a[i - 1] !== b[j - 1]))
  return d[a.length][b.length]
}
// Deux mots se ressemblent s'ils sont égaux ou à une faute près (émotion / émotions).
const close = (a, b) => a === b || (Math.min(a.length, b.length) > 4 && lev(a, b) <= 1)

/** 0 à 1 : part des mots communs, avec une tolérance sur les pluriels et les accents. */
function similarity(workTitle, productTitle) {
  const a = tokens(workTitle), b = tokens(productTitle)
  if (!a.length || !b.length) return 0
  const common = a.filter((t) => b.some((u) => close(t, u))).length
  const jaccard = common / (a.length + b.length - common)
  // Un titre entièrement contenu dans l'autre (Blue / Luna Blue) compte, mais moins qu'une égalité.
  const contained = common === Math.min(a.length, b.length) ? 0.85 : 0
  const chars = 1 - lev(norm(workTitle), norm(productTitle)) / Math.max(norm(workTitle).length, norm(productTitle).length)
  return Math.max(jaccard, contained, chars)
}

const series = (name) => {
  const n = norm(name)
  if (n.includes('opera')) return 'opera'
  if (n.includes('belle strasbourgeoise')) return 'belle'
  if (n.includes('cathedrale')) return 'cathedrale'
  return null
}
const titleOf = (name) => name.split(' / ')
const AUTO = 0.9 // au-dessus : lien posé sans vérification ; entre REVIEW et AUTO : à confirmer
const REVIEW = 0.7
// Rapprochements approchés vérifiés à la main sur la fiche de la boutique (même technique et mêmes dimensions).
const CONFIRMED = new Set(['cath-bleu-h']) // Blue = Luna Blue, huile sur toile 120 × 80 cm

const result = {}
const report = []
for (const w of works) {
  if (w.sold) { report.push({ id: w.id, title: w.t, status: 'vendue : pas de lien' }); continue }
  const scored = products.map((p) => {
    const [head] = titleOf(p.name)
    let score = Math.max(similarity(w.t, head), similarity(w.t, p.name.replace(/ \/ /g, ' ')) * 0.95)
    // Le sous-titre d'un titre composé (« Chess / La dame, le cavalier et le fou ») peut aussi correspondre.
    for (const part of titleOf(w.t)) score = Math.max(score, similarity(part, head))
    if (series(p.name) && series(p.name) !== w.s) score -= 0.3
    return { p, score: Math.round(score * 100) / 100 }
  }).sort((x, y) => y.score - x.score)
  // L'œuvre originale passe avant son tirage « carré » à rapprochement voisin.
  const best = scored.filter((x) => x.score >= REVIEW)
  const top = best.filter((x) => x.score >= (best[0]?.score ?? 0) - 0.05).sort((x, y) => Number(x.p.print) - Number(y.p.print) || y.score - x.score)[0]
  if (!top) { report.push({ id: w.id, title: w.t, status: 'aucune fiche', closest: scored[0].p.name + ' (' + scored[0].score + ')' }); continue }
  result[w.id] = { url: top.p.url, product: top.p.name, score: top.score, kind: top.p.print ? 'print' : 'original', check: top.score < AUTO && !CONFIRMED.has(w.id) }
  report.push({ id: w.id, title: w.t, status: result[w.id].check ? 'à vérifier' : 'ok', product: top.p.name, score: top.score, kind: result[w.id].kind })
}

const used = {}
for (const [id, m] of Object.entries(result)) (used[m.url] ??= []).push(id)
for (const [url, ids] of Object.entries(used)) if (ids.length > 1) report.push({ status: 'doublon', url, works: ids })

if (!process.argv.includes('--report')) {
  const body = Object.entries(result).map(([id, m]) => `  "${id}": { url: ${JSON.stringify(m.url)}, product: ${JSON.stringify(m.product)}, kind: "${m.kind}", score: ${m.score}${m.check ? ', check: true' : ''} },`).join('\n')
  writeFileSync(new URL('lib/marketplace.ts', root), `// Généré par scripts/match-marketplace.mjs : ne pas modifier à la main.
// Fiche de chaque œuvre sur https://alsace-rebelle.com. kind: "print" = seul le tirage « carré » existe ; check = rapprochement à confirmer.
export type MarketLink = { url: string; product: string; kind: "original" | "print"; score: number; check?: boolean };

export const MARKET: Record<string, MarketLink> = {
${body}
};
`)
}
console.log(report.map((r) => JSON.stringify(r)).join('\n'))
