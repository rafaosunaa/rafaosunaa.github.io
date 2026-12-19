const stars = [[12,27,1],[84,44,.7],[72,9,.8],[12,57,.6],[20,12,.5],[91,26,.4]]

export function MailArt({ copied }: { copied: boolean }) {
  return <svg className="mail-art" viewBox="0 0 96 76" aria-hidden="true" shapeRendering="crispEdges">
    <defs>
      <pattern id="mail-dots" width="2" height="2" patternUnits="userSpaceOnUse">
        <path fill="var(--mail-dark)" opacity=".42" d="M0 0h1v1H0zM1 1h1v1H1z"/>
      </pattern>
    </defs>
    {stars.map(([x,y,k],i) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
      <path className="mail-spark" style={{animationDelay:-i*.49+'s'}} fill={i%2?'var(--light-ink)':'var(--hot-light)'} d="M-1-4h2v3h3v2H1v3h-2V1h-3v-2h3z"/>
    </g>)}
    <path fill="var(--mail-dark)" d="M26 69h44v1h4v2h-4v1H26v-1h-4v-2h4z"/>
    <g className="mail-float" stroke="var(--mail-dark)" strokeWidth="1.5" strokeLinejoin="bevel">
      <path fill="var(--mail-shade)" d="M19 33 46 17h4l27 16v29H19z"/>
      <g className="mail-letter">
        <path fill="#fff9e6" d="M26 44V12h44v32L48 56z"/>
        <path stroke="none" fill="#ddd7c4" d="M27 13h42v2H27zM67 15h2v27h-2z"/>
        <path stroke="none" fill="var(--mail-blue)" d="M30 17h3v1h-3zM35 17h3v1h-3zM58 17h8v1h-8zM36 38h24v1H36zM40 41h16v1H40z"/>
        <g key={String(copied)} className="mail-symbol" stroke="none" fill="var(--mail-shade)">
          {copied ? <path d="M40 27h3v2h2v2h2v-3h2v-3h2v-3h2v-2h4v3h-2v3h-2v3h-2v3h-2v3h-5v-2h-2v-2h-2z"/> :
            <path fillRule="evenodd" d="M44 19h8v1h2v2h2v2h1v6h-1v2h-6v-1h-2v1h-4v-2h-1v-5h1v-2h7v1h1v6h2v-7h-2v-2h-8v1h-2v2h-1v7h2v2h8v2h-9v-1h-2v-2h-1v-2h-1v-6h1v-2h2v-2h3zM46 25h3v4h-3z"/>}
        </g>
      </g>
      <path fill="var(--mail-blue)" d="M19 33 48 51 77 33v30H19z"/>
      <path stroke="none" fill="url(#mail-dots)" d="M20 36 48 52 76 36v26H20z"/>
      <path fill="var(--mail-blue)" d="M19 61 44 45h8l25 16v3H19z"/>
      <path stroke="none" fill="var(--mail-glint)" d="M20 61 44 46h8l22 14-22-12h-8L20 63zM20 36l19 11-2 1-15-9v18l-2 1z"/>
      <path stroke="none" fill="var(--mail-shade)" d="M22 61h51v-2l3 2v2H20z"/>
      <path stroke="none" fill="var(--mail-glint)" d="M27 59h6v1h-6zM35 59h3v1h-3z"/>
    </g>
  </svg>
}
