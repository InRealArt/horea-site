import { getDictionary } from "@/app/[lang]/dictionaries";
import { Reveal } from "@/components/motion/Reveal";

export default async function Heritage() {
  const { heritage: t } = await getDictionary();
  return (
    <section className="band">
      <div className="in">
        <div className="intro">
          <Reveal>
            <h2 style={{ letterSpacing: ".14em" }}>{t.title}</h2>
            {/* Texte du dictionnaire, versionné avec le site : le balisage (<strong>) y est volontaire. */}
            {t.paragraphs.map((p, i) => (
              <p className="lead" key={i} style={i === 0 ? { marginTop: 18 } : undefined} dangerouslySetInnerHTML={{ __html: p }} />
            ))}
          </Reveal>
          <div className="cta">
            <a className="btn" href="#oeuvres">{t.seeWorks}</a>
            <a className="btn ghost" href="#contact">{t.visit}</a>
          </div>
        </div>
        <div className="facts">
          {t.facts.map(({ year, lines }, i) => (
            <Reveal key={year} delay={i * 0.08}>
              <b>{year}</b>
              <span>
                {lines.map((l, i) => (
                  <span key={l}>{l}{i < lines.length - 1 && <br />}</span>
                ))}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
