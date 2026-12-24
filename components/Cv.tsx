import { getDictionary } from "@/app/[lang]/dictionaries";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { BRANDS } from "@/lib/data";

type CvEntry = { year: string; text: string; top?: boolean };

function Fmt({ text }: { text: string }) {
  return (
    <>
      {text.split("|").map((seg, i) => (
        <span key={i}>
          {i > 0 && <br />}
          {seg.split(/(«[^»]*»|“[^”]*”)/).map((p, j) =>
            p.startsWith("«") || p.startsWith("“") ? <span className="ti" key={j}>{p}</span> : p
          )}
        </span>
      ))}
    </>
  );
}

function List({ items }: { items: CvEntry[] }) {
  return (
    <ol>
      {items.map(({ year, text, top }, i) => (
        <li key={i} className={top ? "top" : undefined}>
          <b>{year}</b>
          <span><Fmt text={text} /></span>
        </li>
      ))}
    </ol>
  );
}

export default async function Cv() {
  const { cv: t } = await getDictionary();
  return (
    <section className="band" id="parcours">
      <div className="in">
        <div className="head">
          <SplitText text={t.title} />
          <a className="btn ghost" href="#contact">{t.dossier}</a>
        </div>
        <div className="cv">
          <Reveal>
            <h3>{t.exhibitionsTitle}</h3>
            <List items={t.exhibitions} />
          </Reveal>
          <Reveal delay={0.1}>
            <h3>{t.cathedralTitle}</h3>
            <List items={t.cathedral} />
            <h3>{t.collaborationsTitle}</h3>
            <List items={t.collaborations} />
          </Reveal>
        </div>
        <Reveal className="brands-wrap">
          <p className="bt">{t.brandsTitle}</p>
          <div className="brands">
            {BRANDS.map((b, i) => (b === "|" ? <i className="br" key={i} /> : <span key={b}>{b}</span>))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
