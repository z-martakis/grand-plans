// Original illustrated icon set: glossy, softly shaded objects on pastel discs.
// Each icon is a 64x64 SVG. ICONS.svg(name) returns markup; ICONS.url(name) a data URL for map images.
window.ICONS = (() => {
 let n = 0;
 const lin = (id, a, b, x1 = 0, y1 = 0, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const BG = {
  pink: ['#ffd6e7', '#f7a3c6'], peach: ['#ffe2c7', '#f8b98a'], mint: ['#d4f5e6', '#93d9b8'], sky: ['#d6ecff', '#94c3f2'],
  lilac: ['#e9dcff', '#bda3f2'], sun: ['#fff1c4', '#f5cf6b'], teal: ['#cdf3f1', '#7fd3cf'], rose: ['#ffdcdc', '#f2a0a0'], sand: ['#fbecd2', '#e8c78f'], navy: ['#dfe5f5', '#a9b6d9']
 };
 // shared pieces: u = unique prefix for gradient ids
 const D = {
  office: u => [ 'sky', `<defs>${lin(u+'a','#6c7a96','#3b4560')}${lin(u+'b','#a7e3ff','#4aa8ff')}</defs>
   <rect x="14" y="18" width="36" height="24" rx="3" fill="url(#${u}a)"/><rect x="17" y="21" width="30" height="18" rx="1.5" fill="url(#${u}b)"/>
   <path d="M10 44h44l-3 5H13z" fill="#cfd6e4"/><path d="M10 44h44v1.5H10z" fill="#9aa5bd"/><rect x="19" y="24" width="12" height="2.5" rx="1.2" fill="#fff" opacity=".85"/><rect x="19" y="29" width="20" height="2" rx="1" fill="#fff" opacity=".55"/><rect x="19" y="33" width="16" height="2" rx="1" fill="#fff" opacity=".55"/>`],
  dumbbell: u => [ 'peach', `<defs>${lin(u+'a','#5d6680','#262c3d')}${lin(u+'b','#ff9a5a','#e0602a')}</defs>
   <rect x="20" y="29.5" width="24" height="5" rx="2" fill="#aeb6c8"/>
   <rect x="11" y="20" width="8" height="24" rx="3" fill="url(#${u}a)"/><rect x="45" y="20" width="8" height="24" rx="3" fill="url(#${u}a)"/>
   <rect x="17" y="23" width="5" height="18" rx="2" fill="url(#${u}b)"/><rect x="42" y="23" width="5" height="18" rx="2" fill="url(#${u}b)"/>
   <rect x="12.5" y="22" width="2.5" height="14" rx="1.2" fill="#fff" opacity=".3"/>`],
  basketball: u => [ 'peach', `<defs><radialGradient id="${u}a" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffb26b"/><stop offset="1" stop-color="#d9581c"/></radialGradient></defs>
   <circle cx="32" cy="32" r="17" fill="url(#${u}a)"/><g fill="none" stroke="#5a2a10" stroke-width="1.6"><path d="M15 32h34M32 15v34"/><path d="M20 20c5 4 7 8 7 12s-2 8-7 12"/><path d="M44 20c-5 4-7 8-7 12s2 8 7 12"/></g>
   <ellipse cx="25" cy="23" rx="5" ry="3" fill="#fff" opacity=".35" transform="rotate(-30 25 23)"/>`],
  skate: u => [ 'teal', `<defs>${lin(u+'a','#ffffff','#d5dbe6')}${lin(u+'b','#e6f4ff','#9fb7cf')}</defs>
   <path d="M20 14h14v16c6 1 12 3 13 9v3H20z" fill="url(#${u}a)" stroke="#aab4c6" stroke-width="1"/>
   <path d="M24 18h6M24 22h6M24 26h6" stroke="#ff4f9a" stroke-width="2" stroke-linecap="round"/>
   <path d="M17 46h33" stroke="url(#${u}b)" stroke-width="3" stroke-linecap="round"/><path d="M23 42v4M43 42v4" stroke="#9fb7cf" stroke-width="2"/>`],
  dinner: u => [ 'pink', `<defs>${lin(u+'a','#ffffff','#e3e7ef')}${lin(u+'b','#ff7aa8','#d9346f')}</defs>
   <ellipse cx="32" cy="38" rx="18" ry="8" fill="#c9cfdc"/><ellipse cx="32" cy="36" rx="18" ry="8" fill="url(#${u}a)"/><ellipse cx="32" cy="35.5" rx="11" ry="4.5" fill="#eef1f6"/>
   <path d="M22 33c3-6 17-6 20 0" fill="url(#${u}b)"/><circle cx="28" cy="31" r="1.4" fill="#fff" opacity=".7"/>
   <path d="M12 18v10M10 18v5M14 18v5M12 28v14" stroke="#8b95ab" stroke-width="1.8" stroke-linecap="round"/><path d="M52 18c-3 2-3 8 0 10v14" stroke="#8b95ab" stroke-width="1.8" stroke-linecap="round" fill="none"/>`],
  coffee: u => [ 'sand', `<defs>${lin(u+'a','#ffffff','#dfe4ec')}${lin(u+'b','#a0673e','#5b3520')}</defs>
   <path d="M18 26h24l-2.5 18a4 4 0 0 1-4 3.5h-11a4 4 0 0 1-4-3.5z" fill="url(#${u}a)" stroke="#b9c1cf"/><ellipse cx="30" cy="26" rx="12" ry="3" fill="url(#${u}b)"/>
   <path d="M42 30c6 0 6 9 0 9" fill="none" stroke="#c8cfdb" stroke-width="3"/><path d="M26 14c-2 3 2 4 0 7M33 13c-2 3 2 4 0 7" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>
   <rect x="21" y="30" width="2.5" height="12" rx="1.2" fill="#fff" opacity=".7"/>`],
  ornament: u => [ 'lilac', `<defs><radialGradient id="${u}a" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff9ac2"/><stop offset="1" stop-color="#c2185b"/></radialGradient></defs>
   <path d="M32 10v8" stroke="#8b95ab" stroke-width="1.5"/><rect x="28" y="16" width="8" height="5" rx="1" fill="#f5cf6b"/><circle cx="32" cy="36" r="15" fill="url(#${u}a)"/>
   <path d="M18 34c9 4 19 4 28 0" stroke="#ffe08a" stroke-width="2" fill="none"/><circle cx="24" cy="40" r="1.5" fill="#ffe08a"/><circle cx="32" cy="42" r="1.5" fill="#ffe08a"/><circle cx="40" cy="40" r="1.5" fill="#ffe08a"/>
   <ellipse cx="26" cy="28" rx="4" ry="2.5" fill="#fff" opacity=".45" transform="rotate(-30 26 28)"/>`],
  plane: u => [ 'sky', `<defs>${lin(u+'a','#ffffff','#cdd8ea')}${lin(u+'b','#6fb8ff','#2f7fe0')}</defs>
   <g transform="rotate(-35 32 32)"><path d="M32 8c2.5 0 3.5 3 3.5 6v12l16 9v5l-16-5v10l5 4v4l-8.5-2.5L23.5 53v-4l5-4V35l-16 5v-5l16-9V14c0-3 1-6 3.5-6z" fill="url(#${u}a)" stroke="#9fb0cc"/>
   <path d="M35.5 26l16 9v5l-16-5z" fill="url(#${u}b)"/><path d="M28.5 26l-16 9v5l16-5z" fill="url(#${u}b)"/><rect x="30.5" y="12" width="3" height="6" rx="1.5" fill="#2f7fe0" opacity=".6"/></g>`],
  beach: u => [ 'sun', `<defs>${lin(u+'a','#ff8a8a','#e04848')}${lin(u+'b','#ffe9a8','#f0c36b')}</defs>
   <ellipse cx="32" cy="48" rx="20" ry="5" fill="url(#${u}b)"/><path d="M32 22v26" stroke="#8b6a4a" stroke-width="2"/>
   <path d="M12 26c4-10 36-10 40 0z" fill="url(#${u}a)"/><path d="M22 26c2-8 18-8 20 0" fill="#fff" opacity=".9"/><path d="M27 26c1-6 9-6 10 0" fill="url(#${u}a)"/>
   <circle cx="48" cy="14" r="5" fill="#ffd34d"/>`],
  party: u => [ 'lilac', `<defs>${lin(u+'a','#ffcf5c','#f08c1a')}</defs>
   <path d="M16 50l10-28 14 14z" fill="url(#${u}a)" stroke="#d47a10"/><path d="M20 39l4 4M23 31l8 8" stroke="#fff" stroke-width="2" opacity=".7"/>
   <circle cx="44" cy="18" r="2.5" fill="#ff4f9a"/><circle cx="50" cy="28" r="2" fill="#4aa8ff"/><circle cx="36" cy="14" r="2" fill="#19c2a8"/>
   <path d="M40 24c4-2 6-6 6-10M44 32c4 0 8-2 10-6" stroke="#a48bff" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="46" y="38" width="4" height="4" rx="1" fill="#ffcf5c" transform="rotate(20 48 40)"/>`],
  bag: u => [ 'rose', `<defs>${lin(u+'a','#ff7aa8','#d9346f')}</defs>
   <path d="M24 24c0-9 16-9 16 0" fill="none" stroke="#8b2c4f" stroke-width="2.5"/><path d="M16 24h32l-3 24H19z" fill="url(#${u}a)"/>
   <rect x="16" y="24" width="32" height="4" fill="#fff" opacity=".25"/><path d="M28 36h8l-4 6z" fill="#ffe08a"/><rect x="20" y="29" width="2.5" height="15" rx="1.2" fill="#fff" opacity=".35"/>`],
  champagne: u => [ 'sun', `<defs>${lin(u+'a','#fff6d8','#f2cf6a')}</defs>
   <path d="M22 14h10l-1 12a4 4 0 0 1-8 0z" fill="url(#${u}a)" stroke="#c9a24a"/><path d="M27 30v14M22 46h10" stroke="#b7c0d0" stroke-width="2" stroke-linecap="round"/>
   <path d="M35 18h10l-1 12a4 4 0 0 1-8 0z" fill="url(#${u}a)" stroke="#c9a24a" transform="rotate(14 40 30)"/><path d="M40 34l-3 12M33 47l9 2" stroke="#b7c0d0" stroke-width="2" stroke-linecap="round"/>
   <circle cx="26" cy="20" r="1" fill="#fff"/><circle cx="29" cy="23" r=".8" fill="#fff"/><path d="M32 8l1 3M38 9l-1 3M44 10l-2 3" stroke="#ff4f9a" stroke-width="1.6" stroke-linecap="round"/>`],
  golf: u => [ 'mint', `<defs>${lin(u+'a','#9ee39a','#4cae54')}<radialGradient id="${u}b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cdd5e1"/></radialGradient></defs>
   <ellipse cx="32" cy="46" rx="20" ry="6" fill="url(#${u}a)"/><ellipse cx="38" cy="46" rx="3.5" ry="1.3" fill="#1e2230"/>
   <path d="M38 46V12" stroke="#5d6680" stroke-width="2" stroke-linecap="round"/><path d="M38.5 12l13 5-13 5z" fill="#ff5a4e"/><circle cx="24" cy="43" r="4" fill="url(#${u}b)"/>`],
  car: u => [ 'sky', `<defs>${lin(u+'a','#ff7f6a','#d93d2c')}${lin(u+'b','#e6f4ff','#9fc6ee')}</defs>
   <path d="M10 40v-6l5-8a4 4 0 0 1 3.4-2h22a4 4 0 0 1 3.3 1.8L50 32l4 2v6a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="url(#${u}a)"/>
   <path d="M17 31l3.5-5h9v5zM32 31v-5h9l4 5z" fill="url(#${u}b)"/><rect x="12" y="34" width="5" height="2.5" rx="1" fill="#ffe08a"/>
   <circle cx="20" cy="42" r="5" fill="#2b3142"/><circle cx="20" cy="42" r="2" fill="#cfd6e4"/><circle cx="44" cy="42" r="5" fill="#2b3142"/><circle cx="44" cy="42" r="2" fill="#cfd6e4"/>`],
  heart: u => [ 'pink', `<defs><radialGradient id="${u}a" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff8db8"/><stop offset="1" stop-color="#d81b60"/></radialGradient></defs>
   <path d="M32 50S12 38 12 24a10 10 0 0 1 20-3 10 10 0 0 1 20 3c0 14-20 26-20 26z" fill="url(#${u}a)"/><ellipse cx="22" cy="23" rx="4.5" ry="3" fill="#fff" opacity=".45" transform="rotate(-35 22 23)"/>`],
  shoe: u => [ 'peach', `<defs>${lin(u+'a','#7fc8ff','#2f7fe0')}</defs>
   <path d="M10 40c0-6 2-12 6-14l8 4c4 2 8 2 12 0l4 4c6 2 12 3 14 6v4H10z" fill="url(#${u}a)"/><path d="M10 44h44v3a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="#fff" stroke="#c6cede"/>
   <path d="M24 32l3 3M28 31l3 3M32 31l2 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M40 38c4 0 8 1 12 3" stroke="#ffcf5c" stroke-width="2" fill="none"/>`],
  park: u => [ 'mint', `<defs>${lin(u+'a','#8ee08a','#3c9a3f')}${lin(u+'b','#9a6b4a','#6b452c')}</defs>
   <rect x="29.5" y="34" width="5" height="14" rx="2" fill="url(#${u}b)"/><circle cx="32" cy="26" r="13" fill="url(#${u}a)"/><circle cx="22" cy="32" r="8" fill="url(#${u}a)"/><circle cx="42" cy="32" r="8" fill="url(#${u}a)"/>
   <ellipse cx="27" cy="20" rx="5" ry="3" fill="#fff" opacity=".3"/><ellipse cx="32" cy="49" rx="14" ry="2.5" fill="#3c9a3f" opacity=".35"/>`],
  castle: u => [ 'lilac', `<defs>${lin(u+'a','#ffe08a','#f0a94a')}${lin(u+'b','#ff9a8a','#d9534a')}</defs>
   <path d="M14 48V28h8v-4h4v4h12v-4h4v4h8v20z" fill="url(#${u}a)"/><path d="M14 28l4-8 4 8zM42 28l4-8 4 8z" fill="url(#${u}b)"/><path d="M26 24l6-12 6 12z" fill="url(#${u}b)"/>
   <rect x="26" y="24" width="12" height="4" fill="url(#${u}a)"/><path d="M28 48v-8a4 4 0 0 1 8 0v8z" fill="#6b452c"/><rect x="17" y="32" width="3" height="5" rx="1.5" fill="#6b452c"/><rect x="44" y="32" width="3" height="5" rx="1.5" fill="#6b452c"/>`],
  sunset: u => [ 'peach', `<defs>${lin(u+'a','#ffd35c','#ff6a3d')}${lin(u+'b','#5bc7da','#2fa9c4')}</defs>
   <circle cx="32" cy="38" r="13" fill="url(#${u}a)"/><rect x="10" y="38" width="44" height="12" fill="url(#${u}b)"/><path d="M14 42h10M30 45h12M20 48h8" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
   <path d="M32 18v-5M18 24l-3-3M46 24l3-3" stroke="#ff8a3d" stroke-width="2" stroke-linecap="round"/>`],
  bank: u => [ 'mint', `<defs>${lin(u+'a','#ffffff','#d5dce8')}${lin(u+'b','#3fc08a','#1f8a5b')}</defs>
   <path d="M12 24L32 12l20 12z" fill="url(#${u}b)"/><rect x="13" y="24" width="38" height="4" fill="url(#${u}a)"/>
   <rect x="16" y="29" width="5" height="14" fill="url(#${u}a)"/><rect x="25" y="29" width="5" height="14" fill="url(#${u}a)"/><rect x="34" y="29" width="5" height="14" fill="url(#${u}a)"/><rect x="43" y="29" width="5" height="14" fill="url(#${u}a)"/>
   <rect x="11" y="44" width="42" height="5" rx="1" fill="url(#${u}b)"/><circle cx="32" cy="19.5" r="2.5" fill="#ffe08a"/>`],
  food: u => [ 'rose', `<defs>${lin(u+'a','#ffe08a','#f0a94a')}${lin(u+'b','#ff6a5a','#d9382a')}</defs>
   <path d="M32 12L52 46H12z" fill="url(#${u}a)"/><path d="M14 44c6 3 30 3 36 0l2 3c-6 4-34 4-40 0z" fill="#e6a85a"/>
   <circle cx="30" cy="28" r="3.5" fill="url(#${u}b)"/><circle cx="38" cy="38" r="3.5" fill="url(#${u}b)"/><circle cx="24" cy="39" r="3" fill="url(#${u}b)"/><circle cx="33" cy="20" r="1.2" fill="#3c9a3f"/><circle cx="42" cy="32" r="1.2" fill="#3c9a3f"/>`],
  pin: u => [ 'navy', `<defs>${lin(u+'a','#7c8aa8','#3b4560')}</defs><path d="M32 52S18 38 18 27a14 14 0 0 1 28 0c0 11-14 25-14 25z" fill="url(#${u}a)"/><circle cx="32" cy="27" r="5" fill="#fff"/>`]
 };
 const svg = (name, size = 64) => {
  const f = D[name] || D.pin, u = 'i' + (n++) + name.slice(0, 3), [bg, body] = f(u), [c1, c2] = BG[bg];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><defs><radialGradient id="${u}bg" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><circle cx="32" cy="32" r="31" fill="url(#${u}bg)"/><g filter="none">${body}</g><circle cx="32" cy="32" r="30" fill="none" stroke="#fff" stroke-width="2" opacity=".9"/></svg>`;
 };
 return {svg, url: (name, size) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(name, size)), names: Object.keys(D)};
})();
