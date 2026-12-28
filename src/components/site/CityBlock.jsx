// The block our door opens onto: a small elevation drawing in one line weight.
const GROUND = 200;

function Windows({ x, y, cols, rows, w, h, gapX, gapY }) {
  let d = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      d += `M${x + c * (w + gapX)} ${y + r * (h + gapY)}h${w}v${h}h${-w}z`;
    }
  }
  return <path d={d} className="block-glass" />;
}

function Arches({ x, count, w, gap, top }) {
  let d = "";
  for (let i = 0; i < count; i++) {
    const left = x + i * (w + gap);
    d += `M${left} ${GROUND}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${GROUND}`;
  }
  return <path d={d} className="block-glass" />;
}

const Wall = ({ x, w, h }) => (
  <rect x={x} y={GROUND - h} width={w} height={h} />
);

export default function CityBlock() {
  return (
    <svg
      aria-hidden="true"
      className="city-block"
      viewBox="0 0 1600 202"
      preserveAspectRatio="xMidYMax slice"
    >
      <path
        className="block-far"
        d="M0 176 210 122 330 92l22 10 26-8 150 62 200 20 190-44 128-58 20 9 24-7 150 70 180 20 170 10V200H0z"
      />

      {/* Tiled-roof house */}
      <Wall x={20} w={170} h={66} />
      <path d="M8 134l18-28h158l18 28z" />
      <path d="M44 134l9-28M68 134l5-28M92 134l2-28M118 134l-2-28M142 134l-5-28M166 134l-9-28" />
      <path className="block-glass" d="M40 152h28v28H40zM142 152h28v28h-28z" />
      <path d="M49 152v28M59 152v28M151 152v28M161 152v28" />
      <Arches x={92} count={1} w={28} gap={0} top={150} />

      {/* Offices */}
      <Wall x={190} w={96} h={160} />
      <Windows
        x={202}
        y={52}
        cols={4}
        rows={7}
        w={12}
        h={10}
        gapX={8}
        gapY={7}
      />
      <path className="block-glass" d="M226 180h24v20h-24z" />

      {/* Shop */}
      <Wall x={286} w={134} h={82} />
      <path d="M280 146h146v8H280zM300 126h106v12H300z" />
      <path
        className="block-glass"
        d="M298 162h50v38h-50zM358 162h48v38h-48z"
      />
      <path d="M382 162v38" />

      {/* Glass tower */}
      <path d="M420 200V44l70-26v182z" />
      <path d="M437 200V38M455 200V31M473 200V24M420 72h70M420 98h70M420 124h70M420 150h70M420 176h70" />

      {/* Arcade */}
      <Wall x={490} w={220} h={92} />
      <path d="M484 104h232v6H484zM490 146h220" />
      <Windows
        x={508}
        y={118}
        cols={5}
        rows={1}
        w={18}
        h={20}
        gapX={24}
        gapY={0}
      />
      <Arches x={500} count={5} w={32} gap={10} top={154} />

      {/* Coreva: the logo, one more door on the block */}
      <g className="block-coreva">
        <path d="M742 58h101v28h-71v86h71v28H742z" />
        <path className="block-coreva-door" d="M772 86l38 13v86l-38-13z" />
      </g>

      {/* Clinic */}
      <Wall x={880} w={150} h={104} />
      <path d="M874 96h162v6H874z" />
      <Windows
        x={896}
        y={114}
        cols={4}
        rows={2}
        w={20}
        h={14}
        gapX={13}
        gapY={10}
      />
      <path className="block-glass" d="M932 170h46v30h-46z" />
      <path d="M955 170v30M950 72h10v7h7v10h-7v7h-10v-7h-7V79h7z" />

      {/* Apartments */}
      <Wall x={1030} w={104} h={142} />
      <Windows
        x={1044}
        y={70}
        cols={3}
        rows={4}
        w={18}
        h={15}
        gapX={11}
        gapY={13}
      />
      <path d="M1040 88h84M1040 116h84M1040 144h84M1040 172h84" />
      <path className="block-glass" d="M1072 180h20v20h-20z" />

      {/* Workshop */}
      <path d="M1134 200v-72l46-24v24l46-24v24l46-24v96z" />
      <path
        className="block-glass"
        d="M1152 150h44v50h-44zM1212 150h44v24h-44z"
      />
      <path d="M1152 162h44M1152 174h44M1152 186h44M1234 150v24" />

      {/* Tower */}
      <Wall x={1272} w={76} h={184} />
      <path d="M1288 16V6h44v10" />
      <Windows
        x={1284}
        y={30}
        cols={3}
        rows={9}
        w={12}
        h={9}
        gapX={8}
        gapY={8}
      />
      <path className="block-glass" d="M1300 184h20v16h-20z" />

      {/* Row houses */}
      <Wall x={1348} w={84} h={72} />
      <path d="M1342 122h96v6h-96z" />
      <path
        className="block-glass"
        d="M1362 144h20v22h-20zM1398 150h20v50h-20z"
      />
      <Wall x={1432} w={150} h={60} />
      <path d="M1424 140l16-24h134l16 24z" />
      <path
        className="block-glass"
        d="M1450 154h24v24h-24zM1540 154h24v24h-24z"
      />
      <Arches x={1494} count={1} w={26} gap={0} top={152} />

      <path d="M0 201H1600" />
    </svg>
  );
}
