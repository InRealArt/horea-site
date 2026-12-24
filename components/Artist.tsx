/* eslint-disable @next/next/no-img-element */
import { getDictionary } from "@/app/[lang]/dictionaries";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
export default async function Artist() {
  const { artist: t } = await getDictionary();
  return (
    <section className="band" id="artiste">
      <div className="in artist">
        <div className="portrait">
          <figure className="cadre">
            <img src={asset("/img/atelier-cathedrale.webp")} alt={t.paintingAlt} width={1349} height={1677} loading="lazy" style={{ aspectRatio: "1349 / 1677" }} />
          </figure>
          <p className="credit">{t.credit}</p>
          <p className="legende">
            <img className="sig" src={asset("/img/signature.svg")} alt="HORÉA" width={486} height={314} />
            <span>{t.tagline}</span>
          </p>
        </div>
        <div>
          {t.paragraphs.map((p, i) => (
            <Reveal as="p" key={i} style={i === 0 ? { marginTop: 0 } : undefined} dangerouslySetInnerHTML={{ __html: p }} />
          ))}

          <Reveal as="figure" className="cadre expo" style={{ margin: "34px 0 0" }}>
            <img src={asset("/img/horea-exposition.webp")} alt={t.exhibitionAlt} width={1582} height={1600} loading="lazy" style={{ width: "100%", height: "auto", aspectRatio: "1582 / 1600" }} />
          </Reveal>
          <Reveal as="blockquote">{t.quote}<cite>{t.quoteAuthor}</cite></Reveal>
        </div>
      </div>
    </section>
  );
}
