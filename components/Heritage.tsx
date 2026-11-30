import { Reveal } from "@/components/motion/Reveal";
const FACTS: [string, string[]][] = [
  ["2027", ["Art Capital", "Sélectionnée au Salon des Artistes Français", "Grand Palais, Paris"]],
  ["2026", ["Prix Le Livre d’Art", "Salon d’Automne", "Place de la Concorde, Paris"]],
  ["2013 · 2019", ["La Nuit des Cathédrales", "Événement européen", "Cathédrale Notre-Dame, Strasbourg"]],
];

export default function Heritage() {
  return (
    <section className="band">
      <div className="in">
        <div className="intro">
          <Reveal>
            <h2 style={{ letterSpacing: ".14em" }}>HÉRITAGE</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              Au cœur de la démarche artistique d’HORÉA, la notion d’héritage prend corps à travers des icônes emblématiques, telles que la cathédrale de Strasbourg, l’Opéra national du Rhin ou La Belle Strasbourgeoise de Nicolas de Largillière : de grandes figures alsaciennes. Ces figures ont permis à cette <strong>coloriste</strong> d’affiner, durant trente ans, une technique <strong>audacieuse</strong> et un style singulier qui s’affirme dans le sillage de l’impressionnisme : une peinture riche en couleur, dont la <strong>picturalité</strong> offre à l’œil une <strong>vibration</strong> saisissante. La matière, en effet, appelle le toucher et laisse parfois percevoir des résonances <strong>sonores</strong>, presque <strong>musicales</strong>.
            </p>
            <p className="lead">
              Une réflexion d’une grande maturité lui permet, à travers les formats monumentaux, d’affirmer sa technique et de lâcher par moments le pinceau pour aborder d’autres sujets par la photographie ou la sculpture. Artiste plurielle, <span style={{ whiteSpace: "nowrap" }}>telle est HORÉA.</span>
            </p>
          </Reveal>
          <div className="cta">
            <a className="btn" href="#oeuvres">Découvrir les œuvres</a>
            <a className="btn ghost" href="#contact">Prendre rendez-vous à l’atelier</a>
          </div>
        </div>
        <div className="facts">
          {FACTS.map(([y, lines], i) => (
            <Reveal key={y} delay={i * 0.08}>
              <b>{y}</b>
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
