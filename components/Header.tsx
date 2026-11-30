import { MobileMenu } from "@/components/nav/MobileMenu";

const LINKS = [
  { href: "#oeuvres", label: "Œuvres" },
  { href: "#artiste", label: "L’artiste" },
  { href: "#opera", label: "Photographie" },
  { href: "#sculpture", label: "Sculpture" },
  { href: "#parcours", label: "Parcours" },
  { href: "#presse", label: "Presse" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header>
      <div className="nav">
        <a className="logo" href="#top" aria-label="HORÉA, accueil">HORÉA</a>
        <nav aria-label="Navigation principale">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <MobileMenu
          links={LINKS}
          openLabel="Ouvrir le menu"
          closeLabel="Fermer le menu"
          buttonClassName="mm-btn"
          panelClassName="mm-panel"
          linkClassName="mm-link"
        />
      </div>
    </header>
  );
}
