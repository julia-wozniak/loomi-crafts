import type { ReactNode, SVGProps } from 'react';
import { motion } from 'framer-motion';

/*
 * Line illustrations in the wax and stone style.
 * Strokes use currentColor (Wick in light mode, light text in dark mode),
 * fills and accents read the theme variables, so they follow dark mode too.
 */

const HONEY = 'hsl(var(--gold))';
const HONEY_LIGHT = 'hsl(var(--gold-light))';
const GYPSUM = 'hsl(var(--secondary))';
const BONE = 'hsl(var(--cream))';
const ROSE = 'hsl(12 37% 76%)';

type IllustrationProps = { className?: string };

const Frame = ({
  children,
  viewBox = '0 0 400 280',
  className,
  ...rest
}: { children: ReactNode; viewBox?: string; className?: string } & SVGProps<SVGSVGElement>) => (
  <motion.svg
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.3 }}
    viewBox={viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    className={className ?? 'block w-full max-w-[18rem] md:max-w-xs mx-auto mt-8 text-foreground'}
    {...(rest as object)}
  >
    {children}
  </motion.svg>
);

const hex = (cx: number, cy: number, r = 22) => {
  const w = r * 0.866;
  return `M${cx} ${cy - r} L${cx + w} ${cy - r / 2} L${cx + w} ${cy + r / 2} L${cx} ${cy + r} L${cx - w} ${cy + r / 2} L${cx - w} ${cy - r / 2} Z`;
};

