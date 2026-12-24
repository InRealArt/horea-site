// Position de lecture conservée au changement de langue (voir LanguageSwitch).
export const NAV_HEIGHT = 72; // scroll-padding-top de horea.css
export const POSITION_KEY = "lang-switch-position";
// Par rang et non par id : le hero et Heritage n’en ont pas, et l’ordre est le même dans les deux langues.
export const SECTIONS = "main > section";

/**
 * Script intégré à la page, placé après les sections : il se replace avant le premier affichage, sans attendre React.
 * data-restored indique aux animations de ne pas masquer ce qui est déjà à l’écran.
 */
export const RESTORE_SCRIPT = `try{var v=sessionStorage.getItem("${POSITION_KEY}");if(v){sessionStorage.removeItem("${POSITION_KEY}");var p=JSON.parse(v),s=document.querySelectorAll("${SECTIONS}")[p.index];if(s){var r=s.getBoundingClientRect();document.documentElement.dataset.restored="";window.scrollTo({top:window.scrollY+r.top+p.ratio*r.height-${NAV_HEIGHT},behavior:"instant"})}}}catch(e){}`;
