// The door of the logo swings open and the page appears behind it. Pure CSS,
// so it never waits for JavaScript. site.css hides it after the first visit.
export default function LoadingScreen() {
  return (
    <div className="loading-screen" aria-hidden="true">
      <svg width="230" height="230" viewBox="2 2 116 116" overflow="visible">
        <rect x="42" y="26" width="56" height="68" fill="#FFE7A3" />
        <path d="M18 4H98V26H42V94H98V116H18Z" fill="#8E78F5" />
        <g className="loading-door">
          <rect x="42" y="26" width="56" height="68" fill="#FFFFFF" />
          <circle cx="89" cy="61" r="3.4" fill="#16142E" />
        </g>
      </svg>
    </div>
  );
}
