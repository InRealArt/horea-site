"use client";
/* eslint-disable @next/next/no-img-element */
import { dims } from "@/lib/image-sizes";
import { asset } from "@/lib/assets";
import { useEffect, useRef, useState } from "react";
import { byId, workLabel } from "@/lib/data";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export default function Lightbox({ t }: { t: Dictionary["works"] }) {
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
    window.dispatchEvent(new CustomEvent("horea:ask", { detail: workLabel(w) }));
    setId(null);
    location.hash = "contact";
    document.getElementById("contact")?.scrollIntoView();
  };

  return (
    <dialog
      ref={ref}
      aria-label={t.detail}
      onClose={() => setId(null)}
      onClick={(e) => { if (e.target === ref.current) setId(null); }}
    >
      <button className="close" aria-label={t.close} onClick={() => setId(null)}>×</button>
      {w && (
        <div className="lb">
          <img key={w.id} src={asset(`/img/${w.id}.webp`)} alt={`${w.t}, ${t.media[w.m]}`} {...dims(`img/${w.id}`)} />
          <div className="txt">
            <p className="note" style={{ margin: 0 }}>{t.series[w.s]}</p>
            <h2>{w.t}</h2>
            <p style={{ margin: 0 }}>
              {w.sold ? t.sold : t.series[w.s]}<br />{t.media[w.m]}{w.d && <> · <span className="dim">{w.d}</span></>}
            </p>
            <p className="note">{t.seriesText[w.s]}</p>
            {!w.sold && <p style={{ margin: 0 }}>{t.priceOnRequest}</p>}
            <div>
              <button className="btn" type="button" onClick={ask}>
                {w.sold ? t.askSimilar : t.ask}
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
