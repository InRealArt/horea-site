// Écrit lib/image-sizes.ts : largeur et hauteur réelles de chaque image locale de public/img et public/th.
// Les attributs width et height évitent les sauts de mise en page (CLS) pendant le chargement.
// À relancer quand une image change : pnpm assets:sizes
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const sizes = {}
for (const dir of ['img', 'th']) {
  for (const file of readdirSync(join(root, 'public', dir)).sort()) {
    if (!/\.(webp|png|jpe?g)$/i.test(file)) continue
    const { width, height } = await sharp(join(root, 'public', dir, file)).metadata()
    sizes[`${dir}/${file.replace(/\.[^.]+$/, '')}`] = [width, height]
  }
}
const body = Object.entries(sizes).map(([k, [w, h]]) => `  "${k}": [${w}, ${h}],`).join('\n')
mkdirSync(join(root, 'lib'), { recursive: true })
writeFileSync(
  join(root, 'lib', 'image-sizes.ts'),
  `// Fichier généré par scripts/gen-image-sizes.mjs : ne pas modifier à la main.
export const IMAGE_SIZES: Record<string, [number, number]> = {
${body}
}

/**
 * Dimensions de l'image \`dossier/nom\` (sans extension) à étaler sur une balise img : width, height et un aspect-ratio explicite.
 * Les attributs seuls ne suffisent pas à Chrome pour les images lazy : il veut aussi le ratio en CSS.
 */
export function dims(key: string): { width: number; height: number; style: { aspectRatio: string } } | undefined {
  const s = IMAGE_SIZES[key]
  return s ? { width: s[0], height: s[1], style: { aspectRatio: \`\${s[0]} / \${s[1]}\` } } : undefined
}
`,
)
console.log(Object.keys(sizes).length + ' images')
