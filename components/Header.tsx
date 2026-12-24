import { getDictionary, getLocale } from "@/app/[lang]/dictionaries";
import { MobileMenu } from "@/components/nav/MobileMenu";

const ANCHORS = ["oeuvres", "artiste", "opera", "sculpture", "parcours", "presse", "faq", "contact"] as const;

export default async function Header() {
  const { header: t } = await getDictionary();
  const other = (await getLocale()) === "fr" ? "en" : "fr";
  const links = ANCHORS.map((id) => ({ href: `#${id}`, label: t.nav[id] }));

  return (
    <header>
      <div className="nav">
        <a className="logo" href="#top" aria-label={t.home}>HORÉA</a>
        <nav aria-label={t.mainNav}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        {/* Lien ordinaire : la page est rechargée dans l’autre langue, animations et formulaires repartent de zéro. */}
        <a className="lang" href={`/${other}`} hrefLang={other} lang={other} aria-label={`${other.toUpperCase()}, ${t.switchLanguage}`}>
          {other.toUpperCase()}
        </a>
        <MobileMenu
          links={links}
          openLabel={t.openMenu}
          closeLabel={t.closeMenu}
          buttonClassName="mm-btn"
          panelClassName="mm-panel"
          linkClassName="mm-link"
        />
      </div>
    </header>
  );
}
