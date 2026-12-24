import { getDictionary } from "@/app/[lang]/dictionaries";

export default async function Footer() {
  const { footer: t, header } = await getDictionary();
  return (
    <footer className="band">
      <div className="in">
        <div>
          <div className="logo" style={{ margin: 0 }}>HORÉA</div>
          <p style={{ color: "#b7afa4", marginTop: 6 }}>{t.tagline}</p>
        </div>
        <div>
          <a href="#oeuvres">{t.works}</a> · <a href="#faq">{header.nav.faq}</a> · <a href="#contact">{header.nav.contact}</a>
        </div>
        <div style={{ color: "#b7afa4" }}>{t.rights}</div>
      </div>
    </footer>
  );
}
