// Yorkshire (Rosita y Dulce): pelo largo azul acero y dorado, orejitas paradas, moño en el copete.
// Mismas partes y articulaciones que Toby (clases tb-*), así comparte todos los gestos.
const A = {azul: '#5E6A7C', azul2: '#47515F', oro: '#D6A25C', oro2: '#B9833F', claro: '#ECCB92'};

// c = {mono: color del moño, collar}
export function yorkie(c) {
  const falda = 'M52 176Q48 236 60 232Q70 240 80 232Q90 240 100 232Q110 240 120 232Q130 240 140 232Q152 236 148 176Z';
  const mechas = (x, dir) => `<path d="M${x} 96q${dir * 10} 22 ${dir * 4} 44q${-dir * 6}-10 ${-dir * 8}-22q${-dir * 2} 14 ${-dir * 10} 18q${dir * 2}-22 ${dir * 2}-40z" fill="${A.oro}"/>`;
  return `
<ellipse class="tb-sombra" cx="100" cy="236" rx="56" ry="6" fill="#000" opacity=".12"/>
<g class="tb-todo">
  <g class="tb-cola"><path d="M138 196C152 190 156 176 152 162" stroke="${A.azul}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M152 162q8-4 6-14" stroke="${A.oro}" stroke-width="6" fill="none" stroke-linecap="round"/></g>
  <g class="tb-cuerpo">
    <ellipse cx="100" cy="180" rx="48" ry="46" fill="${A.azul}"/>
    <path d="${falda}" fill="${A.azul}"/>
    <path d="M66 190q2 30 10 40M86 196q0 26 4 36M114 196q0 26-4 36M134 190q-2 30-10 40" stroke="${A.azul2}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M78 150Q100 140 122 150Q128 190 100 206Q72 190 78 150Z" fill="${A.oro}"/>
    <path d="M90 162q2 16 0 30M110 162q-2 16 0 30" stroke="${A.oro2}" stroke-width="2" fill="none" stroke-linecap="round"/>
  </g>
  <path d="M70 136q30 14 60 0" stroke="${c.collar}" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g class="tb-cabeza">
    <g class="tb-oreja tb-oreja-i"><path d="M70 56L58 14L90 40Z" fill="${A.oro2}" stroke="${A.oro2}" stroke-width="4" stroke-linejoin="round"/><path d="M71 48L63 24L84 40Z" fill="#F2B9A8"/></g>
    <g class="tb-oreja tb-oreja-d"><path d="M130 56L142 14L110 40Z" fill="${A.oro2}" stroke="${A.oro2}" stroke-width="4" stroke-linejoin="round"/><path d="M129 48L137 24L116 40Z" fill="#F2B9A8"/></g>
    ${mechas(62, -1)}${mechas(138, 1)}
    <circle cx="100" cy="82" r="42" fill="${A.oro}"/>
    <path d="M70 60Q100 30 130 60Q118 50 100 52Q82 50 70 60Z" fill="${A.oro2}"/>
    <path d="M100 52q-10-18 0-28q10 10 0 28z" fill="${A.oro}"/>
    <g><path d="M100 30l-18-10v22z" fill="${c.mono}"/><path d="M100 30l18-10v22z" fill="${c.mono}"/><circle cx="100" cy="30" r="5.5" fill="${c.mono}" stroke="rgba(0,0,0,.25)"/></g>
    <ellipse cx="100" cy="106" rx="22" ry="17" fill="${A.claro}"/>
    <path d="M86 108q-6 14-16 18M114 108q6 14 16 18M92 112q-2 12-8 18M108 112q2 12 8 18" stroke="${A.oro2}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <g class="tb-mejillas"><ellipse cx="72" cy="98" rx="7" ry="4.5" fill="#FF8FA3"/><ellipse cx="128" cy="98" rx="7" ry="4.5" fill="#FF8FA3"/></g>
    <path class="tb-cejas" d="M76 60q8-6 16-2M108 58q8-4 16 2" stroke="${A.oro2}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <g class="tb-mirar"><g class="tb-ojos">
      <circle cx="85" cy="78" r="7.5" fill="#1E140E"/><circle cx="87.8" cy="75.2" r="2.6" fill="#fff"/>
      <circle cx="115" cy="78" r="7.5" fill="#1E140E"/><circle cx="117.8" cy="75.2" r="2.6" fill="#fff"/>
    </g></g>
    <path class="tb-ojos-feliz" d="M77 81q8-11 16 0M107 81q8-11 16 0" stroke="#1E140E" stroke-width="3.8" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="97" rx="7.5" ry="5.5" fill="#1E140E"/><ellipse cx="97.6" cy="95.4" rx="2.4" ry="1.3" fill="#fff" opacity=".55"/>
    <path class="tb-sonrisa" d="M100 102v4M91 106q9 8 18 0" stroke="#1E140E" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <g class="tb-boca"><path d="M89 104q11 20 22 0z" fill="#7A2F3A" stroke="#1E140E" stroke-width="2.3" stroke-linejoin="round"/><ellipse cx="100" cy="114" rx="6.5" ry="4" fill="#FF7B8A"/></g>
    <g class="tb-gorro"><path d="M100 0L86 26h28z" fill="#E5262A"/><path d="M94 13h12" stroke="#fff" stroke-width="4"/><circle cx="100" cy="1" r="5.5" fill="#fff"/></g>
  </g>
  <g class="tb-brazo tb-brazo-i"><path d="M80 152C72 172 72 194 74 208" stroke="${A.oro}" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="74" cy="214" rx="11" ry="8" fill="${A.claro}"/></g>
  <g class="tb-brazo tb-brazo-d"><path d="M120 152C128 172 128 194 126 208" stroke="${A.oro}" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="126" cy="214" rx="11" ry="8" fill="${A.claro}"/></g>
</g>`;
}
