"use client";
/* eslint-disable @next/next/no-img-element */
import { asset } from "@/lib/assets";
import { useState } from "react";
import { PR } from "@/lib/data";

export default function PressSection() {
  const [zoom, setZoom] = useState<string | null>(null);
  return (
    <section className="band" id="presse" style={{ paddingTop: 0 }}>
      <div className="in">
        <div className="head">
          <h2>Presse et interviews</h2>
          <p className="note" style={{ margin: 0 }}>Radio, presse écrite, vidéo</p>
        </div>
        <div className="press" id="press">
          {PR.map((p) => {
            const isImg = p.u.endsWith(".webp");
            const onClick = isImg
              ? (e: React.MouseEvent) => {
                  e.preventDefault();
                  setZoom(p.u);
                }
              : undefined;
            const cls = ["pth", (p.ty === "Vidéo" || p.ty === "Télévision") && !p.vert ? "vid" : "", p.vert ? "vert" : "", p.top ? "top" : ""].filter(Boolean).join(" ");
            const ext = isImg ? {} : { target: "_blank", rel: "noopener" };
            return (
              <article key={p.t}>
                <a className={cls} href={isImg ? asset(`/${p.u}`) : p.u} onClick={onClick} {...ext}>
                  {p.im ? <img src={asset(`/th/${p.im}.webp`)} alt={p.m} loading="lazy" /> : <span>{p.ty}</span>}
                </a>
                <div>
                  <span className="ty">{p.ty}{p.d ? ` · ${p.d}` : ""}</span>
                  <h3>{p.t}</h3>
                  <p>{p.m}. {p.x}</p>
                  <a href={isImg ? asset(`/${p.u}`) : p.u} onClick={onClick} {...ext}>{p.a}</a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {zoom && (
        <div className="plb" onClick={() => setZoom(null)}>
          <img src={asset(`/${zoom}`)} alt="" />
          <button aria-label="Fermer">×</button>
        </div>
      )}
    </section>
  );
}
