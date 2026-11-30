/* eslint-disable @next/next/no-img-element */
import { dims } from "@/lib/image-sizes";
import { asset } from "@/lib/assets";
import { byId, WALL_IDS } from "@/lib/data";

export default function Hero() {
  return (
    <section className="hero" aria-label="Accueil">
      <div className="heroin">
        <figure className="herophoto">
          <img src={asset("/img/portrait.webp")} alt="Portrait d’HORÉA en tablier d’atelier, dans une cour de Strasbourg" width={1166} height={1474} />
          <figcaption>HORÉA<br />Peinture, photographie, sculpture</figcaption>
        </figure>
        <div className="herotxt">
          <h1>HORÉA</h1>
          <p className="sub">Artiste plasticienne</p>
          <p className="lieu">Peinture, photographie, sculpture</p>
        </div>
      </div>
      <div className="wall" id="wall">
        {WALL_IDS.map((id) => (
          <figure key={id} data-w={id}>
            <img src={asset(`/th/${id}.webp`)} alt={`${byId[id].t}, ${byId[id].m}`} {...dims(`th/${id}`)} />
            <figcaption>{byId[id].t}</figcaption>
          </figure>
        ))}
      </div>
      <div className="floor" />
      <div className="frise" />
    </section>
  );
}
