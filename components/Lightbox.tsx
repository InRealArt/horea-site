"use client";
/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/assets";
import { useEffect, useRef, useState } from "react";
import { byId, SER, SERTXT } from "@/lib/data";

export default function Lightbox() {
  const ref = useRef<HTMLDialogElement>(null);
  const [id, setId] = useState<string | null>(null);
  // Le contenu reste affiché pendant le fondu de fermeture : on garde la dernière œuvre ouverte.
  const [last, setLast] = useState<string | null>(null);
  const w = last ? byId[last] : null;

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("[data-w]") as HTMLElement | null;
      if (el?.dataset.w && byId[el.dataset.w]) {
        setLast(el.dataset.w);
        setId(el.dataset.w);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "Enter" && t.matches?.("[data-w]") && t.dataset.w) {
        setLast(t.dataset.w);
        setId(t.dataset.w);
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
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
          <img src={asset(`/img/${w.id}.webp`)} alt={`${w.t}, ${w.m}`} />
          <div className="txt">
            <p className="note" style={{ margin: 0 }}>{SER[w.s]}</p>
            <h2>{w.t}</h2>
            <p style={{ margin: 0 }}>
              {w.sub}<br />{w.m}{w.d && <> · <span className="dim">{w.d}</span></>}
            </p>
            <p className="note">{SERTXT[w.s]}</p>
            {!w.sold && <p style={{ margin: 0 }}>Prix sur demande</p>}
            <div>
              <button className="btn" type="button" onClick={ask}>
                {w.sold ? "Demander une œuvre similaire" : "Demander cette œuvre"}
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
