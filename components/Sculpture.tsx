/* eslint-disable @next/next/no-img-element */
import { getDictionary } from "@/app/[lang]/dictionaries";
import { dims } from "@/lib/image-sizes";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
import type { CSSProperties } from "react";
import { SCULPT_ROWS } from "@/lib/data";

export default async function Sculpture() {
  const { sculpture: t } = await getDictionary();
  return (
    <section className="band" id="sculpture" style={{ "--rosace": `url(${asset("/img/rosace-petale.webp")})` } as CSSProperties}>
      <div className="in">
        <Reveal className="schead">
          <div className="head" style={{ marginBottom: 0 }}><SplitText text={t.title} /></div>
          <p className="sctitle">{t.collection}</p>
          <p className="lead" style={{ marginTop: 10 }}>{t.exhibition}</p>
          <p style={{ marginTop: 22, maxWidth: 760 }}>
            {t.text}
          </p>
        </Reveal>
        <Reveal className="steaser">
          <video controls playsInline preload="metadata" poster={asset("/video/horea-teaser.webp")}>
            <source src={asset("/video/horea-teaser.mp4")} type="video/mp4" />
          </video>
        </Reveal>
        <p className="note" style={{ margin: "4px 0 0", maxWidth: "none", textAlign: "right", fontSize: 12, lineHeight: 1.2 }}>@pulsemedia</p>
        <div className="sgal">
          {SCULPT_ROWS.map((row, i) => (
            <Reveal className="srow" key={i} delay={i * 0.08}>
              {row.map((im) => {
                const d = dims(`th/${im.src}`);
                return (
                  <img key={im.src} className={im.v ? "v" : undefined} src={asset(`/th/${im.src}.webp`)} alt={im.show ? t.showAlt : t.alt} loading="lazy" {...d} style={{ ...d?.style, flex: d ? Number((d.width / d.height).toFixed(4)) : im.flex } as CSSProperties} />
                );
              })}
            </Reveal>
          ))}
        </div>
        <p style={{ marginTop: 30 }}>
          <a className="btn ghost" href="https://www.youtube.com/watch?v=Zsw5si_0do4" target="_blank" rel="noopener">▶&nbsp; {t.report}</a>
        </p>
      </div>
    </section>
  );
}
