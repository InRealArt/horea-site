/* eslint-disable @next/next/no-img-element */
import { getDictionary } from "@/app/[lang]/dictionaries";
import { dims } from "@/lib/image-sizes";
import { asset } from "@/lib/assets";
import { byId, WALL_IDS } from "@/lib/data";

export default async function Hero() {
  const { hero: t, works, meta } = await getDictionary();
  return (
    <section className="hero" aria-label={t.label}>
      <div className="heroin">
        <figure className="herophoto">
          <img src={asset("/img/portrait.webp")} alt={meta.portraitAlt} width={1166} height={1474} />
          <figcaption>HORÉA<br />{t.caption}</figcaption>
        </figure>
        <div className="herotxt">
          <h1>HORÉA</h1>
          <p className="sub">{t.subtitle}</p>
          <p className="lieu">{t.caption}</p>
        </div>
      </div>
      <div className="wall" id="wall">
        {WALL_IDS.map((id) => (
          <figure key={id} data-w={id}>
            <img src={asset(`/th/${id}.webp`)} alt={`${byId[id].t}, ${works.media[byId[id].m]}`} {...dims(`th/${id}`)} />
            <figcaption>{byId[id].t}</figcaption>
          </figure>
        ))}
      </div>
      <div className="floor" />
      <div className="frise" />
    </section>
  );
}
