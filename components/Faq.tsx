import { getDictionary } from "@/app/[lang]/dictionaries";

export default async function Faq() {
  const { faq: t } = await getDictionary();
  return (
    <section className="band" id="faq">
      <div className="in faq">
        <div>
          <h2>{t.title}</h2>
          <p className="lead" style={{ marginTop: 18 }}>{t.lead}</p>
          <a className="btn ghost" href="#contact">{t.more}</a>
        </div>
        <div id="faqlist">
          {t.items.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p dangerouslySetInnerHTML={{ __html: a }} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
