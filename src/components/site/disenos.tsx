/** Diseños de muestra originales. Se sustituyen por los del catálogo. */

type Tintas = { tinta: string; fondo: string };

export function NoManches({ tinta, fondo }: Tintas) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <path
        transform="translate(200 200) scale(0.9 1) translate(-200 -200)"
        d="M314.4,200C309.3,216.2 392.3,229.1 389.5,237.8C386.7,246.6 315.9,233.9 300.4,243.9C284.9,253.9 322.0,281.7 312.0,287.9C302.0,294.1 267.6,267.8 250.4,275.1C233.3,282.3 239.7,322.8 226.2,324.0C212.7,325.2 203.2,283.3 182.9,281.0C162.5,278.8 136.2,316.9 124.4,312.7C112.5,308.4 142.9,267.4 123.8,259.8C104.6,252.3 34.6,282.6 28.6,274.9C22.7,267.2 94.2,236.1 94.0,221.2C93.9,206.2 28.4,208.6 27.9,200.0C27.4,191.5 86.2,191.0 91.6,178.4C97.0,165.7 48.5,144.2 55.1,136.7C61.7,129.2 113.7,155.1 124.5,140.8C135.4,126.5 97.9,69.9 109.5,65.3C121.1,60.7 159.9,113.2 182.6,118.0C205.4,122.8 210.9,86.4 223.4,89.3C235.9,92.3 225.3,129.9 245.1,132.8C265.0,135.7 313.0,98.4 322.7,103.7C332.4,109.0 275.0,148.5 293.5,159.1C312.0,169.8 411.0,148.8 415.2,157.0C419.4,165.2 319.5,183.8 314.4,200Z"
        fill={fondo}
      />
      <g
        fontWeight={900}
        textAnchor="middle"
        fill={tinta}
        transform="rotate(-6 200 200)"
      >
        <text x="200" y="196" fontSize="104">
          NO
        </text>
        <text
          x="200"
          y="268"
          fontSize="66"
          textLength="350"
          lengthAdjust="spacingAndGlyphs"
        >
          MANCHES
        </text>
      </g>
    </svg>
  );
}

export function Ajolote({
  cuerpo,
  branquias,
  tinta,
}: {
  cuerpo: string;
  branquias: string;
  tinta: string;
}) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <path
        d="M112 170Q60 140 34 96M100 200Q50 196 14 172M108 232Q64 252 26 252M288 170Q340 140 366 96M300 200Q350 196 386 172M292 232Q336 252 374 252"
        stroke={branquias}
        strokeWidth="22"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M200 108C286 108 318 158 314 206C310 262 260 284 200 284S90 262 86 206C82 158 114 108 200 108Z"
        fill={cuerpo}
      />
      <path
        d="M128 262Q104 330 150 384Q200 398 250 384Q296 330 272 262Z"
        fill={cuerpo}
      />
      <path
        d="M146 312q-22 10-34 0M254 312q22 10 34 0"
        stroke={branquias}
        strokeWidth="13"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="138" cy="192" r="13" fill={tinta} />
      <circle cx="262" cy="192" r="13" fill={tinta} />
      <path
        d="M168 218Q200 246 232 218"
        stroke={tinta}
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="118" cy="222" r="14" fill={branquias} />
      <circle cx="282" cy="222" r="14" fill={branquias} />
    </svg>
  );
}

export function MiAbue({ tinta, fondo }: Tintas) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      <g fontWeight={900} textAnchor="middle">
        {[
          { texto: "MI ABUE", y: 120, ancho: 330, color: tinta },
          { texto: "COCINA", y: 206, ancho: 360, color: fondo },
          { texto: "MEJOR", y: 286, ancho: 330, color: tinta },
        ].map(({ texto, y, ancho, color }) => (
          <text
            key={texto}
            x="200"
            y={y}
            fontSize="72"
            fill={color}
            textLength={ancho}
            lengthAdjust="spacingAndGlyphs"
          >
            {texto}
          </text>
        ))}
      </g>
      <path d="M80 318H320Q314 380 200 380T80 318Z" fill={fondo} />
    </svg>
  );
}
