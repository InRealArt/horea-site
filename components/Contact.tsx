"use client";
import { useEffect, useRef, useState } from "react";
import ContactInfo from "./ContactInfo";
import { FORMS, W } from "@/lib/data";

const MAIL = "horeagalerie@gmail.com";

const AUTOCOMPLETE: Record<string, string> = {"nom":"name","email":"email","tel":"tel","ville":"address-level2","structure":"organization"};

export default function Contact() {
  const [tab, setTab] = useState("acq");
  const [pre, setPre] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState<{ subj: string; body: string; url: string } | null>(null);
  const [copied, setCopied] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const def = FORMS[tab];

  useEffect(() => {
    const onAsk = (e: Event) => {
      setTab("acq");
      setPre((e as CustomEvent<string>).detail);
      setDone(null);
      setErr("");
    };
    window.addEventListener("horea:ask", onAsk);
    return () => window.removeEventListener("horea:ask", onAsk);
  }, []);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    if (!f.checkValidity()) {
      setErr("Merci de compléter les champs marqués d’un astérisque, avec un e-mail valide.");
      f.reportValidity();
      return;
    }
    const d = new FormData(f);
    const lines = [...d.entries()]
      .filter(([, v]) => typeof v === "string" && v)
      .map(([k, v]) => `${def.f.find((x) => x[0] === k)?.[1] || k} : ${v}`);
    const subj = `Site HORÉA – ${def.n}`;
    const body = lines.join("\n");
    const url = `mailto:${MAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    setErr("");
    setCopied("");
    setDone({ subj, body, url });
  };

  const copy = async () => {
    if (!done) return;
    try {
      await navigator.clipboard.writeText(done.subj + "\n\n" + done.body);
      setCopied("Copié");
    } catch {
      setCopied("Copie impossible, sélectionnez le texte");
    }
  };

  const isNews = tab === "news";

  return (
    <section className="band contact" id="contact">
      <div className="in cgrid">
        <div>
          <h2>Contact</h2>
          <ContactInfo />
        </div>
        <div>
          <div className="tabs" role="tablist" id="tabs">
            {Object.entries(FORMS).map(([k, v]) => (
              <button
                key={k}
                type="button"
                role="tab"
                id={`tab-${k}`}
                aria-selected={k === tab}
                onClick={() => { setTab(k); setDone(null); setErr(""); }}
              >
                {v.n}
              </button>
            ))}
          </div>
          {!done ? (
            <form id="form" noValidate ref={formRef} key={tab + pre} onSubmit={submit}>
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
                      <textarea id={fid} name={id} required={!!req} />
                    ) : type === "select" ? (
                      <select id={fid} name={id} defaultValue={pre}>
                        <option value="">Je ne sais pas encore</option>
                        {W.map((w, i) => <option key={i}>{w.t}</option>)}
                      </select>
                    ) : (
                      <input id={fid} name={id} type={type} required={!!req} autoComplete={AUTOCOMPLETE[id]} />
                    )}
                  </label>
                );
              })}
              <label className="chk" htmlFor={`f-${tab}-ok`}>
                <input type="checkbox" id={`f-${tab}-ok`} required />
                <span>{isNews ? "J’accepte de recevoir la newsletter d’HORÉA (désinscription possible à tout moment). *" : "J’accepte que mes coordonnées servent uniquement à me répondre. *"}</span>
              </label>
              <p className="note" id="err" role="alert" style={{ margin: 0 }}>{err}</p>
              <div><button className="btn" type="submit">{isNews ? "S’inscrire" : "Préparer mon message"}</button></div>
            </form>
          ) : (
            <div id="done" className="done">
              <p><b>Votre message est prêt, il n’est pas encore envoyé.</b></p>
              <p>Ouvrez-le dans votre messagerie, ou copiez-le et écrivez à {MAIL}.</p>
              <pre style={{ whiteSpace: "pre-wrap", font: "inherit", fontSize: 15, color: "var(--soft)", margin: "0 0 16px" }}>{done.body}</pre>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a className="btn" href={done.url}>Ouvrir dans ma messagerie</a>
                <button className="btn ghost" type="button" onClick={copy}>{copied || "Copier le message"}</button>
                <button className="btn ghost" type="button" onClick={() => setDone(null)}>Modifier</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
