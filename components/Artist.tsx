/* eslint-disable @next/next/no-img-element */
import { Reveal } from "@/components/motion/Reveal";
import { asset } from "@/lib/assets";
export default function Artist() {
  return (
    <section className="band" id="artiste">
      <div className="in artist">
        <div className="portrait">
          <figure className="cadre">
            <img src={asset("/img/atelier-cathedrale.webp")} alt="HORÉA peignant à genoux sur les hauteurs de la cathédrale de Strasbourg" width={1349} height={1677} loading="lazy" style={{ aspectRatio: "1349 / 1677" }} />
          </figure>
          <p className="credit">HORÉA sur les hauteurs de la Cathédrale de Strasbourg, lors de son millénaire (2015)</p>
          <p className="legende">
            <img className="sig" src={asset("/img/signature.svg")} alt="HORÉA" width={486} height={314} />
            <span>Artiste plurielle</span>
          </p>
        </div>
        <div>
          <Reveal as="p" style={{ marginTop: 0 }}>Diplômée en arts plastiques, HORÉA trouve très tôt dans la couleur son premier langage. Des impressionnistes, elle a retenu l’essentiel : une lumière qui ne se fixe pas, mais qui vibre.</Reveal>
<Reveal as="p">Installée à Strasbourg, elle y a ancré depuis trente ans une œuvre attentive à la notion d’héritage, entendue non comme un passé figé, mais comme une mémoire vivante.</Reveal>
<Reveal as="p">Son atelier-galerie a le privilège de se trouver au pied de la cathédrale. Elle s’y nourrit d’une force historique inscrite dans la pierre et le monument, mais aussi dans les figures emblématiques d’Alsace. Cette proximité lui permet d’affiner une technique audacieuse et inventive.</Reveal>
<Reveal as="p">La Cathédrale de Strasbourg, chef-d’œuvre gothique, lui inspire une émotion qui tient du vertige ; c’est en cherchant à la traduire qu’elle s’est affirmée coloriste. Les formats monumentaux se sont imposés, à la mesure de cette verticalité. Les dentelles de grès deviennent vibrations de matière, posées par une gestuelle vive et détachée, en staccato. Son travail a touché le cœur de ceux qui œuvrent pour la cathédrale et la protègent, au point d’y être exposé à plusieurs reprises, en son sein même.</Reveal>
<Reveal as="p">Artiste plurielle, HORÉA sait aussi lâcher ses pinceaux.<br />L’Opéra national du Rhin la fait basculer de la peinture à la photographie. Cette scène, peinte tout de noir pour se faire oublier au profit de l’art, des artistes et des décors, s’est offerte à elle. C’était tout simplement un jour de ménage, dans une pureté absolue. L’artiste a su capter la pudeur de cet exceptionnel plateau tournant, caressé par la lumière du jour, et révéler sur son parquet les traces laissées par l’exigence du travail des ballerines, des comédiens et des chanteurs d’opéra.</Reveal>
<Reveal as="p">Passionnée, elle aborde enfin un troisième vecteur comme un défi, où la peinture retrouve le portrait : son interprétation contemporaine du tableau de Nicolas de Largillière (1703) devient le miroir de l’âme à travers ses [Re]Belles Strasbourgeoises. Toutes différentes, et pourtant beaucoup y reconnaissent une personne chère à leur cœur… Par une écriture picturale dense et sensible, elle fait affleurer une fibre profonde, celle qui rythme et influence notre identité. Nous avons tous, en effet, une rebelle dans notre vie : c’est là que l’œuvre devient universelle.</Reveal>
<Reveal as="p">Curieuse, d’un esprit à la fois artistique et scientifique, elle s’amuse d’ailleurs à se dire « ingénieure de l’art » et ne cesse d’explorer de nouvelles techniques. Le nombre d’or, qui la fascine, l’a ainsi conduite à travailler le métal et à créer sa collection de 16 sculptures, les Ballerines, exposées au cœur de la cathédrale en 2019, lors de l’événement européen La Nuit des Cathédrales.</Reveal>
<Reveal as="p">Réunis sous le nom d’Alsace [Re]Belles, ces trois vecteurs ne sont pas une fin en soi. Ils offrent à la plasticienne un terrain d’exploration d’une grande richesse, au cœur d’une démarche résolument contemporaine, qui nourrit aussi ses toiles abstraites, à l’origine de toute son aventure artistique.</Reveal>

          <Reveal as="figure" className="cadre expo" style={{ margin: "34px 0 0" }}>
            <img src={asset("/img/horea-exposition.webp")} alt="HORÉA en exposition, devant ses œuvres de la Cathédrale de Strasbourg et de l’Opéra national du Rhin" width={1582} height={1600} loading="lazy" style={{ width: "100%", height: "auto", aspectRatio: "1582 / 1600" }} />
          </Reveal>
          <Reveal as="blockquote">« L’art est le plus court chemin de l’homme à l’homme. »<cite>André Malraux</cite></Reveal>
        </div>
      </div>
    </section>
  );
}
