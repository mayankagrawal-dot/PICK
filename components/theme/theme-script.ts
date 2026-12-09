/**
 * Runs before first paint. Applies an explicit theme the visitor chose earlier;
 * otherwise the CSS falls back to `prefers-color-scheme`. No flash either way.
 */
export const THEME_KEY = "pick-theme";

export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;
