/* eslint-disable @next/next/no-img-element */
import { dims } from "@/lib/image-sizes";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
import type { CSSProperties } from "react";
import { SCULPT_ROWS } from "@/lib/data";

const ALT = "Ballerines, l’Échappé des Cathédrales, sculpture en métal de HORÉA";

export default function Sculpture() {
  return (
    <section className="band" id="sculpture" style={{ "--rosace": `url(${asset("/img/rosace-petale.webp")})` } as CSSProperties}>
      <div className="in">
        <Reveal className="schead">
          <div className="head" style={{ marginBottom: 0 }}><SplitText text="Sculpture" /></div>
          <p className="sctitle">« Ballerines, l’Échappé des Cathédrales »</p>
          <p className="lead" style={{ marginTop: 10 }}>Exposition à la Cathédrale de Strasbourg, 2019</p>
          <p style={{ marginTop: 22, maxWidth: 760 }}>
            Seize sculptures, en rappel des seize pétales qui composent la magnifique rosace de la Cathédrale de Strasbourg. Réalisées en métal laqué à la peinture carrosserie et pensées à partir du nombre d’or, ces lourdes sculptures offrent pourtant la légèreté d’un lien poétique entre la cathédrale et l’Opéra national du Rhin, lieu où l’artiste avait dévoilé en 2012 sa première collection de cathédrales monumentales. La pierre et la danse, l’élégance et la grâce du mouvement : une exposition hors du commun, fruit d’un long travail, offerte au public lors d’un vernissage exceptionnel, porté par des danseuses d’opéra et la voix d’une soprano.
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
                  <img key={im.src} className={im.v ? "v" : undefined} src={asset(`/th/${im.src}.webp`)} alt={im.alt ?? ALT} loading="lazy" {...d} style={{ ...d?.style, flex: d ? Number((d.width / d.height).toFixed(4)) : im.flex } as CSSProperties} />
                );
              })}
            </Reveal>
          ))}
        </div>
        <p style={{ marginTop: 30 }}>
          <a className="btn ghost" href="https://www.youtube.com/watch?v=Zsw5si_0do4" target="_blank" rel="noopener">▶&nbsp; Voir le reportage vidéo, Alsace 20 (2019)</a>
        </p>
      </div>
    </section>
  );
}
