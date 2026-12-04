// Gamora: pastora alemana, la perrita de la familia. Mismas partes y articulaciones que Toby
// (clases tb-*), así comparte todos los gestos. Tiene además .tb-presa: la piedra que atrapa con la boca.
const C = {pelo: '#C98A4B', claro: '#E2B57C', negro: '#2B211C', mascara: '#3A2C24', crema: '#EFD3A6'};

export const GAMORA = `
<ellipse class="tb-sombra" cx="100" cy="236" rx="62" ry="6" fill="#000" opacity=".12"/>
<g class="tb-todo">
  <g class="tb-cola"><path d="M136 202C172 200 186 172 176 140" stroke="${C.pelo}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M180 160C182 150 180 144 176 138" stroke="${C.negro}" stroke-width="16" fill="none" stroke-linecap="round"/></g>
  <g class="tb-cuerpo">
    <ellipse cx="100" cy="182" rx="52" ry="53" fill="${C.pelo}"/>
    <path d="M58 150Q100 128 142 150Q130 140 100 138Q70 140 58 150Z" fill="${C.negro}" opacity=".85"/>
    <ellipse cx="100" cy="190" rx="30" ry="38" fill="${C.claro}"/>
    <ellipse cx="62" cy="225" rx="24" ry="12" fill="${C.pelo}"/><ellipse cx="138" cy="225" rx="24" ry="12" fill="${C.pelo}"/>
    <path d="M53 228v-6M62 229v-7M71 228v-6M129 228v-6M138 229v-7M147 228v-6" stroke="#8C5A2A" stroke-width="2.5" stroke-linecap="round"/>
  </g>
  <path d="M68 136q32 16 64 0" stroke="#8E3FC2" stroke-width="10" fill="none" stroke-linecap="round"/>
  <path d="M100 160c-8-6-11-14-4-16 2 0 4 2 4 4 0-2 2-4 4-4 7 2 4 10-4 16z" fill="#FF6FA3" stroke="#C2185B" stroke-width="1.5"/>
  <g class="tb-cabeza">
    <g class="tb-oreja tb-oreja-i"><path d="M60 62L48 4L90 36Z" fill="${C.negro}" stroke="${C.negro}" stroke-width="4" stroke-linejoin="round"/><path d="M63 52L55 18L80 37Z" fill="#B5763A"/></g>
    <g class="tb-oreja tb-oreja-d"><path d="M140 62L152 4L110 36Z" fill="${C.negro}" stroke="${C.negro}" stroke-width="4" stroke-linejoin="round"/><path d="M137 52L145 18L120 37Z" fill="#B5763A"/></g>
    <circle cx="100" cy="80" r="47" fill="${C.pelo}"/>
    <path d="M55 74Q56 32 100 31Q144 32 145 74Q124 58 100 62Q76 58 55 74Z" fill="${C.negro}"/>
    <ellipse cx="81" cy="60" rx="6" ry="4" fill="${C.claro}"/><ellipse cx="119" cy="60" rx="6" ry="4" fill="${C.claro}"/>
    <ellipse cx="100" cy="106" rx="27" ry="22" fill="${C.claro}"/>
    <ellipse cx="100" cy="98" rx="19" ry="13" fill="${C.mascara}"/>
    <g class="tb-mejillas"><ellipse cx="70" cy="98" rx="8" ry="5" fill="#FF8FA3"/><ellipse cx="130" cy="98" rx="8" ry="5" fill="#FF8FA3"/></g>
    <path class="tb-cejas" d="M73 54q9-6 18-1M109 53q9-5 18 1" stroke="${C.claro}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <g class="tb-mirar"><g class="tb-ojos">
      <circle cx="83" cy="74" r="7" fill="#3A2414"/><circle cx="85.6" cy="71.4" r="2.4" fill="#fff"/>
      <circle cx="117" cy="74" r="7" fill="#3A2414"/><circle cx="119.6" cy="71.4" r="2.4" fill="#fff"/>
    </g></g>
    <path class="tb-ojos-feliz" d="M75 77q8-11 16 0M109 77q8-11 16 0" stroke="#3A2414" stroke-width="4" fill="none" stroke-linecap="round"/>
    <ellipse cx="100" cy="93" rx="11" ry="7.5" fill="#15100D"/><ellipse cx="96.5" cy="90.8" rx="3.4" ry="1.9" fill="#fff" opacity=".5"/>
    <path class="tb-sonrisa" d="M100 101v5M88 106q12 10 24 0" stroke="#15100D" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g class="tb-boca"><path d="M86 103q14 27 28 0z" fill="#7A2F3A" stroke="#15100D" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="100" cy="117" rx="8" ry="5" fill="#FF7B8A"/></g>
    <g class="tb-presa"><path class="tb-presa-p" d="M86 108q6-9 16-8t12 8q0 9-14 10t-14-10z" fill="#999" stroke="rgba(0,0,0,.35)" stroke-width="2"/><ellipse cx="94" cy="106" rx="4" ry="2" fill="#fff" opacity=".45"/></g>
    <g class="tb-gorro"><path d="M100 2L83 38h34z" fill="#2DB24A"/><path d="M93 17h14M88 28h24" stroke="#FFD21F" stroke-width="4"/><circle cx="100" cy="3" r="6" fill="#E5262A"/></g>
  </g>
  <g class="tb-brazo tb-brazo-i"><path d="M78 150C66 170 67 196 72 213" stroke="${C.pelo}" stroke-width="22" fill="none" stroke-linecap="round"/><ellipse cx="72" cy="216" rx="14" ry="10" fill="${C.crema}"/></g>
  <g class="tb-brazo tb-brazo-d"><path d="M122 150C134 170 133 196 128 213" stroke="${C.pelo}" stroke-width="22" fill="none" stroke-linecap="round"/><ellipse cx="128" cy="216" rx="14" ry="10" fill="${C.crema}"/></g>
</g>`;
