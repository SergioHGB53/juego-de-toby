// Íconos comunes (sin texto).
export const STAR = on => `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2 6.1 20.4l1.3-6.5L2.5 9.3l6.6-.8z" fill="${on ? 'var(--star)' : 'var(--star-off)'}" stroke="${on ? '#D99A00' : '#C3BCD0'}" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
export const LOCK = `<svg class="lock" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#8C84A0"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="#8C84A0" stroke-width="2.6"/></svg>`;
// Reloj de arena: tema que todavía se está preparando.
export const PRONTO = `<svg viewBox="0 0 24 24" fill="none" stroke="#8C84A0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9"/><path d="M9.5 18.5h5l-2.5-2z" fill="#FFC21A" stroke="none"/></svg>`;
export const SPEAKER = `<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M3 10h6l8-7v24l-8-7H3z" fill="#FFD21F" stroke="#2B2340" stroke-width="2.2" stroke-linejoin="round"/><g fill="none" stroke="#2B2340" stroke-width="2.6" stroke-linecap="round"><path class="w w1" d="M22 10.5a6 6 0 0 1 0 9"/><path class="w w2" d="M26.5 7a11 11 0 0 1 0 16"/><path class="w w3" d="M31 3.5a16 16 0 0 1 0 23"/></g></svg><span class="sr" aria-live="polite"></span>`;
export const ICON = {
  play: '<svg viewBox="0 0 24 24"><path d="M8 4.5v15l12-7.5z" fill="#fff"/></svg>',
  replay: '<svg viewBox="0 0 24 24" fill="none" stroke="#2B2340" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v5h5"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="#2B2340" stroke-width="2.6" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5M6 10v10h12V10"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="#2B2340" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  temas: '<svg viewBox="0 0 24 24" fill="#2B2340"><rect x="3" y="3" width="8" height="8" rx="2.5"/><rect x="13" y="3" width="8" height="8" rx="2.5"/><rect x="3" y="13" width="8" height="8" rx="2.5"/><rect x="13" y="13" width="8" height="8" rx="2.5"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M12 5l7 7-7 7"/></svg>'
};
export const CONFETI = ['#E5262A', '#1F6FE5', '#FFD21F', '#2DB24A', '#FF8A1C', '#8E3FC2'];
