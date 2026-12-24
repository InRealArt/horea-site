'use server'

import { headers } from 'next/headers'
import { parseServerEnv } from '@/lib/env'
import { handleForm } from '@/lib/forms/action'
import { languageField } from '@/lib/forms/language'
import { makeSender } from '@/lib/forms/mail'
import { buildFormSchema, type FieldDef } from '@/lib/forms/schema'
import type { FormState } from '@/lib/forms/state'
import { createRateLimiter } from '@/lib/rate-limit'

const fields: FieldDef[] = [
  {"name":"nom","type":"text","required":true,"max":200,"label":"Prénom et nom"},
  {"name":"email","type":"email","required":true,"max":254,"label":"E-mail"},
  {"name":"oeuvre","type":"select","required":false,"max":42,"options":["Vertige","Construction","Lumière","Grace","Pinky","La Cavalière","Face à la Dame","Chess / La dame, le cavalier et le fou","Émotion","La First","Rayon vert","[Re]Père","Blue","Promenade","[Rê]ve d’une promenade sous les sakuras","La [Re]Belle Strasbourgeoise, 120 × 120 cm","La [Re]Belle Strasbourgeoise, 1 m²","La Première","Corps à corps","La Scène","Le Lustre"],"label":"Œuvre souhaitée"},
  {"name":"tel","type":"tel","required":false,"max":30,"label":"Téléphone"},
  {"name":"msg","type":"textarea","required":false,"max":3000,"label":"Message"},
  languageField,
  {"name":"consent","type":"consent","required":true,"max":3,"label":"Consentement"},
]

const schema = buildFormSchema(fields)
const limiter = createRateLimiter({ max: 5, windowMs: 60 * 60 * 1000 })

export async function submitAcq(_previous: FormState, formData: FormData): Promise<FormState> {
  let env: ReturnType<typeof parseServerEnv>
  try {
    env = parseServerEnv(process.env)
  } catch (error) {
    // A missing or malformed setting is ours to fix: log it for the operator and tell the visitor the send failed.
    console.error('form configuration error', error)
    return { status: 'error', error: 'mail' }
  }
  const result = await handleForm({
    formData,
    headers: await headers(),
    schema,
    turnstile: {
      action: "contact-acq",
      // The site and its www form, plus the host Vercel serves this deployment from; in development the page is served from localhost too.
      // SITE_HOSTNAME overrides everything, commas separate several names.
      hostname:
        env.SITE_HOSTNAME ??
        [
          process.env.NODE_ENV === 'production' ? "localhost,www.localhost" : "localhost,www.localhost,localhost",
          process.env.VERCEL_PROJECT_PRODUCTION_URL,
          process.env.VERCEL_URL,
        ]
          .filter(Boolean)
          .join(','),
      secret: env.TURNSTILE_SECRET_KEY,
    },
    limiter,
    send: makeSender({
      apiKey: env.BREVO_API_KEY,
      sender: env.BREVO_SENDER_EMAIL ? { email: env.BREVO_SENDER_EMAIL, name: env.BREVO_SENDER_NAME } : undefined,
      to: env.CONTACT_TO,
      subject: "Site HORÉA : Acquisition",
      replyToField: "email",
      labels: {"nom":"Prénom et nom","email":"E-mail","oeuvre":"Œuvre souhaitée","tel":"Téléphone","msg":"Message","consent":"Consentement","langue":languageField.label!},
      checkboxes: ["consent"],
    }),
  })
  return result.ok ? { status: 'success' } : { status: 'error', error: result.error }
}
