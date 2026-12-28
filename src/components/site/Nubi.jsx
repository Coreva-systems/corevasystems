// Nubi, the CuidaCloud mascot. SiteMotion floats it in when it scrolls into view.
export default function Nubi({ style }) {
  return (
    <svg
      viewBox="0 0 200 170"
      data-anim="nubi"
      style={style}
      role="img"
      aria-label="Nubi saludando"
    >
      <path
        d="M164 100 Q182 88 183 68"
        fill="none"
        stroke="#1F6FB2"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle
        cx="183"
        cy="62"
        r="8"
        fill="#FFFFFF"
        stroke="#1F6FB2"
        strokeWidth="5"
      />
      <path
        d="M172 44 Q180 38 190 44"
        fill="none"
        stroke="#8FC1EA"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M52 138 C24 138 18 100 44 92 C40 62 74 46 96 60 C106 34 152 34 162 66 C190 64 196 110 170 120 C172 134 162 138 150 138 Z"
        fill="#FFFFFF"
        stroke="#1F6FB2"
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path
        d="M82 92 Q88 85 94 92"
        fill="none"
        stroke="#14304A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M116 92 Q122 85 128 92"
        fill="none"
        stroke="#14304A"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="76" cy="104" r="7" fill="#F6B9AE" />
      <circle cx="134" cy="104" r="7" fill="#F6B9AE" />
      <path d="M93 104 Q105 120 117 104 Z" fill="#14304A" />
      <path
        d="M99 111 Q105 115 111 111"
        fill="none"
        stroke="#E8604C"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
