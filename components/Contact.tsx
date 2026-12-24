"use client";
import { useEffect, useState } from "react";
import ContactInfo from "./ContactInfo";
import { SecureForm } from "./forms/SecureForm";
import { FORMS, W, workLabel } from "@/lib/data";
import { languageField, VISITOR_LANGUAGES } from "@/lib/forms/language";
import type { Locale } from "@/lib/i18n";
import type { ValidationMessages } from "@/lib/forms/validate";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { submitAcq } from "@/app/actions/acq";
import { submitCmd } from "@/app/actions/cmd";
import { submitPro } from "@/app/actions/pro";
import { submitFisc } from "@/app/actions/fisc";
import { submitNews } from "@/app/actions/news";

const ACTIONS = { acq: submitAcq, cmd: submitCmd, pro: submitPro, fisc: submitFisc, news: submitNews } as const;

// Mêmes bornes que les actions serveur (app/actions) : le navigateur les contrôle avant l’envoi.
const MAXLEN: Record<string, number> = { text: 200, email: 254, tel: 30, textarea: 3000 };

const AUTOCOMPLETE: Record<string, string> = {"nom":"name","email":"email","tel":"tel","ville":"address-level2","structure":"organization"};

type ContactText = Dictionary["contact"];

/** Les dictionnaires ne portent que du texte : les fonctions attendues par le formulaire sont construites ici. */
function validationMessages(v: ContactText["validation"]): ValidationMessages {
  const fill = (text: string, label: string, n?: number) => text.replace("{n}", String(n)).replace("{label}", () => label);
  return {
    required: (label) => fill(v.required, label),
    consent: (label) => fill(v.consent, label),
    email: v.email,
    tel: v.tel,
    tooShort: (label, min) => fill(v.tooShort, label, min),
    tooLong: (label, max) => fill(v.tooLong, label, max),
    pattern: (label) => fill(v.pattern, label),
  };
}

export default function Contact({ t, lang }: { t: ContactText; lang: Locale }) {
  const [tab, setTab] = useState("acq");
  const [pre, setPre] = useState("");
  const def = FORMS[tab];

  useEffect(() => {
    const onAsk = (e: Event) => {
      setTab("acq");
      setPre((e as CustomEvent<string>).detail);
    };
    window.addEventListener("horea:ask", onAsk);
    return () => window.removeEventListener("horea:ask", onAsk);
  }, []);

  const isNews = tab === "news";
  const tabs: Record<string, string> = t.tabs;
  const labels: Record<string, string> = t.fields[tab as keyof ContactText["fields"]];

  return (
    <section className="band contact" id="contact">
      <div className="in cgrid">
        <div>
          <h2>{t.title}</h2>
          <ContactInfo t={t} />
        </div>
        <div>
          <div
            className="tabs"
            role="tablist"
            id="tabs"
            aria-label={t.requestType}
            onKeyDown={(e) => {
              const keys = Object.keys(FORMS);
              const i = keys.indexOf(tab);
              const next = e.key === "ArrowRight" ? (i + 1) % keys.length : e.key === "ArrowLeft" ? (i - 1 + keys.length) % keys.length : e.key === "Home" ? 0 : e.key === "End" ? keys.length - 1 : -1;
              if (next < 0) return;
              e.preventDefault();
              setTab(keys[next]);
              document.getElementById(`tab-${keys[next]}`)?.focus();
            }}
          >
            {Object.keys(FORMS).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                id={`tab-${k}`}
                aria-selected={k === tab}
                aria-controls="contact-panel"
                tabIndex={k === tab ? 0 : -1}
                onClick={() => setTab(k)}
              >
                {tabs[k]}
              </button>
            ))}
          </div>
            <div role="tabpanel" id="contact-panel" aria-labelledby={`tab-${tab}`}>
            <SecureForm
              key={tab + pre}
              action={ACTIONS[tab as keyof typeof ACTIONS]}
              turnstileAction={`contact-${tab}`}
              statusClassName="note"
              errorClassName="note ferr"
              errorTitle={t.errorTitle}
              messages={{ ...t.errors, success: isNews ? t.successNews : t.success }}
              validationMessages={validationMessages(t.validation)}
              pendingMessage={t.pending}
              honeypotLabel={t.honeypot}
              language={lang}
            >
              <input type="hidden" name={languageField.name} value={VISITOR_LANGUAGES[lang]} />
              {tab === "acq" ? (
                <p className="note" style={{ margin: "0 0 4px" }}>
                  {t.acqNote.before}<a href="https://www.alsace-rebelle.com" target="_blank" rel="noopener">alsace-rebelle.com</a>{t.acqNote.after}
                </p>
              ) : null}
              {def.nl ? <p className="note" style={{ margin: "0 0 4px" }}>{t.newsNote}</p> : null}
              {def.info ? (
                <div className="fisc">
                  <p><b>{t.tax.title}</b></p>
                  <ul>
                    <li>{t.tax.vatBefore}<a href="https://www.alsace-rebelle.com" target="_blank" rel="noopener">alsace-rebelle.com</a>{t.tax.vatAfter}</li>
                    <li>{t.tax.deduction}</li>
                  </ul>
                  <p className="note" style={{ margin: "0 0 6px" }}>{t.tax.footnote}</p>
                  <p className="note" style={{ margin: 0 }}>{t.tax.advice}</p>
                </div>
              ) : null}
              {def.f.map(([id, type, req]) => {
                const fid = `f-${tab}-${id}`;
                const lab = `${labels[id]}${req ? " *" : ""}`;
                return (
                  <label key={id} htmlFor={fid}>
                    {lab}
                    {type === "textarea" ? (
                      <textarea id={fid} name={id} required={!!req} maxLength={MAXLEN.textarea} />
                    ) : type === "select" ? (
                      <select id={fid} name={id} defaultValue={pre}>
                        <option value="">{t.unknownWork}</option>
                        {W.map((w) => <option key={w.id}>{workLabel(w)}</option>)}
                      </select>
                    ) : (
                      <input id={fid} name={id} type={type} required={!!req} maxLength={MAXLEN[type]} autoComplete={AUTOCOMPLETE[id]} />
                    )}
                  </label>
                );
              })}
              <label className="chk" htmlFor={`f-${tab}-ok`}>
                <input type="checkbox" id={`f-${tab}-ok`} name="consent" required />
                <span>{isNews ? t.consentNews : t.consent}</span>
              </label>
              <div><button className="btn" type="submit">{isNews ? t.subscribe : t.send}</button></div>
            </SecureForm>
            </div>
        </div>
      </div>
    </section>
  );
}
