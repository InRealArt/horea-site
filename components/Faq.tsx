import { FAQ } from "@/lib/data";

export default function Faq() {
  return (
    <section className="band" id="faq">
      <div className="in faq">
        <div>
          <h2>Questions fréquentes</h2>
          <p className="lead" style={{ marginTop: 18 }}>Acquérir une œuvre, commander un format, visiter l’atelier.</p>
          <a className="btn ghost" href="#contact">Poser une autre question</a>
        </div>
        <div id="faqlist">
          {FAQ.map(([q, a]) => (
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
