// Données extraites de l'artifact HORÉA.
export type Work = { id: string; s: "cathedrale" | "belle" | "opera"; t: string; m: "oil" | "mixed" | "mirror"; d: string; sold?: number };
export type Press = { id: "ornorme2012" | "ornorme2017" | "alsace20" | "topmusic" | "reflets" | "dna" | "ici" | "tchapp"; kind: "magazine" | "tv" | "radio" | "review" | "press" | "video"; im?: string; vert?: number; top?: number; d: string; t: string; u: string };
export type FormField = [id: string, type: "text" | "email" | "tel" | "select" | "textarea", required: 0 | 1];
export type FormDef = { info?: number; nl?: number; f: FormField[] };

export const W: Work[] = [
{id:"vertige-h",s:"cathedrale",t:"Vertige",m:"oil",d:"197 × 95 cm"},
{id:"construction-h",s:"cathedrale",t:"Construction",m:"oil",d:"197 × 95 cm"},
{id:"cath-jaune-h",s:"cathedrale",t:"Lumière",m:"oil",d:"197 × 95 cm"},
{id:"belle-bleu-h",s:"belle",t:"Grace",m:"oil",d:"120 × 120 cm"},
{id:"cath-rose2-h",s:"cathedrale",t:"Pinky",m:"oil",d:"120 × 120 cm"},
{id:"belle-rouge",s:"belle",t:"La Cavalière",m:"mixed",d:"120 × 80 cm"},
{id:"cath-bleu-vertical-h",s:"cathedrale",t:"Face à la Dame",m:"oil",d:"197 × 95 cm"},
{id:"belle-orange-h",s:"belle",t:"Chess / La dame, le cavalier et le fou",m:"oil",d:"120 × 120 cm"},
{id:"cath-rouge",s:"cathedrale",t:"Émotion",m:"mixed",d:"120 × 80 cm"},
{id:"belle-rose-h",s:"belle",t:"La First",m:"oil",d:"160 × 95 cm"},
{id:"cath-turquoise-h",s:"cathedrale",t:"Rayon vert",m:"oil",d:"120 × 80 cm"},
{id:"belle-gris-h",s:"belle",t:"[Re]Père",m:"oil",d:"150 × 120 cm"},
{id:"cath-bleu-h",s:"cathedrale",t:"Blue",m:"oil",d:"120 × 80 cm"},
{id:"belle-vert-h",s:"belle",t:"Promenade",m:"oil",d:"120 × 120 cm"},
{id:"belle-brun-h",s:"belle",t:"[Rê]ve d’une promenade sous les sakuras",m:"oil",d:"150 × 120 cm"},
{id:"belle-noire-vendu-h",s:"belle",t:"La [Re]Belle Strasbourgeoise",m:"oil",d:"120 × 120 cm",sold:1},
{id:"belle-rose-orange-vendu",s:"belle",t:"La [Re]Belle Strasbourgeoise",m:"oil",d:"1 m²",sold:1},
{id:"opera-premiere",s:"opera",t:"La Première",m:"mirror",d:"1 m²"},
{id:"opera-fauteuils",s:"opera",t:"Corps à corps",m:"mirror",d:"1 m²"},
{id:"opera-scene-or-cadre2",s:"opera",t:"La Scène",m:"mirror",d:"1 m²"},
{id:"opera-salle-cadre2",s:"opera",t:"Le Lustre",m:"mirror",d:"1 m²"}];
export const WX: Record<string, string> = {"vertige-h":"Cathédrale de Strasbourg<br>197 × 95 cm, huile sur toile<br>Prix Le Livre d’Art, Salon d’Automne 2026","belle-bleu-h":"120 × 120 cm, huile sur toile<br>Collection La [Re]Belle Strasbourgeoise"};
export const RT: Record<string, number> = {"belle-noire-vendu-h": 0.991, "cath-turquoise-h": 0.667, "cath-bleu-h": 0.667, "belle-vert-h": 0.997, "opera-salle-cadre2": 0.994, "cath-jaune-h": 0.501, "opera-premiere": 1.0, "construction-h": 0.497, "portrait": 0.792, "opera-scene-or-cadre": 1.0, "belle-bleu-h": 0.999, "cath-rose2-h": 1.003, "belle-rose-h": 0.6, "belle-gris-h": 0.809, "opera-scene-or": 1.0, "cath-bleu-vertical-h": 0.5, "cath-rouge": 0.704, "belle-rouge": 0.678, "opera-scene-bleu": 1.0, "opera-salle-cadre": 0.994, "opera-salle": 0.994, "opera-scene-or-cadre2": 1.0, "belle-orange-h": 0.999, "belle-brun-h": 0.801, "opera-fauteuils": 0.997, "vertige-h": 0.488, "belle-rose-orange-vendu": 0.989};
export const GR: Record<string, string[][]> = {cathedrale:[["vertige-h","construction-h","cath-jaune-h","cath-bleu-vertical-h"],["cath-rose2-h","cath-rouge","cath-turquoise-h","cath-bleu-h"]],belle:[["belle-gris-h","belle-rose-h","belle-brun-h"],["belle-bleu-h","belle-rouge","belle-orange-h"],["belle-vert-h","belle-noire-vendu-h"]]};
export const byId: Record<string, Work> = Object.fromEntries(W.map((w) => [w.id, w]));