const star = (cx: number, cy: number, outer: number, inner: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((-90 + i * 36) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
};

const Flame = ({ x, y, size = 1 }: { x: number; y: number; size?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <circle cx={0} cy={-18} r={26} fill={HONEY_LIGHT} opacity={0.18} stroke="none" />
    <path d="M0 0 C-8 -10 -7 -22 0 -36 C7 -22 8 -10 0 0 Z" fill={HONEY_LIGHT} stroke={HONEY} />
    <path d="M0 -4 C-3 -9 -3 -14 0 -20 C3 -14 3 -9 0 -4 Z" fill={BONE} stroke="none" />
  </g>
);

const Ground = ({ y = 240, x1 = 40, x2 = 360 }: { y?: number; x1?: number; x2?: number }) => (
  <path d={`M${x1} ${y} H${x2}`} opacity={0.5} />
);

/* Why beeswax: honeycomb, a bee and a lit ribbed pillar */
export const BeeswaxIllustration = ({ className }: IllustrationProps) => {
  const cells: [number, number, boolean][] = [
    [111, 117, false], [149, 117, true],
    [92, 150, true], [130, 150, true], [168, 150, false],
    [111, 183, false], [149, 183, true],
    [130, 216, false],
  ];
  return (
    <Frame className={className}>
      <Ground />
      {cells.map(([cx, cy, filled], i) => (
        <path key={i} d={hex(cx, cy)} fill={filled ? HONEY_LIGHT : GYPSUM} fillOpacity={filled ? 0.55 : 1} />
      ))}
      <path d={hex(149, 117, 12)} opacity={0.4} />
      <path d={hex(130, 150, 12)} opacity={0.4} />

      {/* bee and its flight path */}
      <path d="M54 92 C40 70 70 52 86 70" strokeDasharray="2 6" opacity={0.6} />
      <g transform="translate(96 66) rotate(-18)">
        <ellipse cx={0} cy={-9} rx={6} ry={9} fill={BONE} opacity={0.9} />
        <ellipse cx={8} cy={-8} rx={5} ry={8} fill={BONE} opacity={0.9} />
        <ellipse cx={4} cy={2} rx={10} ry={7} fill={HONEY_LIGHT} />
        <path d="M1 -4.5 V8.5 M6 -4.5 V8.5" />
        <circle cx={15} cy={1} r={3.5} fill="currentColor" />
      </g>

      {/* ribbed pillar candle */}
      <path d="M240 114 Q270 104 300 114 V236 Q270 242 240 236 Z" fill={HONEY_LIGHT} fillOpacity={0.35} />
      {[252, 264, 276, 288].map((x) => (
        <path key={x} d={`M${x} ${112 - (x === 264 || x === 276 ? 3 : 1)} V${238 + (x === 264 || x === 276 ? 2 : 1)}`} opacity={0.45} />
      ))}
      <path d="M270 108 V96" />
      <Flame x={270} y={94} />

      {/* dried grass */}
      <path d="M335 240 C333 200 338 160 346 128" />
      <ellipse cx={347} cy={118} rx={4} ry={11} fill={BONE} transform="rotate(12 347 118)" />
      <path d="M337 190 C346 182 352 176 358 166" opacity={0.7} />
      <ellipse cx={360} cy={159} rx={3} ry={8} fill={BONE} transform="rotate(30 360 159)" />
    </Frame>
  );
};

/* Candle care: a vessel candle and a brass wick trimmer */
export const CandleCareIllustration = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <Ground />
    {/* small tray with a trimmed wick */}
    <ellipse cx={92} cy={232} rx={34} ry={7} fill={GYPSUM} />
    <path d="M84 229 l8 -3 l2 2" />

    {/* vessel candle */}
    <path d="M150 140 H250 V225 Q250 238 237 238 H163 Q150 238 150 225 Z" fill={GYPSUM} />
    <ellipse cx={200} cy={150} rx={50} ry={6} fill={HONEY_LIGHT} fillOpacity={0.4} />
    <path d="M200 150 V138 q0 -3 3 -4" />
    {/* 5 mm hint */}
    <path d="M186 150 V138 M183 138 H189 M183 150 H189" opacity={0.5} />

    {/* wick trimmer */}
    <g stroke={HONEY}>
      <path d="M225 128 L291 79" />
      <circle cx={298} cy={72} r={9} />
      <path d="M225 128 L305 99" />
      <circle cx={314} cy={96} r={9} />
      <path d="M225 128 L207 135 L204 142 L217 139 Z" fill={HONEY_LIGHT} />
      <circle cx={225} cy={128} r={3} fill={HONEY_LIGHT} />
    </g>

    {/* matches */}
    <rect x={288} y={220} width={46} height={18} rx={2} fill={BONE} />
    <path d="M294 226 H328" opacity={0.4} />
    <path d="M296 212 L336 204" />
    <circle cx={339} cy={203.5} r={3} fill={HONEY} stroke="none" />
  </Frame>
);

/* Custom order: star, heart and oval trays, pigments and a pencil */
export const CustomOrderIllustration = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    {/* pigment swatches */}
    <circle cx={58} cy={58} r={9} fill={HONEY_LIGHT} />
    <circle cx={82} cy={58} r={9} fill={ROSE} />
    <circle cx={106} cy={58} r={9} fill={GYPSUM} />

    {/* star tray */}
    <polygon points={star(120, 150, 56, 28)} fill={GYPSUM} />
    <polygon points={star(120, 150, 44, 22)} strokeDasharray="3 5" opacity={0.5} />

    {/* marbled heart tray */}
    <path d="M220 200 C178 172 176 137 199 132 C212 129 220 139 220 148 C220 139 228 129 241 132 C264 137 262 172 220 200 Z" fill={ROSE} fillOpacity={0.6} />
    <path d="M196 148 C206 156 214 150 222 160 S238 166 244 156" opacity={0.45} />
    <path d="M204 172 C212 168 222 176 232 170" opacity={0.35} />

    {/* oval tray */}
    <rect x={284} y={56} width={60} height={112} rx={30} fill={GYPSUM} transform="rotate(14 314 112)" />
    <rect x={294} y={66} width={40} height={92} rx={20} strokeDasharray="3 5" opacity={0.5} transform="rotate(14 314 112)" />

    {/* pencil */}
    <g transform="rotate(-18 310 226)">
      <rect x={262} y={220} width={84} height={12} rx={1.5} fill={BONE} />
      <path d="M274 220 V232" />
      <path d="M346 220 L362 226 L346 232" fill={HONEY_LIGHT} />
    </g>
    {/* sketch line */}
    <path d="M60 236 C90 222 120 244 150 230 S200 226 220 236" opacity={0.4} strokeDasharray="1 5" />
  </Frame>
);

/* Contact: envelope with a beeswax seal, a tealight and lavender */
export const ContactIllustration = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <Ground />
    {/* lavender */}
    <path d="M82 240 C84 200 90 160 100 112" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <ellipse
        key={i}
        cx={99 - i * 1.8 + (i % 2 ? 5 : -5)}
        cy={116 + i * 11}
        rx={3}
        ry={6}
        fill={GYPSUM}
        transform={`rotate(${i % 2 ? 30 : -30} ${99 - i * 1.8 + (i % 2 ? 5 : -5)} ${116 + i * 11})`}
      />
    ))}

    {/* envelope back, open flap, card, front pocket */}
    <rect x={140} y={120} width={150} height={100} rx={3} fill={GYPSUM} />
    <path d="M140 120 L215 72 L290 120" fill={GYPSUM} />
    <rect x={158} y={86} width={114} height={84} rx={2} fill={BONE} />
    <path d="M172 104 C182 100 192 108 202 104 S222 100 232 104" opacity={0.45} />
    <path d="M172 118 C186 114 200 122 214 118 S240 114 256 118" opacity={0.45} />
    <path d="M172 132 C180 128 188 136 198 132" opacity={0.45} />
    <path d="M140 120 L215 172 L290 120 V220 H140 Z" fill={BONE} />
    <circle cx={215} cy={172} r={11} fill={HONEY_LIGHT} stroke={HONEY} />
    <path d="M211 172 h8 M215 168 v8" stroke={HONEY} />

    {/* tealight */}
    <path d="M308 240 V222 Q308 214 316 214 H340 Q348 214 348 222 V240" fill={GYPSUM} />
    <ellipse cx={328} cy={216} rx={14} ry={3} fill={HONEY_LIGHT} fillOpacity={0.5} />
    <path d="M328 214 V206" />
    <Flame x={328} y={204} size={0.6} />
  </Frame>
);

