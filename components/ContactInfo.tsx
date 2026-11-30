"use client";
/* eslint-disable @next/next/no-img-element */
import { dims } from "@/lib/image-sizes";
import { asset } from "@/lib/assets";
import { useEffect, useRef } from "react";

/** Image « héritage » dimensionnée sur la hauteur du bloc d'adresse. */
export default function ContactInfo() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const size = () => {
      const c = wrap.current;
      const im = c?.querySelector<HTMLImageElement>(".cheritage");
      const d = c?.querySelector<HTMLElement>(":scope>div");
      const a = d?.querySelector("b")?.getBoundingClientRect();
      const z = d?.querySelector(".links span:last-child")?.getBoundingClientRect();
      if (!c || !im || !d || !a || !z) return;
      c.classList.remove("stack");
      im.style.width = im.style.height = im.style.marginTop = "";
      const top = d.getBoundingClientRect().top;
      const tw = Math.max(...[...d.querySelectorAll<HTMLElement>("b,p,.links span")].map((e) => e.scrollWidth || e.getBoundingClientRect().width));
      const room = c.clientWidth - tw - 40;
      let h = Math.round(z.bottom - a.top);
      if (innerWidth <= 520 || room < 140) {
        c.classList.add("stack");
        const wd = Math.min(260, c.clientWidth);
        im.style.width = im.style.height = wd + "px";
        im.style.marginTop = "24px";
        return;
      }
      h = Math.min(h, room);
      im.style.width = im.style.height = h + "px";
      im.style.marginTop = Math.round(a.top - top + 2) + "px";
    };
    size();
    addEventListener("load", size);
    addEventListener("resize", size);
    document.fonts?.ready.then(size);
    return () => {
      removeEventListener("load", size);
      removeEventListener("resize", size);
    };
  }, []);

  return (
    <div className="cinfo" ref={wrap}>
      <div>
        <p style={{ margin: "22px 0 0", lineHeight: 1.6 }}>
          <b style={{ fontWeight: 500 }}>Atelier-Galerie HORÉA</b><br />
          11 rue des Juifs, 67000 Strasbourg<br />
          <span style={{ color: "var(--gold)" }}>Sur rendez-vous</span>
        </p>
        <div className="links">
          <span>E-mail : <a href="mailto:horeagalerie@gmail.com">horeagalerie@gmail.com</a></span>
          <span>Facebook : <a href="https://www.facebook.com/horea.artiste">Horea Artiste</a></span>
          <span>Instagram : <a href="https://www.instagram.com/horeartiste">@horeartiste</a></span>
          <span>E-commerce : <a href="https://www.alsace-rebelle.com">alsace-rebelle.com</a></span>
        </div>
      </div>
      <img className="cheritage" src={asset("/img/horea-heritage.webp")} {...dims("img/horea-heritage")} alt="HORÉA artiste &amp; l’Héritage, la cour de l’atelier-galerie" loading="lazy" />
    </div>
  );
}
