/* eslint-disable @next/next/no-img-element */
import { getDictionary } from "@/app/[lang]/dictionaries";
import { dims } from "@/lib/image-sizes";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
import type { CSSProperties } from "react";
import { byId, GR, RT, SALLES, W, type Work } from "@/lib/data";
import type { Dictionary } from "@/app/[lang]/dictionaries";

const rows = (a: Work[]): Work[][] => {
  const n = a.length;
  if (n <= 6) return [a];
  const k = Math.ceil(n / Math.ceil(n / 5));
  const out: Work[][] = [];
  for (let i = 0; i < n; i += k) out.push(a.slice(i, i + k));
  return out;
};

function Fig({ w, i, t }: { w: Work; i: number; t: Dictionary["works"] }) {
  return (
    <Reveal as="figure" delay={(i % 4) * 0.06} className="work">
      <button type="button" className="work-btn" data-w={w.id}>
        <img src={asset(`/th/${w.id}.webp`)} alt={`${w.t}, ${t.media[w.m]}`} loading="lazy" {...dims(`th/${w.id}`)} />
        <span className="cap">
          <i>{w.t}</i>
          <span>
            {w.s === "opera" ? (
              <>{t.mirrorLines[0]}<br />{t.mirrorLines[1]}<br />{w.d}</>
            ) : (
              <>{t.media[w.m]}{w.d && <><br />{w.d}</>}</>
            )}
            {w.sold ? <><br />{t.sold}</> : null}
          </span>
        </span>
      </button>
    </Reveal>
  );
}

export default async function Works() {
  const { works: t } = await getDictionary();
  const series: Record<string, string> = t.series;
  const texts: Record<string, string> = t.seriesText;
  return (
    <section className="band" id="oeuvres" style={{ paddingTop: 0 }}>
      <div className="in">
        <div className="head">
          <div>
            <SplitText text={t.title} />
            <p className="note" style={{ margin: "8px 0 0" }}>{t.note}</p>
          </div>
          <div className="filters" role="group" aria-label={t.collections} id="filters">
            {SALLES.map(([k, a]) => (
              <a key={a} className="salnav" href={`#${a}`}>{series[k]}</a>
            ))}
          </div>
        </div>
        <div className="grid" id="grid">
          {SALLES.map(([k, a]) => {
            const rs = GR[k] ? GR[k].map((r) => r.map((id) => byId[id]).filter(Boolean)) : rows(W.filter((w) => w.s === k));
            return (
              <div className="salle" id={a} key={a}>
                <SplitText as="h3" text={series[k]} />
                <Reveal as="p" className="intro">{texts[k]}</Reveal>
                {rs.map((r, i) => (
                  <div
                    className="rang"
                    key={i}
                    style={{ "--n": r.length, "--sr": r.reduce((t, w) => t + (RT[w.id] || 1), 0).toFixed(3) } as CSSProperties}
                  >
                    {r.map((w, i) => <Fig key={w.id} w={w} i={i} t={t} />)}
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
