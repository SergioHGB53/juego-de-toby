// Poodle (Perla y Aurora): pelo rizado, copete de pompones, orejas de rizos y cola con pompón.
// Mismas partes y articulaciones que Toby (clases tb-*), así comparte todos los gestos.
const bolas = (pts, r, f) => pts.map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr || r}" fill="${f}"/>`).join('');
const rizos = (pts, f) => pts.map(([x, y]) => `<path d="M${x - 5} ${y}a5 5 0 1 1 5 5" stroke="${f}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`).join('');

// c = {pelo, sombra, hocico, collar, mono (opcional, color del moño), perlas (collar de perlas)}
export function poodle(c) {
  const cuerpo = Array.from({length: 16}, (_, k) => { const a = k / 16 * Math.PI * 2; return [100 + Math.cos(a) * 46, 184 + Math.sin(a) * 47]; });
  const collar = c.perlas
    ? Array.from({length: 9}, (_, k) => { const x = 70 + k * 7.5, y = 136 + Math.sin(k / 8 * Math.PI) * 9; return `<circle cx="${x}" cy="${y}" r="4.6" fill="#FFFDF8" stroke="#CFC6B8" stroke-width="1.2"/>`; }).join('')
    : `<path d="M68 134q32 16 64 0" stroke="${c.collar}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const mono = c.mono ? `<g><path d="M100 28l-17-9v20z" fill="${c.mono}"/><path d="M100 28l17-9v20z" fill="${c.mono}"/><circle cx="100" cy="28" r="5" fill="${c.mono}" stroke="rgba(0,0,0,.2)"/></g>` : '';
  return `
<ellipse class="tb-sombra" cx="100" cy="236" rx="58" ry="6" fill="#000" opacity=".12"/>
<g class="tb-todo">
  <g class="tb-cola"><path d="M138 200C154 196 160 182 158 168" stroke="${c.pelo}" stroke-width="7" fill="none" stroke-linecap="round"/>${bolas([[158, 158], [150, 152], [166, 152], [152, 164], [164, 164], [158, 148]], 9, c.pelo)}${rizos([[158, 158]], c.sombra)}</g>
  <g class="tb-cuerpo">
    ${bolas(cuerpo, 13, c.pelo)}<ellipse cx="100" cy="184" rx="46" ry="47" fill="${c.pelo}"/>
    ${rizos([[80, 170], [118, 168], [96, 196], [70, 200], [128, 200], [108, 218], [84, 220]], c.sombra)}
    ${bolas([[56, 224], [68, 224], [62, 218]], 10, c.pelo)}${bolas([[132, 224], [144, 224], [138, 218]], 10, c.pelo)}
  </g>
  ${collar}
  <g class="tb-cabeza">
    <g class="tb-oreja tb-oreja-i">${bolas([[58, 66], [52, 82], [57, 98], [47, 94], [50, 110]], 12, c.sombra)}</g>
    <g class="tb-oreja tb-oreja-d">${bolas([[142, 66], [148, 82], [143, 98], [153, 94], [150, 110]], 12, c.sombra)}</g>
    <circle cx="100" cy="84" r="40" fill="${c.pelo}"/>
    ${bolas([[100, 40, 18], [80, 48, 15], [120, 48, 15], [88, 32, 13], [112, 32, 13], [100, 24, 12]], 14, c.pelo)}
    ${rizos([[86, 40], [108, 36], [98, 26]], c.sombra)}
    ${mono}
    <ellipse cx="100" cy="106" rx="21" ry="16" fill="${c.hocico}"/>
    <g class="tb-mejillas"><ellipse cx="72" cy="100" rx="7" ry="4.5" fill="#FF8FA3"/><ellipse cx="128" cy="100" rx="7" ry="4.5" fill="#FF8FA3"/></g>
    <path class="tb-cejas" d="M76 62q8-6 16-2M108 60q8-4 16 2" stroke="${c.sombra}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <g class="tb-mirar"><g class="tb-ojos">
      <circle cx="85" cy="78" r="6.5" fill="#2A1B12"/><circle cx="87.4" cy="75.6" r="2.2" fill="#fff"/>
      <circle cx="115" cy="78" r="6.5" fill="#2A1B12"/><circle cx="117.4" cy="75.6" r="2.2" fill="#fff"/>
    </g></g>
    <path class="tb-ojos-feliz" d="M78 81q7-10 14 0M108 81q7-10 14 0" stroke="#2A1B12" stroke-width="3.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="97" rx="8" ry="6" fill="#2A1B12"/><ellipse cx="97.5" cy="95.3" rx="2.5" ry="1.4" fill="#fff" opacity=".55"/>
    <path class="tb-sonrisa" d="M100 103v4M90 107q10 8 20 0" stroke="#2A1B12" stroke-width="2.8" fill="none" stroke-linecap="round"/>
    <g class="tb-boca"><path d="M88 105q12 22 24 0z" fill="#7A2F3A" stroke="#2A1B12" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="100" cy="116" rx="7" ry="4.5" fill="#FF7B8A"/></g>
    <g class="tb-gorro"><path d="M100 2L84 30h32z" fill="#1F6FE5"/><path d="M93 15h14" stroke="#FFD21F" stroke-width="4"/><circle cx="100" cy="3" r="6" fill="#FFD21F"/></g>
  </g>
  <g class="tb-brazo tb-brazo-i"><path d="M78 150C68 170 68 192 72 206" stroke="${c.pelo}" stroke-width="16" fill="none" stroke-linecap="round"/>${bolas([[72, 214], [64, 212], [80, 212], [72, 206]], 9, c.pelo)}</g>
  <g class="tb-brazo tb-brazo-d"><path d="M122 150C132 170 132 192 128 206" stroke="${c.pelo}" stroke-width="16" fill="none" stroke-linecap="round"/>${bolas([[128, 214], [120, 212], [136, 212], [128, 206]], 9, c.pelo)}</g>
</g>`;
}
