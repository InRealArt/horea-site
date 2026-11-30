import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { BRANDS, CV1, CV2, CV3, type CvEntry } from "@/lib/data";

function Fmt({ text }: { text: string }) {
  return (
    <>
      {text.split("|").map((seg, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {seg.split(/(«[^»]*»)/).map((p, j) =>
            p.startsWith("«") ? <span className="ti" key={j}>{p}</span> : p
          )}
        </span>
      ))}
    </>
  );
}

function List({ items }: { items: CvEntry[] }) {
  return (
    <ol>
      {items.map(([y, t, top], i) => (
        <li key={i} className={top ? "top" : undefined}>
          <b>{y}</b>
          <span><Fmt text={t} /></span>
        </li>
      ))}
    </ol>
  );
}

export default function Cv() {
  return (
    <section className="band" id="parcours">
      <div className="in">
        <div className="head">
          <SplitText text="Parcours" />
          <a className="btn ghost" href="#contact">Recevoir le dossier complet</a>
        </div>
        <div className="cv">
          <Reveal>
            <h3>Expositions et salons</h3>
            <List items={CV1} />
          </Reveal>
          <Reveal delay={0.1}>
            <h3>Cathédrale de Strasbourg</h3>
            <List items={CV2} />
            <h3>Collaborations</h3>
            <List items={CV3} />
          </Reveal>
        </div>
        <Reveal className="brands-wrap">
          <p className="bt">Sollicitée par de grandes enseignes</p>
          <div className="brands">
            {BRANDS.map((b, i) => (b === "|" ? <i className="br" key={i} /> : <span key={b}>{b}</span>))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
