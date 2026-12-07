/**
 * Language-switch transition, shared by both designs (v2 at `/`, v1 at `/v1` and `/ar`).
 * Switching language crosses root layouts, so it is always a full page load: each design
 * covers the page before leaving (see useLangSwitch), and the page it lands on starts with
 * its own cover already up, set by this <head> script before first paint.
 */

/** sessionStorage key: set while leaving, read once by the next page's <head> script. */
export const LANG_SWITCH_KEY = 'ka-lang-switch';

/**
 * Runs in <head>. If we arrived through a language switch, mark <html data-switch="in"> so
 * the cover is up at first paint. Skipped when the first-visit intro plays (that already
 * covers the page) or motion is reduced. The timeout clears the cover if the app's
 * JavaScript never arrives.
 */
export const LANG_SWITCH_SCRIPT = `(function(){try{var h=document.documentElement;if(!sessionStorage.getItem("${LANG_SWITCH_KEY}"))return;sessionStorage.removeItem("${LANG_SWITCH_KEY}");if(h.getAttribute("data-intro")==="play"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;h.setAttribute("data-switch","in");setTimeout(function(){if(h.getAttribute("data-switch")==="in")h.removeAttribute("data-switch")},6000)}catch(e){}})()`;
