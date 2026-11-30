/* eslint-disable @next/next/no-img-element */
import { dims } from "@/lib/image-sizes";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
import { byId, OPERA_IDS } from "@/lib/data";

export default function Opera() {
  return (
    <section className="band opera" id="opera">
      <div className="in">
        <div className="head" style={{ marginBottom: 0 }}><SplitText text="L’Opéra national du Rhin" /></div>
        <Reveal as="p" className="lead" style={{ marginTop: 16 }}>
          Un moment d’exception, saisi en plein jour et accueilli par l’artiste comme un cadeau. La scène, d’ordinaire plongée dans l’ombre, se révèle peinte en noir pour se faire oublier ; l’or et le velours rouge complètent ce triptyque coloré. Photographe, elle reste coloriste : là où elle choisit d’habitude sa couleur sur la palette, elle la trouve ici dans un support singulier, le Dibond miroir or. La couleur ne s’ajoute pas à la photographie, elle y participe. Et l’on retrouve cette vibration qui lui est chère, dans le reflet de chaque spectateur.
        </Reveal>
        <div className="opgrid" id="opgrid">
          {OPERA_IDS.map((id, i) => {
            const w = byId[id];
            return (
              <Reveal as="figure" key={id} delay={i * 0.08}>
                <button type="button" className="work-btn" data-w={id}>
                  <img src={asset(`/th/${id}.webp`)} alt={`${w.t}, Opéra national du Rhin`} loading="lazy" {...dims(`th/${id}`)} />
                  <span className="cap">
                    <i>{w.t}</i>Impression<br />sur Dibond miroir or<br />
                    <span className="dim">{w.d}</span><br />
                    <span style={{ whiteSpace: "nowrap" }}>{w.sub}</span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
