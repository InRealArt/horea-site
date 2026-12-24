"use client";
/* eslint-disable @next/next/no-img-element */
import { dims } from "@/lib/image-sizes";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
import { useState } from "react";
import { PR } from "@/lib/data";
import type { Dictionary } from "@/app/[lang]/dictionaries";

export default function PressSection({ t }: { t: Dictionary["press"] }) {
  const [zoom, setZoom] = useState<string | null>(null);
  return (
    <section className="band" id="presse" style={{ paddingTop: 0 }}>
      <div className="in">
        <div className="head">
          <SplitText text={t.title} />
          <p className="note" style={{ margin: 0 }}>{t.note}</p>
        </div>
        <div className="press" id="press">
          {PR.map((p, idx) => {
            const isImg = p.u.endsWith(".webp");
            const onClick = isImg
              ? (e: React.MouseEvent) => {
                  e.preventDefault();
                  setZoom(p.u);
                }
              : undefined;
            const cls = ["pth", (p.kind === "video" || p.kind === "tv") && !p.vert ? "vid" : "", p.vert ? "vert" : "", p.top ? "top" : ""].filter(Boolean).join(" ");
            const ext = isImg ? {} : { target: "_blank", rel: "noopener" };
            const item = t.items[p.id];
            return (
              <Reveal as="article" key={p.id} delay={(idx % 2) * 0.08}>
                <a className={cls} href={isImg ? asset(`/${p.u}`) : p.u} onClick={onClick} {...ext}>
                  {p.im ? <img src={asset(`/th/${p.im}.webp`)} alt={item.outlet} loading="lazy" {...dims(`th/${p.im}`)} /> : <span>{t.kinds[p.kind]}</span>}
                </a>
                <div>
                  <span className="ty">{t.kinds[p.kind]}{p.d ? ` · ${p.d}` : ""}</span>
                  <h3 lang="fr">{p.t}</h3>
                  <p>{item.outlet}. {item.text}</p>
                  <a href={isImg ? asset(`/${p.u}`) : p.u} onClick={onClick} {...ext}>{item.action}</a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
      {zoom && (
        <div className="plb" onClick={() => setZoom(null)}>
          <img src={asset(`/${zoom}`)} alt="" />
          <button aria-label={t.close}>×</button>
        </div>
      )}
    </section>
  );
}
