"use client";

import { type ComponentProps, type MouseEvent } from "react";
import { NAV_HEIGHT, POSITION_KEY, SECTIONS } from "@/lib/lang-position";

function remember(event: MouseEvent) {
  // Ouverture dans un autre onglet ou une autre fenêtre : la page courante ne bouge pas.
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  // Le stockage peut être bloqué par le navigateur : on change alors de langue sans mémoriser.
  try {
    sessionStorage.removeItem(POSITION_KEY);
    if (window.scrollY === 0) return;
    const sections = [...document.querySelectorAll(SECTIONS)];
    // 1 px de tolérance : après une ancre, le haut de la section peut tomber à une fraction de pixel sous la barre.
    const index = sections.findLastIndex((s) => s.getBoundingClientRect().top <= NAV_HEIGHT + 1);
    if (index < 0) return;
    const { top, height } = sections[index].getBoundingClientRect();
    sessionStorage.setItem(POSITION_KEY, JSON.stringify({ index, ratio: (NAV_HEIGHT - top) / height }));
  } catch {}
}

/**
 * Lien ordinaire : la page est rechargée dans l’autre langue, animations et formulaires repartent de zéro.
 * On se replace ensuite dans la section qu’on lisait (et non au même pixel, les textes n’ayant pas la même longueur).
 */
export function LanguageSwitch(props: ComponentProps<"a">) {
  return <a {...props} onClick={remember} />;
}
