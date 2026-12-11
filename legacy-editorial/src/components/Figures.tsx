/* Anatomical line plates: one consistent drawing language across the site. */

const P = (props: React.SVGProps<SVGPathElement>) => <path {...props} />;
const C = (props: React.SVGProps<SVGCircleElement>) => <circle {...props} />;

export function LungPlate() {
  return (
    <svg className="plate-art" viewBox="-80 0 560 460" role="img" aria-label="Line drawing of the lungs and bronchial tree">
      <g className="draw">
        <P d="M192 30 V150 M208 30 V150" />
        <P d="M192 44 h16 M192 58 h16 M192 72 h16 M192 86 h16 M192 100 h16 M192 114 h16 M192 128 h16" className="thin" />
        <P d="M178 140 C140 126 84 160 70 250 C58 330 70 392 118 398 C160 403 180 374 180 340 Z" />
        <P d="M222 140 C260 126 316 160 330 250 C342 330 330 392 282 398 C240 403 220 374 220 340 Z" />
        <P d="M80 240 C110 250 140 262 172 268" className="thin dash" />
        <P d="M96 318 C120 310 150 300 176 300" className="thin dash" />
        <P d="M322 270 C292 278 258 286 226 300" className="thin dash" />
        <P className="thin" d="M192 150 C180 162 164 172 150 190 C138 208 128 228 120 256 M150 190 C158 214 160 240 156 272 M120 256 C112 280 104 304 102 330 M120 256 C130 282 134 308 130 340 M156 272 C150 300 146 330 150 360 M156 272 C166 296 170 320 168 350" />
        <P className="thin" d="M208 150 C220 162 236 172 250 190 C262 208 272 228 280 256 M250 190 C242 214 240 240 244 272 M280 256 C288 280 296 304 298 330 M280 256 C270 282 266 308 270 340 M244 272 C250 300 254 330 250 360 M244 272 C234 296 230 320 232 350" />
        <P d="M208 60 H400" className="leader" />
        <P d="M74 300 H-70" className="leader" />
        <P d="M326 330 H470" className="leader" />
      </g>
      <g className="labels">
        <text x="404" y="64">Trachea</text>
        <text x="-70" y="292">Right lung</text>
        <text x="400" y="322">Left lung</text>
      </g>
    </svg>
  );
}

const figures: Record<string, React.ReactNode> = {
  bronchoscopy: (
    <>
      <P className="thin" d="M100 10 V60 C100 70 80 76 70 90 C60 104 56 120 54 150 M100 60 C100 70 120 76 130 90 C140 104 144 120 146 150 M70 90 C80 110 82 130 80 150 M130 90 C120 110 118 130 120 150" />
      <P d="M10 20 C40 20 70 18 98 30" />
      <C cx="100" cy="32" r="4" />
    </>
  ),
  thoracoscopy: (
    <>
      <P d="M20 140 C20 60 60 20 100 20 C140 20 180 60 180 140" />
      <P className="thin dash" d="M36 140 C36 72 68 36 100 36 C132 36 164 72 164 140" />
      <P className="thin" d="M30 60 L50 70 M24 90 L44 96 M22 120 L40 122 M170 60 L150 70 M176 90 L156 96 M178 120 L160 122" />
      <P d="M190 30 L120 90" />
      <C cx="118" cy="92" r="4" />
    </>
  ),
  critical: (
    <>
      <P d="M0 90 H50 L60 70 L72 120 L86 30 L98 110 L108 90 H200" />
      <P className="thin" d="M0 140 C20 140 25 125 40 125 S60 140 80 140 S105 125 120 125 S140 140 160 140 S185 125 200 125" />
    </>
  ),
  sleep: (
    <>
      <P d="M120 20 A60 60 0 1 0 170 100 A46 46 0 1 1 120 20 Z" />
      <P className="thin" d="M10 140 C30 120 50 160 70 140 S110 120 130 140 S170 160 190 140" />
    </>
  ),
  general: (
    <>
      <P className="thin" d="M100 10 V50 M100 50 C90 60 76 64 66 76 M100 50 C110 60 124 64 134 76" />
      <C cx="56" cy="90" r="16" />
      <C cx="80" cy="112" r="14" />
      <C cx="48" cy="124" r="12" />
      <C cx="144" cy="90" r="16" />
      <C cx="120" cy="112" r="14" />
      <C cx="152" cy="124" r="12" />
    </>
  ),
};

export function Figure({ name }: { name: string }) {
  return (
    <svg className="fig" viewBox="0 0 200 160" aria-hidden="true">
      <g className="draw">{figures[name]}</g>
    </svg>
  );
}
