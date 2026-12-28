import { translator } from "@/lib/translator";

export default function ShopScene({ lang, view: v }) {
  const L = translator(lang);

  return (
    <svg
      role="img"
      aria-label={L(
        "Un local que abre en internet, paso a paso",
        "A shop opening online, step by step"
      )}
      viewBox="0 0 560 520"
      style={{
        display: "block",
        width: "100%",
        height: "auto",
        background: v.sky,
        transition: "all .55s cubic-bezier(.2,.7,.2,1)",
      }}
    >
      <g
        style={{
          opacity: v.night,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <circle cx="516" cy="40" r="22" fill="#FFE7A3" />
        <g fill="#FFFFFF">
          <circle cx="60" cy="60" r="3" />
          <circle cx="150" cy="100" r="2.5" />
          <circle cx="250" cy="44" r="3" />
          <circle cx="400" cy="120" r="2.5" />
        </g>
      </g>
      <rect x="0" y="470" width="560" height="50" fill="#D6D5E0" />
      <rect x="0" y="504" width="560" height="16" fill="#16142E" />
      <rect
        x="30"
        y="150"
        width="300"
        height="320"
        style={{
          fill: v.wall,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      />
      <rect
        x="22"
        y="136"
        width="316"
        height="18"
        style={{
          fill: v.trim,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      />
      <g
        style={{
          opacity: v.built,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <rect x="48" y="172" width="264" height="56" fill="#FFFFFF" />
        <text
          x="180"
          y="209"
          textAnchor="middle"
          fontSize={v.signSize}
          fontWeight="700"
          fill="#16142E"
        >
          {v.shown}
        </text>
      </g>
      <rect
        x="52"
        y="262"
        width="160"
        height="136"
        style={{
          fill: v.glass,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      />
      <g
        style={{
          opacity: v.built,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
        fill={v.col}
      >
        <rect x="66" y="346" width="34" height="46" />
        <circle cx="126" cy="370" r="21" />
        <path d="M156 392l22-52 22 52z" />
        <rect x="52" y="391" width="160" height="7" fill="#16142E" />
      </g>
      <g
        style={{
          opacity: v.closed,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <path d="M52 276H212" stroke="#8D89A3" strokeWidth="3" />
        <path d="M52 291H212" stroke="#8D89A3" strokeWidth="3" />
        <path d="M52 306H212" stroke="#8D89A3" strokeWidth="3" />
        <path d="M52 321H212" stroke="#8D89A3" strokeWidth="3" />
        <path d="M52 336H212" stroke="#8D89A3" strokeWidth="3" />
        <path d="M52 351H212" stroke="#8D89A3" strokeWidth="3" />
        <path d="M52 366H212" stroke="#8D89A3" strokeWidth="3" />
        <path d="M52 381H212" stroke="#8D89A3" strokeWidth="3" />
      </g>
      <g
        style={{
          opacity: v.built,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <rect x="46.0" y="246" width="21.500" height="28" fill="#16142E" />
        <rect x="67.5" y="246" width="21.500" height="28" fill="#FFFFFF" />
        <rect x="89.0" y="246" width="21.500" height="28" fill="#16142E" />
        <rect x="110.5" y="246" width="21.500" height="28" fill="#FFFFFF" />
        <rect x="132.0" y="246" width="21.500" height="28" fill="#16142E" />
        <rect x="153.5" y="246" width="21.500" height="28" fill="#FFFFFF" />
        <rect x="175.0" y="246" width="21.500" height="28" fill="#16142E" />
        <rect x="196.5" y="246" width="21.500" height="28" fill="#FFFFFF" />
      </g>
      <rect x="238" y="270" width="70" height="200" fill="#FFE7A3" />
      <g
        style={{
          transformOrigin: "238px 370px",
          transform: v.leaf,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <rect x="238" y="270" width="70" height="200" fill="#16142E" />
        <circle cx="296" cy="374" r="5" fill="#FFFFFF" />
      </g>
      <g
        style={{
          opacity: v.plan,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
        fill="none"
        stroke="#4338CA"
        strokeWidth="4"
        strokeDasharray="12 9"
      >
        <rect x="14" y="120" width="332" height="352" />
        <rect x="42" y="166" width="276" height="68" />
        <rect x="42" y="246" width="180" height="162" />
      </g>
      <g
        style={{
          opacity: v.plan,
          transformOrigin: "455px 330px",
          transform: "rotate(4deg)",
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <rect x="372" y="236" width="166" height="190" fill="#FFFFFF" />
        <text x="392" y="276" fontSize="25" fontWeight="700" fill="#16142E">
          {L("Propuesta", "Proposal")}
        </text>
        <path
          d="M392 302h124M392 326h124M392 350h84"
          stroke="#A9A7BD"
          strokeWidth="7"
        />
        <rect x="392" y="374" width="124" height="34" fill="#FFC02E" />
        <text
          x="454"
          y="398"
          textAnchor="middle"
          fontSize="21"
          fontWeight="700"
          fill="#16142E"
        >
          {L("su precio", "your price")}
        </text>
      </g>
      <g
        style={{
          opacity: v.built,
          transform: v.phone,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <rect x="376" y="196" width="156" height="280" rx="24" fill="#16142E" />
        <rect x="386" y="208" width="136" height="256" rx="14" fill="#FFFFFF" />
        <path
          d="M386 222a14 14 0 0 1 14-14h108a14 14 0 0 1 14 14v84H386z"
          fill={v.col}
        />
        <text
          x="454"
          y={v.y1}
          textAnchor="middle"
          fontSize={v.phoneSize}
          fontWeight="700"
          fill={v.ink}
        >
          {v.line1}
        </text>
        <text
          x="454"
          y="284"
          textAnchor="middle"
          fontSize={v.phoneSize}
          fontWeight="700"
          fill={v.ink}
        >
          {v.line2}
        </text>
        <path d="M402 330h104M402 350h72" stroke="#A9A7BD" strokeWidth="8" />
        <rect x="402" y="374" width="48" height="36" fill={v.col} />
        <rect x="458" y="374" width="48" height="36" fill={v.col} />
        <rect x="402" y="422" width="104" height="30" rx="8" fill="#16142E" />
        <text
          x="454"
          y="443"
          textAnchor="middle"
          fontSize="17"
          fontWeight="700"
          fill="#FFFFFF"
        >
          WhatsApp
        </text>
      </g>
      <g
        style={{
          opacity: v.hello,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <rect x="196" y="30" width="300" height="58" rx="20" fill="#FFFFFF" />
        <path d="M220 86h26l-22 22z" fill="#FFFFFF" />
        <text
          x="346.0"
          y="67.0"
          textAnchor="middle"
          fontSize="24"
          fontWeight="600"
          fill="#16142E"
        >
          {L("Hola, tengo un negocio", "Hi, I have a shop")}
        </text>
      </g>
      <g
        style={{
          opacity: v.night,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <rect x="30" y="34" width="214" height="58" rx="20" fill="#FFFFFF" />
        <path d="M54 90h26l-22 22z" fill="#FFFFFF" />
        <text
          x="137.0"
          y="71.0"
          textAnchor="middle"
          fontSize="24"
          fontWeight="600"
          fill="#16142E"
        >
          {L("¿Tienen abierto?", "Are you open?")}
        </text>
      </g>
      <g
        style={{
          opacity: v.night,
          transition: "all .55s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        <rect x="330" y="84" width="186" height="58" rx="20" fill="#C9F2D9" />
        <path d="M468 140h26l18 22z" fill="#C9F2D9" />
        <text
          x="423.0"
          y="121.0"
          textAnchor="middle"
          fontSize="24"
          fontWeight="600"
          fill="#16142E"
        >
          {L("Quiero dos", "I want two")}
        </text>
      </g>
    </svg>
  );
}
