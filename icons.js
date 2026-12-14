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
  popcorn: u => [ 'rose', `<defs>${lin(u+'a','#ffffff','#e9e2d6')}${lin(u+'b','#ff5a5a','#d42a2a')}${lin(u+'k','#fff6d6','#f5cf6b')}</defs>
   <circle cx="22" cy="19" r="6" fill="url(#${u}k)"/><circle cx="31" cy="15" r="6.5" fill="url(#${u}k)"/><circle cx="41" cy="18" r="6" fill="url(#${u}k)"/><circle cx="27" cy="22" r="5" fill="#fff3c9"/><circle cx="37" cy="22" r="5" fill="#fff3c9"/>
   <path d="M17 23h30l-4 28H21z" fill="url(#${u}a)"/><path d="M21.5 23h5l1 28h-5zM31 23h5l-.5 28h-5zM40.5 23h5l-3.5 28h-4z" fill="url(#${u}b)"/><path d="M17 23h30v3H17z" fill="#c42222"/>`],
  masks: u => [ 'lilac', `<defs>${lin(u+'a','#ffe08a','#e8a317')}${lin(u+'b','#b58cff','#6c3fd1')}</defs>
   <path d="M30 16c-6 3-14 3-19 1 0 12 2 22 10 24 7-1 10-12 9-25z" fill="url(#${u}b)" transform="rotate(-12 20 28)"/>
   <g transform="rotate(-12 20 28)" fill="#3a1f6e"><ellipse cx="16" cy="25" rx="2.6" ry="1.6"/><ellipse cx="25" cy="24.5" rx="2.6" ry="1.6"/><path d="M15 34c3-3 8-3 11 0" stroke="#3a1f6e" stroke-width="2" fill="none" stroke-linecap="round"/></g>
   <path d="M34 22c6 3 14 3 19 1 0 12-2 22-10 24-7-1-10-12-9-25z" fill="url(#${u}a)" transform="rotate(12 44 34)"/>
   <g transform="rotate(12 44 34)" fill="#7a4a00"><ellipse cx="39" cy="30" rx="2.6" ry="1.6"/><ellipse cx="48" cy="30.5" rx="2.6" ry="1.6"/><path d="M38 37c3 4 8 4 11 0" stroke="#7a4a00" stroke-width="2" fill="none" stroke-linecap="round"/></g>`],
  mic: u => [ 'navy', `<defs>${lin(u+'a','#e6ebf5','#8f9ab3')}${lin(u+'b','#4a5470','#1e2230')}<radialGradient id="${u}s" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#fff6c4" stop-opacity=".95"/><stop offset="1" stop-color="#fff6c4" stop-opacity="0"/></radialGradient></defs>
   <path d="M24 6h16l10 46H14z" fill="url(#${u}s)"/>
   <rect x="25" y="13" width="14" height="19" rx="7" fill="url(#${u}a)"/><path d="M27 18h10M27 22h10M27 26h10" stroke="#6b7590" stroke-width="1.2"/>
   <path d="M22 27c0 7 4 11 10 11s10-4 10-11" fill="none" stroke="url(#${u}b)" stroke-width="2.5"/><rect x="30.5" y="38" width="3" height="11" fill="url(#${u}b)"/><rect x="23" y="49" width="18" height="3.5" rx="1.7" fill="url(#${u}b)"/>
   <rect x="27.5" y="15" width="3" height="8" rx="1.5" fill="#fff" opacity=".6"/>`],
  beer: u => [ 'sun', `<defs>${lin(u+'a','#ffd25a','#e89a12')}</defs>
   <path d="M18 24h24v24a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3z" fill="url(#${u}a)"/><path d="M42 28h5a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-5v-4h4v-8h-4z" fill="#f0f3f8" stroke="#c9d0dd"/>
   <path d="M16 22c0-5 4-8 8-7 2-4 9-4 11 0 4-2 9 1 9 6 0 2-1 4-3 4H19c-2 0-3-1-3-3z" fill="#fff"/><path d="M23 30v16M30 30v16M37 30v16" stroke="#fff" stroke-width="1.6" opacity=".35"/>`],
  disco: u => [ 'lilac', `<defs><radialGradient id="${u}a" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#c9b8f5"/><stop offset="1" stop-color="#6c3fd1"/></radialGradient></defs>
   <path d="M32 8v8" stroke="#6b7590" stroke-width="2"/><circle cx="32" cy="34" r="17" fill="url(#${u}a)"/>
   <g stroke="#fff" stroke-width="1" opacity=".55" fill="none"><path d="M15 34h34M17 26h30M17 42h30M22 20h20M22 48h20"/><path d="M32 17v34M24 18c-4 10-4 22 0 32M40 18c4 10 4 22 0 32"/></g>
   <path d="M49 14l1.5 3.5L54 19l-3.5 1.5L49 24l-1.5-3.5L44 19l3.5-1.5z" fill="#ffe08a"/>`],
  wine: u => [ 'rose', `<defs>${lin(u+'a','#7a1f3d','#3d0a1c')}</defs>
   <path d="M28 10h8v12c4 2 6 6 6 10v18a3 3 0 0 1-3 3H25a3 3 0 0 1-3-3V32c0-4 2-8 6-10z" fill="url(#${u}a)"/><rect x="28" y="10" width="8" height="5" fill="#d9a441"/>
   <rect x="23.5" y="33" width="17" height="11" rx="1" fill="#f6eedc"/><path d="M27 37h10M28 40h8" stroke="#7a1f3d" stroke-width="1.3"/><rect x="25" y="24" width="3" height="20" rx="1.5" fill="#fff" opacity=".25"/>`],
  burger: u => [ 'sand', `<defs>${lin(u+'a','#f7b955','#d98a24')}${lin(u+'m','#8a4a26','#5c2e14')}</defs>
   <path d="M14 30c0-10 8-15 18-15s18 5 18 15z" fill="url(#${u}a)"/><g fill="#fff5d6"><ellipse cx="25" cy="21" rx="1.6" ry="1"/><ellipse cx="33" cy="19" rx="1.6" ry="1"/><ellipse cx="40" cy="23" rx="1.6" ry="1"/></g>
   <path d="M13 31c4 3 8-1 11 2s7-2 9 1 7-2 9 1 6-1 9-4v2c-2 3-5 4-8 3H17c-3 0-4-2-4-5z" fill="#6cc04a"/><path d="M13 34h38l-2 3H15z" fill="#ffcf3a"/>
   <rect x="13" y="36" width="38" height="6" rx="3" fill="url(#${u}m)"/><path d="M14 43h36c0 4-3 6-6 6H20c-3 0-6-2-6-6z" fill="url(#${u}a)"/>`],
  croissant: u => [ 'sand', `<defs>${lin(u+'a','#ffc56b','#d07a1c')}</defs>
   <path d="M10 40c2-10 10-18 22-18s20 8 22 18c-3 3-7 3-9 1l-2-5c-2 3-5 5-11 5s-9-2-11-5l-2 5c-2 2-6 2-9-1z" fill="url(#${u}a)"/>
   <path d="M22 26c2 5 3 9 2 14M32 22v18M42 26c-2 5-3 9-2 14" stroke="#a85a10" stroke-width="1.6" fill="none" opacity=".7"/><ellipse cx="27" cy="27" rx="5" ry="2" fill="#fff" opacity=".35"/>`],
  icecream: u => [ 'pink', `<defs>${lin(u+'a','#f2c27a','#c98a3a')}<radialGradient id="${u}b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe0ee"/><stop offset="1" stop-color="#f27aaa"/></radialGradient></defs>
   <path d="M21 30h22L32 56z" fill="url(#${u}a)"/><path d="M24 34l14 8M26 40l10 6M38 34l-12 12" stroke="#a86a20" stroke-width="1" opacity=".6"/>
   <circle cx="32" cy="22" r="11" fill="url(#${u}b)"/><path d="M20 28c3 3 6 1 8 3s6 0 8-1 5 1 8-2" stroke="#f27aaa" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="33" cy="10" r="3" fill="#e0303a"/><ellipse cx="28" cy="18" rx="3.5" ry="2" fill="#fff" opacity=".5"/>`],
  museum: u => [ 'sand', `<defs>${lin(u+'a','#ffffff','#d9cdb5')}${lin(u+'b','#e8dcc2','#b8a47c')}</defs>
   <path d="M32 10l22 11H10z" fill="url(#${u}b)"/><rect x="11" y="21" width="42" height="4" fill="url(#${u}a)"/>
   <g fill="url(#${u}a)"><rect x="14" y="26" width="5" height="18"/><rect x="23" y="26" width="5" height="18"/><rect x="36" y="26" width="5" height="18"/><rect x="45" y="26" width="5" height="18"/></g>
   <rect x="10" y="44" width="44" height="4" fill="url(#${u}b)"/><rect x="8" y="48" width="48" height="4" rx="1" fill="#a8956c"/><circle cx="32" cy="17" r="2" fill="#a8956c"/>`],
  palette: u => [ 'mint', `<defs>${lin(u+'a','#fff4e0','#e2c99a')}</defs>
   <path d="M32 12c12 0 21 8 21 18 0 6-4 8-8 8h-4c-3 0-4 3-2 5 2 3 0 8-7 8-12 0-21-9-21-20s9-19 21-19z" fill="url(#${u}a)"/><circle cx="27" cy="44" r="3.2" fill="#fff" stroke="#d9c08a"/>
   <circle cx="22" cy="26" r="4" fill="#e0303a"/><circle cx="32" cy="20" r="4" fill="#2f7dea"/><circle cx="42" cy="24" r="4" fill="#f5c518"/><circle cx="21" cy="37" r="4" fill="#2bb673"/>
   <path d="M44 46l12-16 2 2-12 16z" fill="#8a5a2b"/><path d="M42 49l3-4 2 2-3 3z" fill="#e0303a"/>`],
  monument: u => [ 'navy', `<defs>${lin(u+'a','#ffffff','#b7c0d6')}</defs>
   <path d="M28 14l4-6 4 6v32h-8z" fill="url(#${u}a)"/><path d="M32 8l4 6h-8z" fill="#ffe08a"/><rect x="22" y="46" width="20" height="4" fill="#9aa5bd"/><rect x="18" y="50" width="28" height="4" rx="1" fill="#7c8aa8"/>
   <rect x="29.5" y="16" width="2" height="28" fill="#fff" opacity=".8"/>`],
  camera: u => [ 'teal', `<defs>${lin(u+'a','#5d6680','#262c3d')}<radialGradient id="${u}b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#a7e3ff"/><stop offset="1" stop-color="#1f5fa8"/></radialGradient></defs>
   <path d="M14 24h8l3-5h14l3 5h8a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V27a3 3 0 0 1 3-3z" fill="url(#${u}a)"/><circle cx="32" cy="36" r="10" fill="#c9d0dd"/><circle cx="32" cy="36" r="7.5" fill="url(#${u}b)"/>
   <circle cx="29.5" cy="33.5" r="2.2" fill="#fff" opacity=".7"/><rect x="44" y="27" width="5" height="3" rx="1" fill="#ffe08a"/>`],
  paw: u => [ 'sand', `<defs>${lin(u+'a','#a0704a','#5c3a1e')}</defs>
   <g fill="url(#${u}a)"><ellipse cx="32" cy="40" rx="11" ry="9"/><ellipse cx="18" cy="28" rx="4.5" ry="6" transform="rotate(-20 18 28)"/><ellipse cx="26" cy="20" rx="4.5" ry="6"/><ellipse cx="38" cy="20" rx="4.5" ry="6"/><ellipse cx="46" cy="28" rx="4.5" ry="6" transform="rotate(20 46 28)"/></g>
   <ellipse cx="28" cy="37" rx="4" ry="2" fill="#fff" opacity=".3"/>`],
  shirt: u => [ 'sky', `<defs>${lin(u+'a','#6fb8ff','#2a6fd1')}</defs>
   <path d="M24 12l-12 7 4 10 5-2v25h22V27l5 2 4-10-12-7c-1 4-4 6-8 6s-7-2-8-6z" fill="url(#${u}a)"/><path d="M24 12c1 4 4 6 8 6s7-2 8-6" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/>
   <rect x="23" y="28" width="3" height="20" rx="1.5" fill="#fff" opacity=".25"/>`],
  diamond: u => [ 'sky', `<defs>${lin(u+'a','#e6f6ff','#7fc4f2')}${lin(u+'b','#a7e3ff','#3a8fd9')}</defs>
   <path d="M20 16h24l10 12-22 26L10 28z" fill="url(#${u}a)"/><path d="M10 28h44L32 54z" fill="url(#${u}b)"/><path d="M20 16l6 12 6-12 6 12 6-12M26 28l6 26 6-26" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8"/>`],
  book: u => [ 'mint', `<defs>${lin(u+'a','#3fc48a','#1a7a52')}</defs>
   <path d="M14 16a4 4 0 0 1 4-4h28v36H18a4 4 0 0 0-4 4z" fill="url(#${u}a)"/><path d="M14 52a4 4 0 0 1 4-4h28v4H18" fill="#f6eedc"/><path d="M18 48h28v4H18z" fill="#f6eedc"/>
   <rect x="22" y="20" width="18" height="3" rx="1.5" fill="#fff" opacity=".8"/><rect x="22" y="26" width="12" height="2" rx="1" fill="#fff" opacity=".5"/><path d="M38 12v14l3-2 3 2V12" fill="#e0303a"/>`],
  flower: u => [ 'pink', `<defs><radialGradient id="${u}a" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffd6e7"/><stop offset="1" stop-color="#f25a95"/></radialGradient></defs>
   <path d="M32 34v20" stroke="#2bb673" stroke-width="3"/><path d="M32 46c-6 0-10-4-10-8 5 0 10 3 10 8zM32 50c6 0 10-4 10-8-5 0-10 3-10 8z" fill="#3fc48a"/>
   <g fill="url(#${u}a)"><circle cx="32" cy="16" r="7"/><circle cx="41" cy="23" r="7"/><circle cx="38" cy="33" r="7"/><circle cx="26" cy="33" r="7"/><circle cx="23" cy="23" r="7"/></g><circle cx="32" cy="25" r="5" fill="#ffd25a"/>`],
  basket: u => [ 'mint', `<defs>${lin(u+'a','#f2c27a','#b8782e')}</defs>
   <circle cx="24" cy="24" r="6" fill="#e0303a"/><circle cx="34" cy="21" r="6" fill="#f5a623"/><path d="M38 12c4 2 6 6 6 12h-4c0-5-2-8-4-10z" fill="#2bb673"/><circle cx="41" cy="26" r="5" fill="#8fd14f"/>
   <path d="M10 28h44l-5 22a3 3 0 0 1-3 2H18a3 3 0 0 1-3-2z" fill="url(#${u}a)"/><path d="M18 34l3 14M26 34l1 14M34 34v14M42 34l-1 14M14 40h36" stroke="#8a5420" stroke-width="1.4" opacity=".7"/>`],
  phone: u => [ 'navy', `<defs>${lin(u+'a','#4a5470','#1e2230')}${lin(u+'b','#9ad6ff','#4a6cf2')}</defs>
   <rect x="20" y="9" width="24" height="46" rx="5" fill="url(#${u}a)"/><rect x="22.5" y="14" width="19" height="34" rx="2" fill="url(#${u}b)"/><rect x="28" y="11" width="8" height="1.6" rx=".8" fill="#6b7590"/><circle cx="32" cy="51.5" r="1.8" fill="#6b7590"/>
   <path d="M24 16l15 0-15 18z" fill="#fff" opacity=".2"/>`],
  gift: u => [ 'lilac', `<defs>${lin(u+'a','#b58cff','#6c3fd1')}</defs>
   <rect x="14" y="26" width="36" height="26" rx="2" fill="url(#${u}a)"/><rect x="12" y="20" width="40" height="8" rx="2" fill="#8a5ee8"/><rect x="29" y="20" width="6" height="32" fill="#ffd25a"/>
   <path d="M32 20c-4-8-14-8-12-2 1 3 7 3 12 2zM32 20c4-8 14-8 12-2-1 3-7 3-12 2z" fill="#ffd25a" stroke="#e8a317"/>`],
  bed: u => [ 'teal', `<defs>${lin(u+'a','#6fb8ff','#2a6fd1')}${lin(u+'b','#8a6a4a','#5c3a1e')}</defs>
   <rect x="9" y="18" width="5" height="34" rx="1.5" fill="url(#${u}b)"/><rect x="50" y="32" width="5" height="20" rx="1.5" fill="url(#${u}b)"/>
   <rect x="14" y="36" width="36" height="9" fill="url(#${u}a)"/><rect x="16" y="28" width="12" height="8" rx="3" fill="#fff"/><path d="M26 30h22a2 2 0 0 1 2 2v4H26z" fill="#7fc4f2"/><rect x="9" y="44" width="46" height="4" fill="url(#${u}b)"/>`],
  swim: u => [ 'sky', `<defs>${lin(u+'a','#6fd3ff','#1f7ad1')}</defs>
   <path d="M38 12v26M48 12v26M38 20h10M38 28h10" stroke="#b7c0d6" stroke-width="3" stroke-linecap="round"/>
   <path d="M8 38c4-3 8-3 12 0s8 3 12 0 8-3 12 0 8 3 12 0v16H8z" fill="url(#${u}a)"/><path d="M8 46c4-3 8-3 12 0s8 3 12 0 8-3 12 0 8 3 12 0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>
   <circle cx="20" cy="28" r="4" fill="#f8b98a"/>`],
  note: u => [ 'lilac', `<defs>${lin(u+'a','#7c5cff','#3a1f9e')}</defs>
   <path d="M26 16l22-5v30" fill="none" stroke="url(#${u}a)" stroke-width="4"/><path d="M26 16v28" stroke="url(#${u}a)" stroke-width="4"/>
   <ellipse cx="21" cy="45" rx="7" ry="5.5" fill="url(#${u}a)" transform="rotate(-20 21 45)"/><ellipse cx="43" cy="42" rx="7" ry="5.5" fill="url(#${u}a)" transform="rotate(-20 43 42)"/><path d="M26 22l22-5" stroke="#3a1f9e" stroke-width="3"/>`],
  pill: u => [ 'mint', `<defs>${lin(u+'a','#ff7a7a','#d42a2a')}</defs>
   <g transform="rotate(-40 32 32)"><rect x="14" y="24" width="36" height="16" rx="8" fill="#fff" stroke="#c9d0dd"/><path d="M22 24h10v16H22a8 8 0 0 1 0-16z" fill="url(#${u}a)"/><rect x="18" y="27" width="12" height="3" rx="1.5" fill="#fff" opacity=".5"/></g>
   <path d="M44 42h8M48 38v8" stroke="#2bb673" stroke-width="3" stroke-linecap="round"/>`],
  ticket: u => [ 'sun', `<defs>${lin(u+'a','#ffd25a','#f0a01a')}</defs>
   <path d="M10 22h44v7a4 4 0 0 0 0 8v7H10v-7a4 4 0 0 0 0-8z" fill="url(#${u}a)" transform="rotate(-10 32 33)"/><g transform="rotate(-10 32 33)"><path d="M40 23v20" stroke="#b86a00" stroke-width="1.5" stroke-dasharray="2 2"/><path d="M24 29l1.6 3.4 3.7.5-2.7 2.6.6 3.7-3.2-1.8-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z" fill="#fff"/></g>`],
  sushi: u => [ 'teal', `<defs>${lin(u+'a','#ff9a7a','#e8553a')}</defs>
   <rect x="9" y="38" width="46" height="5" rx="2" fill="#8a5a2b"/>
   <g><ellipse cx="22" cy="31" rx="10" ry="7" fill="#fff"/><path d="M12 29c3-6 17-6 20 0-3 3-17 3-20 0z" fill="url(#${u}a)"/><path d="M15 29l3-3M20 29l3-3M25 29l3-3" stroke="#fff" stroke-width="1.2" opacity=".7"/><rect x="20" y="29" width="4" height="9" fill="#26303f"/></g>
   <g><circle cx="43" cy="30" r="9" fill="#26303f"/><circle cx="43" cy="30" r="6.5" fill="#fff"/><circle cx="43" cy="30" r="3" fill="url(#${u}a)"/><circle cx="41.5" cy="29" r="1" fill="#3fc48a"/></g>`],
  taco: u => [ 'sun', `<defs>${lin(u+'a','#ffd56b','#e8a317')}</defs>
   <path d="M10 42a22 22 0 0 1 44 0z" fill="url(#${u}a)"/><path d="M14 40c2-8 6-12 10-13 3 3 6-2 9 1 3-2 7 0 9 1 4 1 7 5 8 11" fill="#6cc04a"/>
   <circle cx="22" cy="33" r="2.5" fill="#e0303a"/><circle cx="32" cy="30" r="2.5" fill="#e0303a"/><circle cx="41" cy="33" r="2.5" fill="#e0303a"/><path d="M18 38c5-3 9-2 14-4s10 0 14 4" stroke="#8a4a26" stroke-width="3" fill="none"/>
   <path d="M10 42h44" stroke="#c98a1a" stroke-width="2"/>`],
  noodles: u => [ 'rose', `<defs>${lin(u+'a','#ff6a5a','#c42a2a')}</defs>
   <path d="M44 8L28 30M50 12L31 31" stroke="#8a5a2b" stroke-width="2.5" stroke-linecap="round"/>
   <path d="M18 30c2-6 4-6 6 0s4 6 6 0 4-6 6 0 4 6 6 0" stroke="#ffe08a" stroke-width="2.5" fill="none"/>
   <path d="M10 30h44c0 12-9 21-22 21S10 42 10 30z" fill="url(#${u}a)"/><path d="M14 36h36" stroke="#fff" stroke-width="2" stroke-dasharray="4 3" opacity=".6"/><circle cx="40" cy="28" r="4" fill="#fff"/><circle cx="40" cy="28" r="1.8" fill="#ffc23a"/>`],
  bagel: u => [ 'sand', `<defs><radialGradient id="${u}a" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f7c27a"/><stop offset="1" stop-color="#b86a24"/></radialGradient></defs>
   <circle cx="32" cy="33" r="18" fill="url(#${u}a)"/><circle cx="32" cy="33" r="6" fill="#fbecd2"/><circle cx="32" cy="33" r="6" fill="none" stroke="#8a4a16" stroke-width="1"/>
   <g fill="#fff8e6"><ellipse cx="24" cy="23" rx="1.4" ry=".8"/><ellipse cx="38" cy="22" rx="1.4" ry=".8"/><ellipse cx="44" cy="32" rx="1.4" ry=".8"/><ellipse cx="22" cy="40" rx="1.4" ry=".8"/><ellipse cx="34" cy="45" rx="1.4" ry=".8"/><ellipse cx="42" cy="41" rx="1.4" ry=".8"/><ellipse cx="20" cy="31" rx="1.4" ry=".8"/></g>`],
  donut: u => [ 'pink', `<defs>${lin(u+'a','#f2c27a','#c98a3a')}${lin(u+'b','#ff9ac4','#f25a95')}</defs>
   <circle cx="32" cy="34" r="18" fill="url(#${u}a)"/><path d="M15 31c2-9 9-14 17-14s15 5 17 14c-2 4-5 1-7 4-2 2-4-1-6 1s-5-1-8 1-5-2-7 0-5-3-6-6z" fill="url(#${u}b)"/>
   <circle cx="32" cy="32" r="6" fill="#ffd6e7"/><g stroke-width="2" stroke-linecap="round"><path d="M22 24l2 1" stroke="#ffd25a"/><path d="M40 22l2-1" stroke="#7fd3cf"/><path d="M44 30l1 2" stroke="#fff"/><path d="M26 34l-1 2" stroke="#7fd3cf"/><path d="M36 38l2 0" stroke="#ffd25a"/></g>`],
  cocktail: u => [ 'teal', `<defs>${lin(u+'a','#7fe3d6','#19a8a0')}</defs>
   <path d="M12 14h40L32 36z" fill="url(#${u}a)"/><path d="M12 14h40" stroke="#fff" stroke-width="2"/><path d="M32 36v14M23 52h18" stroke="#c9d0dd" stroke-width="3" stroke-linecap="round"/>
   <circle cx="44" cy="12" r="6" fill="#ffd25a"/><path d="M44 6v12M38 12h12" stroke="#f0a01a" stroke-width="1"/><path d="M26 20l12-14" stroke="#e0303a" stroke-width="1.6"/><circle cx="26" cy="20" r="2.5" fill="#e0303a"/>`],
  boba: u => [ 'sand', `<defs>${lin(u+'a','#f6dcc0','#d9a77a')}</defs>
   <path d="M36 6l-4 12" stroke="#f25a95" stroke-width="3" stroke-linecap="round"/><rect x="18" y="16" width="28" height="5" rx="2" fill="#fff" opacity=".9"/>
   <path d="M19 21h26l-3 30a3 3 0 0 1-3 3H25a3 3 0 0 1-3-3z" fill="url(#${u}a)"/><g fill="#3a2414"><circle cx="26" cy="47" r="2.3"/><circle cx="31" cy="49" r="2.3"/><circle cx="36" cy="47" r="2.3"/><circle cx="29" cy="44" r="2.3"/><circle cx="35" cy="43" r="2.3"/><circle cx="39" cy="49" r="2"/></g>
   <rect x="22" y="24" width="3" height="16" rx="1.5" fill="#fff" opacity=".35"/>`],
  sandwich: u => [ 'sun', `<defs>${lin(u+'a','#f7d08a','#d9963a')}</defs>
   <path d="M10 38L32 16l22 22z" fill="url(#${u}a)"/><path d="M12 38l20-20 20 20z" fill="#fff4dc"/>
   <path d="M10 38c6 3 10-2 14 1s8-2 12 0 8-3 12 0 5 0 6-1v3H10z" fill="#6cc04a"/><path d="M10 41h44v3H10z" fill="#f25a5a"/><path d="M10 44h44v3H10z" fill="#ffd25a"/><path d="M10 47h44l-2 4H12z" fill="url(#${u}a)"/>`],
  scissors: u => [ 'navy', `<defs>${lin(u+'a','#e6ebf5','#8f9ab3')}${lin(u+'b','#ff6a9a','#d42a6a')}</defs>
   <path d="M26 34L46 10M38 34L18 10" stroke="url(#${u}a)" stroke-width="4.5" stroke-linecap="round"/><circle cx="32" cy="27" r="2" fill="#6b7590"/>
   <circle cx="22" cy="44" r="7" fill="none" stroke="url(#${u}b)" stroke-width="4"/><circle cx="42" cy="44" r="7" fill="none" stroke="url(#${u}b)" stroke-width="4"/>`],
  lipstick: u => [ 'pink', `<defs>${lin(u+'a','#ffe08a','#d9a441')}${lin(u+'b','#ff4f7a','#b81a4a')}</defs>
   <path d="M26 22l10-10c2-1 3 0 3 2v10H26z" fill="url(#${u}b)"/><rect x="24" y="24" width="16" height="8" rx="1" fill="url(#${u}a)"/><rect x="22" y="32" width="20" height="20" rx="2" fill="#2a2f40"/>
   <rect x="25" y="35" width="3" height="14" rx="1.5" fill="#fff" opacity=".25"/><rect x="44" y="36" width="8" height="16" rx="2" fill="url(#${u}b)"/><rect x="45.5" y="32" width="5" height="5" rx="1" fill="#2a2f40"/>`],
  washer: u => [ 'sky', `<defs>${lin(u+'a','#ffffff','#d6dce8')}<radialGradient id="${u}b" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#bfe8ff"/><stop offset="1" stop-color="#3a8fd9"/></radialGradient></defs>
   <rect x="14" y="10" width="36" height="44" rx="4" fill="url(#${u}a)" stroke="#b7c0d6"/><path d="M14 19h36" stroke="#b7c0d6"/><circle cx="20" cy="14.5" r="2" fill="#2bb673"/><rect x="34" y="13.5" width="12" height="2.5" rx="1.2" fill="#b7c0d6"/>
   <circle cx="32" cy="36" r="12" fill="#9aa5bd"/><circle cx="32" cy="36" r="9.5" fill="url(#${u}b)"/><path d="M24 38c3-2 5 2 8 0s5-2 8 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".7"/>`],
  bike: u => [ 'mint', `<defs>${lin(u+'a','#3fc48a','#1a7a52')}</defs>
   <g fill="none" stroke="#2a2f40" stroke-width="3"><circle cx="18" cy="40" r="9"/><circle cx="46" cy="40" r="9"/></g>
   <path d="M18 40l8-14h14l6 14M26 26l6 14h-14M32 40l8-14M24 22h6M40 26l-2-6h5" fill="none" stroke="url(#${u}a)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`],
  fuel: u => [ 'rose', `<defs>${lin(u+'a','#ff6a5a','#c42a2a')}</defs>
   <rect x="14" y="12" width="24" height="40" rx="3" fill="url(#${u}a)"/><rect x="18" y="16" width="16" height="11" rx="1.5" fill="#fff"/><rect x="12" y="50" width="28" height="4" rx="1" fill="#6b7590"/>
   <path d="M38 22h4a3 3 0 0 1 3 3v17a3 3 0 0 0 6 0V24l-5-6" fill="none" stroke="#4a5470" stroke-width="2.6" stroke-linecap="round"/><path d="M21 20h10" stroke="#e0303a" stroke-width="2"/>`],
  cross: u => [ 'rose', `<defs>${lin(u+'a','#ff6a6a','#d42a2a')}</defs>
   <rect x="14" y="14" width="36" height="36" rx="8" fill="#fff" stroke="#f2a0a0"/><path d="M27 20h10v7h7v10h-7v7H27v-7h-7V27h7z" fill="url(#${u}a)"/>`],
  tooth: u => [ 'sky', `<defs>${lin(u+'a','#ffffff','#d6dce8')}</defs>
   <path d="M20 14c4-3 8 0 12 0s8-3 12 0c5 4 4 12 1 18-2 5-2 16-6 18-3 1-3-10-7-10s-4 11-7 10c-4-2-4-13-6-18-3-6-4-14 1-18z" fill="url(#${u}a)" stroke="#9aa5bd"/>
   <path d="M22 19c2-2 5-1 6 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M46 12l2 3 3 1-3 1-2 3-1-3-3-1 3-1z" fill="#4aa8ff"/>`],
  gradcap: u => [ 'navy', `<defs>${lin(u+'a','#4a5470','#1e2230')}</defs>
   <path d="M32 14L8 25l24 11 24-11z" fill="url(#${u}a)"/><path d="M18 30v10c0 4 7 7 14 7s14-3 14-7V30l-14 6z" fill="#3a4258"/>
   <path d="M50 27v14" stroke="#ffd25a" stroke-width="2"/><circle cx="50" cy="43" r="2.5" fill="#ffd25a"/><path d="M14 24l18-8" stroke="#fff" stroke-width="1.2" opacity=".35"/>`],
  envelope: u => [ 'sky', `<defs>${lin(u+'a','#ffffff','#dfe5f5')}</defs>
   <rect x="10" y="18" width="44" height="30" rx="3" fill="url(#${u}a)" stroke="#9aa5bd"/><path d="M11 20l21 15 21-15" fill="none" stroke="#9aa5bd" stroke-width="2"/>
   <rect x="42" y="22" width="8" height="9" rx="1" fill="#e0303a"/><path d="M14 44l12-10M50 44L38 34" stroke="#c9d0dd" stroke-width="1.5"/>`],
  bus: u => [ 'sky', `<defs>${lin(u+'a','#4aa8ff','#1f5fa8')}</defs>
   <rect x="13" y="10" width="38" height="40" rx="6" fill="url(#${u}a)"/><rect x="17" y="16" width="30" height="16" rx="2" fill="#d6ecff"/><rect x="17" y="12" width="30" height="3" rx="1.5" fill="#ffd25a"/>
   <circle cx="21" cy="41" r="3" fill="#fff"/><circle cx="43" cy="41" r="3" fill="#fff"/><rect x="16" y="50" width="7" height="5" rx="1.5" fill="#2a2f40"/><rect x="41" y="50" width="7" height="5" rx="1.5" fill="#2a2f40"/>`],
  train: u => [ 'lilac', `<defs>${lin(u+'a','#b58cff','#6c3fd1')}</defs>
   <rect x="15" y="8" width="34" height="40" rx="8" fill="url(#${u}a)"/><rect x="19" y="14" width="26" height="14" rx="2" fill="#e9dcff"/><circle cx="23" cy="38" r="3" fill="#ffd25a"/><circle cx="41" cy="38" r="3" fill="#ffd25a"/>
   <path d="M22 48l-6 8M42 48l6 8M18 54h28" stroke="#6b7590" stroke-width="2.5" stroke-linecap="round"/>`],
  boat: u => [ 'sky', `<defs>${lin(u+'a','#ffffff','#d6dce8')}${lin(u+'w','#6fd3ff','#1f7ad1')}</defs>
   <path d="M32 8v28" stroke="#8a5a2b" stroke-width="2.5"/><path d="M34 10l14 24H34z" fill="url(#${u}a)" stroke="#c9d0dd"/><path d="M30 14L18 34h12z" fill="#ff6a5a"/>
   <path d="M12 38h40l-6 10H18z" fill="#2a2f40"/><path d="M6 50c4-3 8-3 12 0s8 3 12 0 8-3 12 0 8 3 12 0 6-2 4-1v7H6z" fill="url(#${u}w)"/>`],
  bowling: u => [ 'lilac', `<defs>${lin(u+'a','#ffffff','#d6dce8')}<radialGradient id="${u}b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#8a6cff"/><stop offset="1" stop-color="#2a1a6e"/></radialGradient></defs>
   <path d="M18 10c3 0 4 3 3 7-1 3 4 9 4 18s-3 17-7 17-7-8-7-17 5-15 4-18c-1-4 0-7 3-7z" fill="url(#${u}a)" stroke="#c9d0dd"/><path d="M14 22h8M14 25h8" stroke="#e0303a" stroke-width="1.6"/>
   <circle cx="41" cy="38" r="14" fill="url(#${u}b)"/><g fill="#1a1040"><circle cx="37" cy="32" r="2"/><circle cx="43" cy="31" r="2"/><circle cx="40" cy="37" r="2"/></g>`],
  dice: u => [ 'rose', `<defs>${lin(u+'a','#ff6a5a','#c42a2a')}${lin(u+'b','#ffffff','#e6ebf5')}</defs>
   <rect x="10" y="20" width="26" height="26" rx="5" fill="url(#${u}a)" transform="rotate(-12 23 33)"/><g fill="#fff" transform="rotate(-12 23 33)"><circle cx="17" cy="27" r="2.4"/><circle cx="23" cy="33" r="2.4"/><circle cx="29" cy="39" r="2.4"/></g>
   <rect x="30" y="14" width="24" height="24" rx="5" fill="url(#${u}b)" stroke="#c9d0dd" transform="rotate(14 42 26)"/><g fill="#2a2f40" transform="rotate(14 42 26)"><circle cx="36" cy="20" r="2.2"/><circle cx="48" cy="20" r="2.2"/><circle cx="36" cy="32" r="2.2"/><circle cx="48" cy="32" r="2.2"/></g>`],
  spa: u => [ 'mint', `<defs>${lin(u+'a','#6fe0a8','#1fa86b')}</defs>
   <path d="M32 12c6 6 8 14 0 26-8-12-6-20 0-26z" fill="url(#${u}a)"/><path d="M32 38c-10 0-18-6-20-14 8 0 16 4 20 14zM32 38c10 0 18-6 20-14-8 0-16 4-20 14z" fill="#3fc48a"/>
   <ellipse cx="32" cy="46" rx="16" ry="5" fill="#cfd6e4"/><g fill="#9aa5bd"><ellipse cx="22" cy="46" rx="5" ry="3.5"/><ellipse cx="33" cy="47" rx="6" ry="4"/><ellipse cx="43" cy="46" rx="4.5" ry="3"/></g>`],
  hammer: u => [ 'sand', `<defs>${lin(u+'a','#c98a4a','#8a5420')}${lin(u+'b','#8f9ab3','#4a5470')}</defs>
   <path d="M30 26l6 6-16 18a4 4 0 0 1-6-6z" fill="url(#${u}a)"/><path d="M24 16l10-6 4 4 4-2 8 8-4 4-4-2-8 8-12-12z" fill="url(#${u}b)"/><path d="M28 16l8-5" stroke="#fff" stroke-width="1.4" opacity=".5"/>`],
  sofa: u => [ 'peach', `<defs>${lin(u+'a','#ff9a5a','#d9601a')}</defs>
   <rect x="14" y="18" width="36" height="16" rx="5" fill="url(#${u}a)"/><rect x="8" y="26" width="10" height="20" rx="4" fill="url(#${u}a)"/><rect x="46" y="26" width="10" height="20" rx="4" fill="url(#${u}a)"/>
   <rect x="16" y="32" width="32" height="12" rx="3" fill="#ffb27a"/><path d="M32 32v12" stroke="#d9601a" stroke-width="1.4"/><rect x="12" y="46" width="4" height="5" fill="#5c3a1e"/><rect x="48" y="46" width="4" height="5" fill="#5c3a1e"/>`],
  glasses: u => [ 'sky', `<defs>${lin(u+'a','#bfe8ff','#4aa8ff')}</defs>
   <g fill="url(#${u}a)" stroke="#2a2f40" stroke-width="3"><rect x="9" y="26" width="19" height="15" rx="7"/><rect x="36" y="26" width="19" height="15" rx="7"/></g><path d="M28 31c2-3 6-3 8 0" stroke="#2a2f40" stroke-width="3" fill="none"/>
   <path d="M9 30l-3-6M55 30l3-6" stroke="#2a2f40" stroke-width="3" stroke-linecap="round"/><path d="M13 30l6 0" stroke="#fff" stroke-width="2" opacity=".7"/>`],
  gamepad: u => [ 'lilac', `<defs>${lin(u+'a','#4a5470','#1e2230')}</defs>
   <path d="M18 20h28c7 0 11 8 11 18 0 8-4 12-8 12-5 0-7-7-11-7H26c-4 0-6 7-11 7-4 0-8-4-8-12 0-10 4-18 11-18z" fill="url(#${u}a)"/>
   <path d="M17 29v10M12 34h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="43" cy="30" r="2.6" fill="#f25a95"/><circle cx="49" cy="35" r="2.6" fill="#ffd25a"/><circle cx="43" cy="40" r="2.6" fill="#3fc48a"/><circle cx="37" cy="35" r="2.6" fill="#4aa8ff"/>`],
  plug: u => [ 'mint', `<defs>${lin(u+'a','#3fc48a','#1a7a52')}</defs>
   <rect x="16" y="10" width="26" height="40" rx="4" fill="url(#${u}a)"/><rect x="20" y="15" width="18" height="12" rx="2" fill="#d4f5e6"/><path d="M30 17l-4 6h4l-2 5 6-7h-4l2-4z" fill="#1a7a52"/>
   <path d="M42 26h4a3 3 0 0 1 3 3v12a4 4 0 0 1-8 0v-3" fill="none" stroke="#2a2f40" stroke-width="2.6"/><rect x="13" y="50" width="32" height="4" rx="1" fill="#6b7590"/>`],
  tent: u => [ 'mint', `<defs>${lin(u+'a','#ffb24a','#e0602a')}</defs>
   <path d="M32 12L8 50h48z" fill="url(#${u}a)"/><path d="M32 22l-9 28h18z" fill="#5c2e14"/><path d="M32 12v38" stroke="#fff" stroke-width="1.2" opacity=".5"/><path d="M6 50h52" stroke="#3c9a3f" stroke-width="3" stroke-linecap="round"/>`],
  steak: u => [ 'rose', `<defs>${lin(u+'a','#c9563a','#7a2414')}</defs>
   <ellipse cx="32" cy="40" rx="24" ry="9" fill="#e6ebf5"/><ellipse cx="32" cy="39" rx="20" ry="6.5" fill="#fff"/>
   <path d="M18 34c0-8 8-14 18-13 8 1 12 6 10 12-1 4-6 6-14 7-9 1-14-1-14-6z" fill="url(#${u}a)"/><path d="M24 30l14-4M23 35l18-5" stroke="#4a1208" stroke-width="2" opacity=".55"/><path d="M38 24c3 0 6 2 6 5" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>
   <path d="M50 14l-8 16" stroke="#8f9ab3" stroke-width="2.5" stroke-linecap="round"/>`],
  chicken: u => [ 'peach', `<defs>${lin(u+'a','#ffb25a','#c9601a')}</defs>
   <path d="M38 14c8 0 13 7 11 15-2 7-9 10-15 9l-10 10c2 3-1 6-4 4-2 2-5 0-4-3-3-1-2-5 1-5l10-10c-2-6 0-14 5-17 2-2 4-3 6-3z" fill="url(#${u}a)"/>
   <g fill="#a84a10" opacity=".55"><circle cx="38" cy="22" r="1.5"/><circle cx="44" cy="26" r="1.3"/><circle cx="36" cy="30" r="1.5"/><circle cx="42" cy="33" r="1.2"/></g><path d="M18 46l-4 4" stroke="#fff4dc" stroke-width="4" stroke-linecap="round"/>`],
  hotdog: u => [ 'sun', `<defs>${lin(u+'a','#ffd08a','#e0963a')}${lin(u+'b','#e86a4a','#a8321a')}</defs>
   <rect x="8" y="30" width="48" height="16" rx="8" fill="url(#${u}a)"/><rect x="6" y="26" width="52" height="10" rx="5" fill="url(#${u}b)"/>
   <path d="M12 31c4-3 6 3 10 0s6 3 10 0 6 3 10 0 6 3 10 0" stroke="#ffd21a" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="10" y="36" width="44" height="6" rx="3" fill="#f2b86a"/>`],
  curry: u => [ 'sun', `<defs>${lin(u+'a','#ffb03a','#d9701a')}</defs>
   <ellipse cx="32" cy="38" rx="24" ry="10" fill="#e6ebf5"/><path d="M10 36c0 8 10 13 22 13s22-5 22-13z" fill="#cfd6e4"/>
   <ellipse cx="32" cy="35" rx="20" ry="7" fill="url(#${u}a)"/><path d="M14 34c4-3 7 2 10-1M38 32c3-2 6 1 9 0" stroke="#fff4dc" stroke-width="2" fill="none" opacity=".6"/><circle cx="26" cy="33" r="1.4" fill="#3fc48a"/><circle cx="40" cy="36" r="1.4" fill="#3fc48a"/>
   <path d="M24 22c-2-3 2-5 0-8M32 20c-2-3 2-5 0-8M40 22c-2-3 2-5 0-8" stroke="#b7c0d6" stroke-width="2" fill="none" stroke-linecap="round"/>`],
  dumpling: u => [ 'teal', `<defs>${lin(u+'a','#ffffff','#e6dcc8')}</defs>
   <ellipse cx="32" cy="46" rx="24" ry="6" fill="#c98a4a"/><path d="M8 44h48" stroke="#8a5420" stroke-width="2"/>
   <path d="M12 40c0-10 9-17 20-17s20 7 20 17c-6 3-34 3-40 0z" fill="url(#${u}a)" stroke="#d6cbb4"/><path d="M20 30c2 3 2 6 1 9M27 26c1 4 1 8 0 12M34 25v13M41 27c-1 4-1 8 0 11" stroke="#d6cbb4" stroke-width="1.6" fill="none"/>`],
  teapot: u => [ 'mint', `<defs>${lin(u+'a','#6fe0a8','#1fa86b')}</defs>
   <path d="M16 30c0-8 7-12 16-12s16 4 16 12v10c0 6-6 10-16 10s-16-4-16-10z" fill="url(#${u}a)"/><path d="M48 30c5-2 9 1 9 5s-4 6-9 6" fill="none" stroke="#1a7a52" stroke-width="3"/>
   <path d="M16 32l-8-6c-2 0-2 3 0 4l8 8" fill="url(#${u}a)"/><ellipse cx="32" cy="18" rx="9" ry="3" fill="#1a7a52"/><circle cx="32" cy="14" r="2.5" fill="#1a7a52"/><path d="M22 28c2-3 6-4 9-4" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`],
  juice: u => [ 'sun', `<defs>${lin(u+'a','#ffb03a','#f06a1a')}</defs>
   <path d="M38 6l-4 14" stroke="#3fc48a" stroke-width="3" stroke-linecap="round"/><path d="M19 20h26l-3 32a3 3 0 0 1-3 3H25a3 3 0 0 1-3-3z" fill="#fff" opacity=".9" stroke="#e6ebf5"/>
   <path d="M20.5 28h23l-2 23a2 2 0 0 1-2 2H24.5a2 2 0 0 1-2-2z" fill="url(#${u}a)"/><circle cx="44" cy="20" r="7" fill="#ffd25a"/><circle cx="44" cy="20" r="5" fill="#fff1a8"/><path d="M44 15v10M39 20h10M40.5 16.5l7 7M47.5 16.5l-7 7" stroke="#ffd25a" stroke-width="1"/>`],
  salad: u => [ 'mint', `<defs>${lin(u+'a','#ffffff','#e6ebf5')}</defs>
   <path d="M30 26c-4-6-12-6-14 0M36 24c2-7 12-8 14-2M24 24c0-6 8-10 12-4" fill="#6cc04a"/><circle cx="22" cy="26" r="5" fill="#3fc48a"/><circle cx="40" cy="25" r="5" fill="#8fd14f"/><circle cx="31" cy="24" r="4" fill="#e0303a"/><circle cx="46" cy="28" r="3" fill="#ffd25a"/>
   <path d="M8 28h48c0 13-11 22-24 22S8 41 8 28z" fill="url(#${u}a)" stroke="#c9d0dd"/><path d="M14 34h36" stroke="#3fc48a" stroke-width="2" opacity=".5"/>`],
  fish: u => [ 'sky', `<defs>${lin(u+'a','#7fd3ff','#2a6fd1')}</defs>
   <path d="M8 32c8-12 24-14 36-6l10-8v28l-10-8c-12 8-28 6-36-6z" fill="url(#${u}a)"/><circle cx="18" cy="30" r="2.5" fill="#fff"/><circle cx="18" cy="30" r="1.2" fill="#1e2230"/>
   <path d="M26 24c3 4 3 12 0 16M32 23c3 5 3 13 0 18" stroke="#fff" stroke-width="1.6" fill="none" opacity=".5"/><ellipse cx="34" cy="48" rx="14" ry="3" fill="#ffd25a" opacity=".9"/>`],
  pancakes: u => [ 'sand', `<defs>${lin(u+'a','#f7c27a','#c98a3a')}</defs>
   <ellipse cx="32" cy="48" rx="24" ry="5" fill="#e6ebf5"/>
   <g fill="url(#${u}a)"><ellipse cx="32" cy="44" rx="18" ry="5"/><ellipse cx="32" cy="38" rx="18" ry="5"/><ellipse cx="32" cy="32" rx="18" ry="5"/></g><g fill="#b86a24"><rect x="14" y="43" width="36" height="1.4"/><rect x="14" y="37" width="36" height="1.4"/></g>
   <path d="M18 30c4 4 8 0 12 6 2 3 6-2 8 0 3 2 6-2 8-6-8-4-20-4-28 0z" fill="#a8501a" opacity=".85"/><rect x="28" y="22" width="9" height="6" rx="1.5" fill="#fff1a8"/>`],
  cake: u => [ 'pink', `<defs>${lin(u+'a','#ffd6e7','#f27aaa')}</defs>
   <rect x="14" y="30" width="36" height="20" rx="3" fill="url(#${u}a)"/><path d="M14 34c4 4 6-2 9 2s6-2 9 2 6-2 9 2 6-2 9 2v-6H14z" fill="#fff"/><rect x="14" y="40" width="36" height="3" fill="#c94a7a" opacity=".5"/>
   <rect x="30" y="18" width="4" height="12" rx="1" fill="#7fd3cf"/><path d="M32 10c3 3 3 6 0 7-3-1-3-4 0-7z" fill="#ffb03a"/><rect x="10" y="49" width="44" height="4" rx="2" fill="#e6ebf5"/>`],
  chocolate: u => [ 'sand', `<defs>${lin(u+'a','#8a5a3a','#4a2812')}</defs>
   <rect x="16" y="12" width="26" height="40" rx="3" fill="url(#${u}a)" transform="rotate(12 29 32)"/><g transform="rotate(12 29 32)" stroke="#3a1c08" stroke-width="1.4"><path d="M16 22h26M16 32h26M16 42h26M29 12v40"/></g>
   <path d="M30 30l18-8 6 26-18 8z" fill="#e6c15a"/><path d="M30 30l18-8 1 6-18 8z" fill="#d6a83a"/>`],
  cheese: u => [ 'sun', `<defs>${lin(u+'a','#ffe08a','#f0b02a')}</defs>
   <path d="M8 40l34-20 14 8v14H8z" fill="url(#${u}a)"/><path d="M8 40l34-20 14 8L22 46z" fill="#fff1a8"/><path d="M8 40h14v6H8z" fill="#e8a317"/><path d="M22 46l34-18v14H22z" fill="#f5c84a"/>
   <g fill="#d99a1a"><circle cx="32" cy="40" r="2.5"/><circle cx="44" cy="36" r="2"/><circle cx="50" cy="40" r="1.5"/></g>`],
  meat: u => [ 'rose', `<defs>${lin(u+'a','#e86a5a','#a8321a')}</defs>
   <path d="M24 14c10-4 22 4 22 16 0 8-6 14-14 14-4 0-6 2-8 6l-4-3c2-4 1-7-2-9-6-6-4-21 6-24z" fill="url(#${u}a)"/><path d="M28 22c6-2 12 2 12 8" stroke="#ffd6d6" stroke-width="3" fill="none" opacity=".6"/>
   <path d="M20 47l-6 6" stroke="#fff4dc" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="52" r="3" fill="#fff4dc"/><circle cx="16" cy="56" r="3" fill="#fff4dc"/>`],
  fruit: u => [ 'mint', `<defs><radialGradient id="${u}a" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff8a7a"/><stop offset="1" stop-color="#c42a2a"/></radialGradient></defs>
   <path d="M32 20c-4-8-18-6-18 8 0 12 8 24 14 22 2 0 3-1 4-1s2 1 4 1c6 2 14-10 14-22 0-14-14-16-18-8z" fill="url(#${u}a)"/>
   <path d="M32 20c0-5 2-9 5-11" stroke="#6b4a2a" stroke-width="2.5" fill="none"/><path d="M34 14c4-4 10-4 12 0-4 3-9 3-12 0z" fill="#3fc48a"/><ellipse cx="24" cy="28" rx="3" ry="5" fill="#fff" opacity=".35"/>`],
  kebab: u => [ 'peach', `<defs>${lin(u+'a','#c9764a','#7a3a1a')}</defs>
   <path d="M32 6v52" stroke="#8f9ab3" stroke-width="2.5"/><path d="M22 14c0-3 20-3 20 0l3 30c0 4-26 4-26 0z" fill="url(#${u}a)"/>
   <path d="M21 22c6 2 16 2 22 0M20 30c7 2 17 2 24 0M20 38c7 2 17 2 24 0" stroke="#4a1e08" stroke-width="1.6" fill="none" opacity=".6"/><path d="M42 18l8 4-2 20-6 2z" fill="#e8a06a"/>`],
  takeout: u => [ 'rose', `<defs>${lin(u+'a','#ffffff','#e6ebf5')}</defs>
   <path d="M18 14l6 8M46 14l-6 8" stroke="#b7c0d6" stroke-width="2"/><path d="M12 22h40l-6 30H18z" fill="url(#${u}a)" stroke="#c9d0dd"/><path d="M12 22l8-6h24l8 6" fill="#f0f3f8" stroke="#c9d0dd"/>
   <circle cx="32" cy="36" r="7" fill="#e0303a"/><path d="M29 33h6M32 33v7M29 37h6" stroke="#fff" stroke-width="1.4"/><path d="M40 8l6 14M44 8l5 13" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/>`],
  church: u => [ 'navy', `<defs>${lin(u+'a','#ffffff','#d6dce8')}</defs>
   <path d="M32 6v8M28 10h8" stroke="#e8a317" stroke-width="2.5"/><path d="M32 14l8 10v28H24V24z" fill="url(#${u}a)" stroke="#b7c0d6"/><path d="M14 32l10-6v26H14z" fill="#e6ebf5" stroke="#b7c0d6"/><path d="M50 32l-10-6v26h10z" fill="#e6ebf5" stroke="#b7c0d6"/>
   <path d="M28 52V40a4 4 0 0 1 8 0v12z" fill="#8a5a2b"/><circle cx="32" cy="30" r="3" fill="#4aa8ff"/>`],
  badge: u => [ 'sky', `<defs>${lin(u+'a','#ffe08a','#d9a441')}</defs>
   <path d="M32 8l6 6 8-1 1 8 6 5-4 7 4 7-6 5-1 8-8-1-6 6-6-6-8 1-1-8-6-5 4-7-4-7 6-5 1-8 8 1z" fill="url(#${u}a)" stroke="#b8862a"/><circle cx="32" cy="34" r="10" fill="#1f4fa8"/>
   <path d="M32 27l2 4.5 5 .5-3.7 3.3 1 4.9-4.3-2.5-4.3 2.5 1-4.9L25 32l5-.5z" fill="#ffe08a"/>`],
  helmet: u => [ 'rose', `<defs>${lin(u+'a','#ff6a5a','#c42a2a')}</defs>
   <path d="M12 40c0-14 9-24 20-24s20 10 20 24z" fill="url(#${u}a)"/><path d="M6 40h52c0 4-3 6-8 6H14c-5 0-8-2-8-6z" fill="#a81a1a"/><path d="M32 16v24" stroke="#ffd25a" stroke-width="3"/>
   <path d="M24 24h16v10H24z" fill="#ffd25a"/><path d="M28 27h8M28 30h8" stroke="#a87a00" stroke-width="1.2"/><path d="M18 26c2-4 5-6 8-7" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`],
  stadium: u => [ 'mint', `<defs>${lin(u+'a','#d6dce8','#8f9ab3')}</defs>
   <ellipse cx="32" cy="36" rx="26" ry="16" fill="url(#${u}a)"/><ellipse cx="32" cy="34" rx="20" ry="11" fill="#3fc48a"/><ellipse cx="32" cy="34" rx="20" ry="11" fill="none" stroke="#fff" stroke-width="1.4"/>
   <path d="M32 23v22M12 34h40" stroke="#fff" stroke-width="1.2" opacity=".8"/><circle cx="32" cy="34" r="4" fill="none" stroke="#fff" stroke-width="1.2"/><path d="M10 22v-8M54 22v-8" stroke="#6b7590" stroke-width="2"/><rect x="7" y="10" width="6" height="4" fill="#ffd25a"/><rect x="51" y="10" width="6" height="4" fill="#ffd25a"/>`],
  soccer: u => [ 'mint', `<defs><radialGradient id="${u}a" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d0dd"/></radialGradient></defs>
   <circle cx="32" cy="32" r="18" fill="url(#${u}a)"/><path d="M32 24l7 5-3 8h-8l-3-8z" fill="#2a2f40"/><path d="M32 24v-9M39 29l9-3M36 37l5 8M28 37l-5 8M25 29l-9-3" stroke="#2a2f40" stroke-width="1.6"/>
   <path d="M18 22l5 2-1 6-7 1M46 22l-5 2 1 6 7 1M24 47l4-3h8l4 3" fill="#2a2f40" opacity=".85"/>`],
  tennis: u => [ 'sun', `<defs><radialGradient id="${u}a" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f2ff8a"/><stop offset="1" stop-color="#a8c81a"/></radialGradient></defs>
   <circle cx="32" cy="32" r="18" fill="url(#${u}a)"/><path d="M16 24c8 2 12 10 8 22M48 40c-8-2-12-10-8-22" stroke="#fff" stroke-width="2.6" fill="none"/><ellipse cx="26" cy="22" rx="4" ry="2.4" fill="#fff" opacity=".45" transform="rotate(-30 26 22)"/>`],
  baseball: u => [ 'sky', `<defs><radialGradient id="${u}a" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6dce8"/></radialGradient></defs>
   <path d="M44 50L56 14" stroke="#c98a4a" stroke-width="5" stroke-linecap="round"/><circle cx="28" cy="34" r="16" fill="url(#${u}a)"/>
   <path d="M16 24c6 4 7 16 0 21M40 24c-6 4-7 16 0 21" stroke="#e0303a" stroke-width="1.6" fill="none" stroke-dasharray="2 2"/>`],
  slide: u => [ 'sky', `<defs>${lin(u+'a','#ffd25a','#f0a01a')}</defs>
   <path d="M14 14v38M24 14v38M14 22h10M14 30h10M14 38h10" stroke="#4aa8ff" stroke-width="3" stroke-linecap="round"/><path d="M24 16c12 0 14 10 20 22 3 6 6 10 12 12v4c-10 0-14-6-18-14-5-10-6-18-14-18z" fill="url(#${u}a)"/>`],
  guitar: u => [ 'peach', `<defs>${lin(u+'a','#ff9a5a','#c9501a')}</defs>
   <path d="M40 24l12-12 4 4-12 12" stroke="#5c3a1e" stroke-width="4"/><path d="M50 10l6 0 0 6" stroke="#2a2f40" stroke-width="2"/>
   <path d="M38 26c-6-4-12 0-12 4-6 0-14 4-14 12 0 9 8 14 16 12 6-1 8-6 8-10 4-1 8-6 4-12z" fill="url(#${u}a)"/><circle cx="28" cy="40" r="4" fill="#3a1c08"/><path d="M22 46l22-22" stroke="#fff4dc" stroke-width="1" opacity=".8"/>`],
  tattoo: u => [ 'navy', `<defs>${lin(u+'a','#4a5470','#1e2230')}</defs>
   <path d="M20 44l20-20 6 6-20 20z" fill="url(#${u}a)"/><path d="M18 46l-6 6" stroke="#8f9ab3" stroke-width="2.5" stroke-linecap="round"/><rect x="38" y="14" width="10" height="16" rx="3" fill="#6b7590" transform="rotate(45 43 22)"/>
   <path d="M44 40c4-4 10 0 6 6l-6 6-6-6c-4-6 2-10 6-6z" fill="#f25a95"/>`],
  watch: u => [ 'navy', `<defs>${lin(u+'a','#ffe08a','#c9963a')}</defs>
   <rect x="24" y="6" width="16" height="12" rx="2" fill="#4a5470"/><rect x="24" y="46" width="16" height="12" rx="2" fill="#4a5470"/><circle cx="32" cy="32" r="15" fill="url(#${u}a)"/><circle cx="32" cy="32" r="12" fill="#fff"/>
   <path d="M32 24v8l6 4" stroke="#1e2230" stroke-width="2.2" stroke-linecap="round" fill="none"/><rect x="47" y="30" width="3" height="4" rx="1" fill="#c9963a"/>`],
  newspaper: u => [ 'navy', `<defs>${lin(u+'a','#ffffff','#e6ebf5')}</defs>
   <path d="M12 14h34v34a4 4 0 0 0 4 4H16a4 4 0 0 1-4-4z" fill="url(#${u}a)" stroke="#b7c0d6"/><path d="M46 22h6v26a4 4 0 0 1-4 4" fill="#e6ebf5" stroke="#b7c0d6"/>
   <rect x="16" y="18" width="26" height="5" fill="#2a2f40"/><rect x="16" y="27" width="12" height="10" fill="#9ad6ff"/><path d="M31 28h11M31 32h11M31 36h11M16 41h26M16 45h26" stroke="#9aa5bd" stroke-width="1.6"/>`],
  key: u => [ 'sun', `<defs>${lin(u+'a','#ffe08a','#d9a441')}</defs>
   <circle cx="22" cy="26" r="11" fill="url(#${u}a)"/><circle cx="19" cy="23" r="3.5" fill="#fff1c4"/><path d="M29 33l20 20M42 46l5-5M37 41l4-4" stroke="url(#${u}a)" stroke-width="5" stroke-linecap="round"/>
   <rect x="36" y="10" width="16" height="10" rx="3" fill="#2a2f40"/><circle cx="41" cy="15" r="1.6" fill="#e0303a"/>`],
  backpack: u => [ 'peach', `<defs>${lin(u+'a','#ff9a5a','#d9601a')}</defs>
   <path d="M24 14a8 8 0 0 1 16 0" fill="none" stroke="#8a3a10" stroke-width="3"/><rect x="16" y="14" width="32" height="40" rx="9" fill="url(#${u}a)"/>
   <rect x="20" y="34" width="24" height="14" rx="4" fill="#e8742a"/><path d="M20 38h24" stroke="#8a3a10" stroke-width="1.6"/><rect x="29" y="22" width="6" height="3" rx="1.5" fill="#fff" opacity=".6"/>`],
  fountain: u => [ 'sky', `<defs>${lin(u+'a','#7fd3ff','#2a8fd9')}</defs>
   <path d="M32 26c-2-8-8-12-14-10M32 26c2-8 8-12 14-10M32 26V10" stroke="url(#${u}a)" stroke-width="3" fill="none" stroke-linecap="round"/>
   <rect x="28" y="26" width="8" height="14" fill="#d6dce8"/><ellipse cx="32" cy="42" rx="22" ry="6" fill="url(#${u}a)"/><path d="M10 42v6c0 3 10 6 22 6s22-3 22-6v-6" fill="#cfd6e4"/><ellipse cx="32" cy="42" rx="22" ry="6" fill="none" stroke="#e6ebf5" stroke-width="2"/>`],
  ring: u => [ 'lilac', `<defs>${lin(u+'a','#ffe08a','#c9963a')}${lin(u+'b','#e6f6ff','#7fc4f2')}</defs>
   <circle cx="32" cy="38" r="15" fill="none" stroke="url(#${u}a)" stroke-width="5"/><path d="M24 18l4-6h8l4 6-8 8z" fill="url(#${u}b)"/><path d="M24 18h16M28 12l4 14 4-14" stroke="#fff" stroke-width="1" opacity=".7" fill="none"/>`],
  money: u => [ 'mint', `<defs>${lin(u+'a','#6fe0a8','#1fa86b')}</defs>
   <rect x="8" y="20" width="44" height="24" rx="3" fill="#2bb673" transform="rotate(-8 30 32)"/><rect x="12" y="22" width="44" height="24" rx="3" fill="url(#${u}a)"/><circle cx="34" cy="34" r="7" fill="#d4f5e6"/>
   <path d="M34 29v10M36.5 31c-1-1.5-5-1.5-5 .5s5 1 5 3-4 2-5 .5" stroke="#1a7a52" stroke-width="1.6" fill="none"/><circle cx="18" cy="34" r="2" fill="#d4f5e6"/><circle cx="50" cy="34" r="2" fill="#d4f5e6"/>`],
  parking: u => [ 'sky', `<defs>${lin(u+'a','#4aa8ff','#1f5fa8')}</defs>
   <rect x="14" y="12" width="36" height="40" rx="7" fill="url(#${u}a)"/><path d="M26 44V20h8a7 7 0 0 1 0 14h-8" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/>`],
  pin: u => [ 'navy', `<defs>${lin(u+'a','#7c8aa8','#3b4560')}</defs><path d="M32 52S18 38 18 27a14 14 0 0 1 28 0c0 11-14 25-14 25z" fill="url(#${u}a)"/><circle cx="32" cy="27" r="5" fill="#fff"/>`]
 };
 const svg = (name, size = 64) => {
  const f = D[name] || D.pin, u = 'i' + (n++) + name.slice(0, 3), [bg, body] = f(u), [c1, c2] = BG[bg];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><defs><radialGradient id="${u}bg" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><circle cx="32" cy="32" r="31" fill="url(#${u}bg)"/><g filter="none">${body}</g><circle cx="32" cy="32" r="30" fill="none" stroke="#fff" stroke-width="2" opacity=".9"/></svg>`;
 };
 return {svg, url: (name, size) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(name, size)), names: Object.keys(D)};
})();
