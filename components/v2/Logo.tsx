/** KA </> monogram: white K, electric-cyan chevron A with a code tag, as in the brand portrait. */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      {/* K stem + upper arm (white) */}
      <path d="M8 16 L24 22 L24 90 L8 84 Z" fill="#f8fafc" />
      <path d="M24 60 L58 28 L72 28 L24 74 Z" fill="#f8fafc" />
      {/* K leg flowing into the A (cyan) */}
      <path d="M34 54 L46 44 L80 94 L64 94 Z" fill="#00f0ff" />
      {/* A chevron (cyan) */}
      <path d="M58 64 L84 22 L114 84 L100 90 L84 54 L68 78 Z" fill="#00f0ff" />
      {/* </> */}
      <text x="84" y="80" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="13" fontWeight="700" fill="#00f0ff">
        &lt;/&gt;
      </text>
    </svg>
  );
}
