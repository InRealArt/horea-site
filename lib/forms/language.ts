// Import de type seulement : le composant client peut utiliser ce module sans embarquer la validation.
import type { FieldDef } from './schema'

/** Valeurs en français : elles sont lues telles quelles par l'artiste dans l'e-mail. */
export const VISITOR_LANGUAGES = { fr: 'Français', en: 'Anglais' } as const

/** Champ caché de chaque formulaire : la langue de la page, pour répondre au visiteur dans la sienne. */
export const languageField: FieldDef = {
  name: 'langue',
  type: 'select',
  required: false,
  max: 8,
  options: Object.values(VISITOR_LANGUAGES),
  label: 'Langue du visiteur',
}
