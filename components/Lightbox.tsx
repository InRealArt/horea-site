"use client";
/* eslint-disable @next/next/no-img-element */
import { dims } from "@/lib/image-sizes";
import { asset } from "@/lib/assets";
import { useEffect, useRef, useState } from "react";
import { byId, SER, SERTXT } from "@/lib/data";
import { MARKET } from "@/lib/marketplace";

export default function Lightbox() {
  const ref = useRef<HTMLDialogElement>(null);
  const [id, setId] = useState<string | null>(null);
  // Le contenu reste affiché pendant le fondu de fermeture : on garde la dernière œuvre ouverte.
  const [last, setLast] = useState<string | null>(null);
  const w = last ? byId[last] : null;
  const shop = w ? MARKET[w.id] : undefined;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("[data-w]") as HTMLElement | null;
      if (el?.dataset.w && byId[el.dataset.w]) {
        setLast(el.dataset.w);
        setId(el.dataset.w);
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (id && !d.open) d.showModal();
    if (!id && d.open) d.close();
  }, [id]);

  const ask = () => {
    if (!w) return;
    window.dispatchEvent(new CustomEvent("horea:ask", { detail: w.t }));
    setId(null);
    location.hash = "contact";
    document.getElementById("contact")?.scrollIntoView();
  };

  return (
    <dialog
      ref={ref}
      aria-label="Détail"
      onClose={() => setId(null)}
      onClick={(e) => { if (e.target === ref.current) setId(null); }}
    >
      <button className="close" aria-label="Fermer" onClick={() => setId(null)}>×</button>
      {w && (
        <div className="lb">
          <img key={w.id} src={asset(`/img/${w.id}.webp`)} alt={`${w.t}, ${w.m}`} {...dims(`img/${w.id}`)} />
          <div className="txt">
            <p className="note" style={{ margin: 0 }}>{SER[w.s]}</p>
            <h2>{w.t}</h2>
            <p style={{ margin: 0 }}>
              {w.sub}<br />{w.m}{w.d && <> · <span className="dim">{w.d}</span></>}
            </p>
            <p className="note">{SERTXT[w.s]}</p>
            {!w.sold && !shop && <p style={{ margin: 0 }}>Prix sur demande</p>}
            <div className="acts">
              {shop && (
                <a className="btn" href={shop.url} target="_blank" rel="noopener">
                  {shop.kind === "print" ? "Voir le tirage sur la boutique" : "Voir sur la boutique"}
                  <span className="sr"> (alsace-rebelle.com, nouvel onglet)</span>
                </a>
              )}
              {!shop && (
                <button className="btn" type="button" onClick={ask}>
                  {w.sold ? "Demander une œuvre similaire" : "Demander cette œuvre"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
