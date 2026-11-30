/* eslint-disable @next/next/no-img-element */
import { dims } from "@/lib/image-sizes";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
import type { CSSProperties } from "react";
import { byId, GR, RT, SALLES, SER, SERTXT, W, type Work } from "@/lib/data";

const rows = (a: Work[]): Work[][] => {
  const n = a.length;
  if (n <= 6) return [a];
  const k = Math.ceil(n / Math.ceil(n / 5));
  const out: Work[][] = [];
  for (let i = 0; i < n; i += k) out.push(a.slice(i, i + k));
  return out;
};

function Fig({ w, i }: { w: Work; i: number }) {
  return (
    <Reveal as="figure" delay={(i % 4) * 0.06} className="work">
      <button type="button" className="work-btn" data-w={w.id}>
        <img src={asset(`/th/${w.id}.webp`)} alt={`${w.t}, ${w.m}`} loading="lazy" {...dims(`th/${w.id}`)} />
        <span className="cap">
          <i>{w.t}</i>
          <span>
            {w.s === "opera" ? (
              <>Impression<br />sur Dibond miroir or<br />{w.d}</>
            ) : (
              <>{w.m}{w.d && <><br />{w.d}</>}</>
            )}
            {w.sold ? <><br />Vendu</> : null}
          </span>
        </span>
      </button>
    </Reveal>
  );
}

export default function Works() {
  return (
    <section className="band" id="oeuvres" style={{ paddingTop: 0 }}>
      <div className="in">
        <div className="head">
          <div>
            <SplitText text="Œuvres" />
            <p className="note" style={{ margin: "8px 0 0" }}>Œuvres originales, prix sur demande.</p>
          </div>
          <div className="filters" role="group" aria-label="Collections" id="filters">
            {SALLES.map(([k, a]) => (
              <a key={a} className="salnav" href={`#${a}`}>{SER[k]}</a>
            ))}
          </div>
        </div>
        <div className="grid" id="grid">
          {SALLES.map(([k, a]) => {
            const rs = GR[k] ? GR[k].map((r) => r.map((id) => byId[id]).filter(Boolean)) : rows(W.filter((w) => w.s === k));
            return (
              <div className="salle" id={a} key={a}>
                <SplitText as="h3" text={SER[k]} />
                <Reveal as="p" className="intro">{SERTXT[k]}</Reveal>
                {rs.map((r, i) => (
                  <div
                    className="rang"
                    key={i}
                    style={{ "--n": r.length, "--sr": r.reduce((t, w) => t + (RT[w.id] || 1), 0).toFixed(3) } as CSSProperties}
                  >
                    {r.map((w, i) => <Fig key={w.id} w={w} i={i} />)}
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