/** Libellé d'une œuvre dans le formulaire : le titre, complété par les dimensions quand deux œuvres portent le même titre. */
export const workLabel = (w: Work): string => (W.filter((x) => x.t === w.t).length > 1 ? `${w.t}, ${w.d}` : w.t);
export const SALLES: [string, string][] = [["cathedrale", "salle-cathedrale"], ["opera", "salle-opera"], ["belle", "salle-rebelle"]];
export const WALL_IDS = ["cath-jaune-h", "belle-rouge", "opera-premiere", "vertige-h", "belle-rose-h", "opera-salle-cadre2"];
export const OPERA_IDS = ["opera-salle-cadre2", "opera-premiere", "opera-scene-or-cadre2", "opera-fauteuils"];
// Titres d’articles : laissés dans leur langue d’origine. Résumés et liens sont dans les dictionnaires.
export const PR: Press[] = [
{id:"ornorme2012",kind:"magazine",im:"pr-ornorme2012",vert:1,d:"2012",t:"HORÉA, ivre des cathédrales",u:"img/pr-ornorme2012-article.webp"},
{id:"ornorme2017",kind:"magazine",im:"pr-ornorme",d:"2017",t:"« Je quitte mon bac à sable… »",u:"https://ornorme.fr/articles/horea/"},
{id:"alsace20",kind:"tv",im:"pr-ballerines",vert:1,d:"2019",t:"Ballerines, l’Échappé des Cathédrales",u:"https://www.youtube.com/watch?v=Zsw5si_0do4"},
{id:"topmusic",kind:"radio",im:"pr-topmusic",d:"2019",t:"La Nuit des cathédrales à Strasbourg",u:"https://www.topmusic.fr/actu/1559-la-nuit-des-cathedrales-a-strasbourg.html"},
{id:"reflets",kind:"review",im:"pr-reflets",d:"2019",t:"Confidence d’artiste : Horéa, artiste plasticienne",u:"https://revue-reflets.org/horea-artiste-plasticienne/"},
{id:"dna",kind:"press",im:"pr-dna",d:"2021",t:"HORÉA à la Maison mère",u:"https://www.dna.fr/culture-loisirs/2021/01/30/les-cathedrales-d-horea-exposees-a-l-echoppe"},
{id:"ici",kind:"radio",im:"pr-ici",d:"",t:"Horéa se trouve aussi dans la boutique de la cathédrale",u:"https://www.ici.fr/emissions/cote-culture-comptez-sur-nous-en-alsace/alsace/horea-artiste-plasticienne-strasbourgeoise-se-trouve-aussi-dans-la-boutique-de-la-cathedrale"},
{id:"tchapp",kind:"video",im:"pr-tchapp",d:"",t:"Horéa, artiste à Strasbourg",u:"https://www.youtube.com/watch?v=6jPZY_EcPWQ"}];
export const FORMS: Record<string, FormDef> = {
acq:{f:[["nom","text",1],["email","email",1],["oeuvre","select",0],["tel","tel",0],["msg","textarea",0]]},
cmd:{f:[["nom","text",1],["email","email",1],["lieu","text",0],["format","text",0],["delai","text",0],["msg","textarea",1]]},
pro:{f:[["nom","text",1],["email","email",1],["structure","text",1],["msg","textarea",1]]},
fisc:{info:1,f:[["nom","text",1],["structure","text",1],["email","email",1],["msg","textarea",1]]},
news:{nl:1,f:[["nom","text",0],["email","email",1],["tel","tel",0],["ville","text",0]]}};
export const BRANDS = ["Hilton","Heineken","Adidas","PwC","Eiffage Énergie","Cuisines Schmidt","|","Pequignet","Schutzenberger","Pavillon Christofle","3B Immobilier","Diehl Metering"];
export const SCULPT_ROWS: { src: string; flex: string; v?: boolean; show?: boolean }[][] = [[{src:"sc-villa-sturm",flex:"1.5120"},{src:"sc-ensemble",flex:"1.4993"},{src:"sc-ballerines-nef",flex:"1.0000"}],[{src:"sc-affiche",flex:"0.6723",v:true},{src:"sc-structure",flex:"0.6667",v:true},{src:"sc-ballerine-rouge",flex:"0.6640",v:true},{src:"sc-danse-cathedrale",flex:"0.7500",v:true},{src:"sc-detail-rouge",flex:"0.7500",v:true},{src:"sc-portrait-nb",flex:"0.8264",v:true,show:true},{src:"sc-ballerines-nb",flex:"1.2870"}],[{src:"sc-cathedrale",flex:"1.4993"},{src:"sc-detail-cuivre",flex:"1.4993"},{src:"sc-detail-rose",flex:"1.0000"}]];