/* Delivery: kraft box with tissue, candles, twine and a tag */
export const DeliveryIllustration = ({ className }: IllustrationProps) => (
  <Frame className={className}>
    <Ground />
    {/* eucalyptus */}
    <path d="M50 238 C70 222 86 200 96 172" />
    {[
      [60, 224], [78, 214], [76, 198], [92, 192], [86, 178],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={6} fill={GYPSUM} />
    ))}

    {/* back rim, candles, tissue */}
    <path d="M140 130 L180 110 H320 L280 130 Z" fill={HONEY_LIGHT} fillOpacity={0.25} />
    <path d="M176 70 Q189 66 202 70 V128 H176 Z" fill={HONEY_LIGHT} fillOpacity={0.45} />
    <path d="M189 68 V60" />
    <path d="M212 86 Q225 82 238 86 V128 H212 Z" fill={HONEY_LIGHT} fillOpacity={0.45} />
    <path d="M225 84 V76" />
    <path d="M150 130 C160 112 168 128 176 116 M238 116 C248 104 258 122 268 112 C274 120 278 122 282 128" fill="none" />

    {/* box front and side */}
    <rect x={140} y={130} width={140} height={100} fill={HONEY_LIGHT} fillOpacity={0.3} />
    <path d="M280 130 L320 110 V210 L280 230 Z" fill={HONEY_LIGHT} fillOpacity={0.45} />

    {/* twine */}
    <path d="M210 130 V230 M140 178 H280 L320 158" stroke={HONEY} />
    <path d="M210 178 C196 166 192 182 210 178 C224 166 228 182 210 178" stroke={HONEY} />

    {/* tag */}
    <path d="M232 178 C240 190 246 196 250 200" stroke={HONEY} />
    <path d="M246 198 L262 194 L270 212 L254 216 Z" fill={BONE} />
    <circle cx={253} cy={201} r={1.5} />

    {/* route */}
    <path d="M330 230 C350 214 344 196 362 186" strokeDasharray="2 6" opacity={0.6} />
    <path d="M362 170 a8 8 0 0 1 8 8 c0 7 -8 14 -8 14 s-8 -7 -8 -14 a8 8 0 0 1 8 -8 Z" fill={HONEY_LIGHT} stroke={HONEY} />
  </Frame>
);

/* 404: a blown-out taper with a curl of smoke */
export const NotFoundIllustration = ({ className }: IllustrationProps) => (
  <Frame className={className} viewBox="0 0 400 300">
    <defs>
      <linearGradient id="loomi-smoke" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="currentColor" stopOpacity={0.55} />
        <stop offset="1" stopColor="currentColor" stopOpacity={0} />
      </linearGradient>
    </defs>
    <path
      d="M200 128 C190 112 212 100 202 84 S186 58 200 44 S214 22 204 8"
      stroke="url(#loomi-smoke)"
      strokeWidth={2}
    />
    <path d="M200 128 C208 116 196 106 206 94" stroke="url(#loomi-smoke)" opacity={0.6} />
    <circle cx={140} cy={60} r={1.5} fill="currentColor" stroke="none" opacity={0.4} />
    <circle cx={262} cy={40} r={1.5} fill="currentColor" stroke="none" opacity={0.4} />
    <circle cx={290} cy={96} r={1.2} fill="currentColor" stroke="none" opacity={0.3} />

    <path d="M200 140 V128" />
    <circle cx={200} cy={127} r={1.6} fill="currentColor" stroke="none" />
    <path d="M190 142 Q200 137 210 142 V238 H190 Z" fill={HONEY_LIGHT} fillOpacity={0.45} />
    <path d="M196 141 C195 148 197 152 196 156" opacity={0.5} />

    <ellipse cx={200} cy={244} rx={52} ry={10} fill={GYPSUM} />
    <ellipse cx={200} cy={240} rx={16} ry={4} fill={GYPSUM} />
    <path d="M120 262 H280" opacity={0.5} />
  </Frame>
);
