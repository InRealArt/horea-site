/* eslint-disable @next/next/no-img-element */
import { getDictionary } from "@/app/[lang]/dictionaries";
import { dims } from "@/lib/image-sizes";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
import { byId, OPERA_IDS } from "@/lib/data";

export default async function Opera() {
  const { opera: t, works } = await getDictionary();
  return (
    <section className="band opera" id="opera">
      <div className="in">
        <div className="head" style={{ marginBottom: 0 }}><SplitText text={t.title} /></div>
        <Reveal as="p" className="lead" style={{ marginTop: 16 }}>
          {t.lead}
        </Reveal>
        <div className="opgrid" id="opgrid">
          {OPERA_IDS.map((id, i) => {
            const w = byId[id];
            return (
              <Reveal as="figure" key={id} delay={i * 0.08}>
                <button type="button" className="work-btn" data-w={id}>
                  <img src={asset(`/th/${id}.webp`)} alt={`${w.t}, ${works.series.opera}`} loading="lazy" {...dims(`th/${id}`)} />
                  <span className="cap">
                    <i>{w.t}</i>{works.mirrorLines[0]}<br />{works.mirrorLines[1]}<br />
                    <span className="dim">{w.d}</span><br />
                    <span style={{ whiteSpace: "nowrap" }}>{works.series.opera}</span>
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
