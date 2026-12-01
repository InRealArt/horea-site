"use client";
import { useEffect, useState } from "react";
import ContactInfo from "./ContactInfo";
import { SecureForm } from "./forms/SecureForm";
import { FORMS, W, workLabel } from "@/lib/data";
import { submitAcq } from "@/app/actions/acq";
import { submitCmd } from "@/app/actions/cmd";
import { submitPro } from "@/app/actions/pro";
import { submitFisc } from "@/app/actions/fisc";
import { submitNews } from "@/app/actions/news";

const ACTIONS = { acq: submitAcq, cmd: submitCmd, pro: submitPro, fisc: submitFisc, news: submitNews } as const;

// Mêmes bornes que les actions serveur (app/actions) : le navigateur les contrôle avant l’envoi.
const MAXLEN: Record<string, number> = { text: 200, email: 254, tel: 30, textarea: 3000 };

const AUTOCOMPLETE: Record<string, string> = {"nom":"name","email":"email","tel":"tel","ville":"address-level2","structure":"organization"};

export default function Contact() {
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

  return (
    <section className="band contact" id="contact">
      <div className="in cgrid">
        <div>
          <h2>Contact</h2>
          <ContactInfo />
        </div>
        <div>
          <div
            className="tabs"
            role="tablist"
            id="tabs"
            aria-label="Type de demande"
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
            {Object.entries(FORMS).map(([k, v]) => (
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
                {v.n}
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
              errorTitle="Merci de corriger les champs suivants :"
              messages={{ success: isNews ? "Merci, votre inscription est enregistrée." : "Merci, votre message est envoyé. HORÉA vous répondra rapidement." }}
            >
              {tab === "acq" ? (
                <p className="note" style={{ margin: "0 0 4px" }}>
                  Certaines œuvres, mais pas toutes, sont également disponibles sur la boutique en ligne <a href="https://www.alsace-rebelle.com" target="_blank" rel="noopener">alsace-rebelle.com</a>. Quelle que soit l’œuvre qui vous intéresse, HORÉA vous répond personnellement avec son prix, sa disponibilité et les modalités de livraison.
                </p>
              ) : null}
              {def.nl ? <p className="note" style={{ margin: "0 0 4px" }}>Recevez en avant-première les nouvelles œuvres, expositions et vernissages.</p> : null}
              {def.info ? (
                <div className="fisc">
                  <p><b>Entreprises : acquérir une œuvre et la défiscaliser</b></p>
                  <ul>
                    <li>Les entreprises assujetties à la TVA peuvent la récupérer : 5,5 % sur les œuvres achetées à l’atelier, 20 % sur les œuvres achetées en ligne sur <a href="https://www.alsace-rebelle.com" target="_blank" rel="noopener">alsace-rebelle.com</a>*.</li>
                    <li>Une société soumise à l’impôt sur les sociétés peut déduire le prix d’achat d’une œuvre d’artiste vivant de son résultat, sur 5 ans, si l’œuvre est exposée dans un lieu accessible au public ou aux salariés (article 238 bis AB du CGI, achats réalisés avant le 31 décembre 2028).</li>
                  </ul>
                  <p className="note" style={{ margin: "0 0 6px" }}>* Toutes les œuvres ne sont pas mises en ligne sur ce site.</p>
                  <p className="note" style={{ margin: 0 }}>Votre expert-comptable vous confirmera les conditions applicables à votre entreprise.</p>
                </div>
              ) : null}
              {def.f.map(([id, label, type, req]) => {
                const fid = `f-${tab}-${id}`;
                const lab = `${label}${req ? " *" : ""}`;
                return (
                  <label key={id} htmlFor={fid}>
                    {lab}
                    {type === "textarea" ? (
                      <textarea id={fid} name={id} required={!!req} maxLength={MAXLEN.textarea} />
                    ) : type === "select" ? (
                      <select id={fid} name={id} defaultValue={pre}>
                        <option value="">Je ne sais pas encore</option>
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
                <span>{isNews ? "J’accepte de recevoir la newsletter d’HORÉA (désinscription possible à tout moment). *" : "J’accepte que mes coordonnées servent uniquement à me répondre. *"}</span>
              </label>
              <div><button className="btn" type="submit">{isNews ? "S’inscrire" : "Envoyer"}</button></div>
            </SecureForm>
            </div>
        </div>
      </div>
    </section>
  );
}
