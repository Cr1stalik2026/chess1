window.CHESS_PIECE_BUILDER = function(style) {
  const mk = (f, s, inn, sw = '1.6') => `<svg viewBox="0 0 45 45"><g fill="${f}" stroke="${s}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${inn}</g></svg>`;
  const base = `<rect x="11" y="36" width="23" height="3.5" rx="1.5"/>`;

  if (style === 'voxel') {
    const px = (inn) => `<svg viewBox="0 0 16 16" shape-rendering="crispEdges">${inn}</svg>`;
    const wV = {
      // Steve (Pawn)
      P: px(`<rect x="4" y="2" width="8" height="7" fill="#d8a27a"/><rect x="4" y="2" width="8" height="2" fill="#4b321e"/><rect x="5" y="5" width="2" height="1" fill="#fff"/><rect x="6" y="5" width="1" height="1" fill="#3a2f7a"/><rect x="9" y="5" width="2" height="1" fill="#fff"/><rect x="9" y="5" width="1" height="1" fill="#3a2f7a"/><rect x="7" y="7" width="2" height="1" fill="#a66e4e"/><rect x="3" y="9" width="10" height="5" fill="#00a8a8"/><rect x="5" y="14" width="6" height="2" fill="#3b3ba8"/>`),
      // Crafting Table / Stone Tower (Rook)
      R: px(`<rect x="2" y="2" width="3" height="3" fill="#8d9299"/><rect x="6" y="2" width="4" height="3" fill="#8d9299"/><rect x="11" y="2" width="3" height="3" fill="#8d9299"/><rect x="3" y="5" width="10" height="9" fill="#a07449"/><rect x="3" y="5" width="10" height="2" fill="#6b4a2b"/><rect x="5" y="8" width="2" height="2" fill="#422c18"/><rect x="9" y="8" width="2" height="2" fill="#422c18"/><rect x="7" y="11" width="2" height="3" fill="#422c18"/><rect x="2" y="14" width="12" height="2" fill="#6e737a"/>`),
      // Cubic Wolf (Knight)
      N: px(`<rect x="5" y="2" width="2" height="2" fill="#b8bec7"/><rect x="10" y="2" width="2" height="2" fill="#b8bec7"/><rect x="4" y="4" width="8" height="6" fill="#d8dde6"/><rect x="5" y="6" width="1" height="1" fill="#1a1a1a"/><rect x="10" y="6" width="1" height="1" fill="#1a1a1a"/><rect x="6" y="7" width="4" height="3" fill="#9aa1ab"/><rect x="7" y="7" width="2" height="1" fill="#1a1a1a"/><rect x="4" y="10" width="8" height="1" fill="#d93829"/><rect x="4" y="11" width="8" height="3" fill="#d8dde6"/><rect x="3" y="14" width="10" height="2" fill="#8d9299"/>`),
      // Torch / Emerald Staff (Bishop)
      B: px(`<rect x="6" y="1" width="4" height="3" fill="#ffdf4d"/><rect x="7" y="2" width="2" height="2" fill="#ff8800"/><rect x="6" y="4" width="4" height="9" fill="#7a5230"/><rect x="7" y="6" width="2" height="2" fill="#17dd62"/><rect x="4" y="13" width="8" height="3" fill="#5e3e22"/>`),
      // Diamond Crown & Block (Queen)
      Q: px(`<rect x="2" y="2" width="2" height="3" fill="#4aedf5"/><rect x="7" y="1" width="2" height="4" fill="#4aedf5"/><rect x="12" y="2" width="2" height="3" fill="#4aedf5"/><rect x="3" y="5" width="10" height="9" fill="#2ccbd4"/><rect x="5" y="7" width="3" height="2" fill="#a8fbff"/><rect x="9" y="10" width="2" height="2" fill="#158f96"/><rect x="2" y="14" width="12" height="2" fill="#1b7880"/>`),
      // Golden Crown & Diamond Sword (King)
      K: px(`<rect x="7" y="0" width="2" height="3" fill="#ffdf4d"/><rect x="6" y="1" width="4" height="1" fill="#ffdf4d"/><rect x="3" y="3" width="10" height="2" fill="#f5b82e"/><rect x="5" y="4" width="1" height="1" fill="#e62e2e"/><rect x="10" y="4" width="1" height="1" fill="#29b6f6"/><rect x="4" y="5" width="8" height="8" fill="#ffe169"/><rect x="7" y="6" width="2" height="6" fill="#3de0e8"/><rect x="5" y="10" width="6" height="1" fill="#7a5230"/><rect x="2" y="13" width="12" height="3" fill="#c78e18"/>`)
    };
    const bV = {
      // Creeper (Pawn)
      P: px(`<rect x="3" y="2" width="10" height="11" fill="#41b839"/><rect x="4" y="3" width="2" height="2" fill="#257520"/><rect x="10" y="3" width="2" height="2" fill="#257520"/><rect x="5" y="5" width="2" height="2" fill="#111"/><rect x="9" y="5" width="2" height="2" fill="#111"/><rect x="7" y="7" width="2" height="2" fill="#111"/><rect x="6" y="8" width="4" height="3" fill="#111"/><rect x="6" y="10" width="1" height="2" fill="#111"/><rect x="9" y="10" width="1" height="2" fill="#111"/><rect x="2" y="13" width="12" height="3" fill="#2b8225"/>`),
      // Obsidian Nether Portal (Rook)
      R: px(`<rect x="2" y="2" width="12" height="12" fill="#1d132b"/><rect x="3" y="3" width="2" height="2" fill="#3b2659"/><rect x="11" y="10" width="2" height="2" fill="#3b2659"/><rect x="5" y="4" width="6" height="9" fill="#8932d6"/><rect x="6" y="5" width="4" height="7" fill="#b86bff"/><rect x="1" y="14" width="14" height="2" fill="#120b1c"/>`),
      // Enderman (Knight)
      N: px(`<rect x="4" y="2" width="8" height="11" fill="#16161a"/><rect x="4" y="7" width="3" height="1" fill="#e07aff"/><rect x="5" y="7" width="1" height="1" fill="#a11ce8"/><rect x="9" y="7" width="3" height="1" fill="#e07aff"/><rect x="10" y="7" width="1" height="1" fill="#a11ce8"/><rect x="3" y="13" width="10" height="3" fill="#27272e"/>`),
      // Blaze (Bishop)
      B: px(`<rect x="4" y="2" width="8" height="7" fill="#f5a623"/><rect x="5" y="5" width="2" height="1" fill="#3b1d00"/><rect x="9" y="5" width="2" height="1" fill="#3b1d00"/><rect x="3" y="6" width="1" height="6" fill="#ffdf4d"/><rect x="12" y="6" width="1" height="6" fill="#ffdf4d"/><rect x="6" y="10" width="1" height="4" fill="#ffdf4d"/><rect x="9" y="10" width="1" height="4" fill="#ffdf4d"/><rect x="4" y="14" width="8" height="2" fill="#9c4800"/>`),
      // Ender Dragon (Queen)
      Q: px(`<rect x="4" y="1" width="2" height="3" fill="#4a4a52"/><rect x="10" y="1" width="2" height="3" fill="#4a4a52"/><rect x="1" y="6" width="3" height="5" fill="#2c2c34"/><rect x="12" y="6" width="3" height="5" fill="#2c2c34"/><rect x="4" y="4" width="8" height="9" fill="#1c1c22"/><rect x="5" y="7" width="2" height="1" fill="#d946ef"/><rect x="9" y="7" width="2" height="1" fill="#d946ef"/><rect x="5" y="10" width="6" height="3" fill="#2e2e38"/><rect x="3" y="13" width="10" height="3" fill="#111116"/>`),
      // Wither Boss (King)
      K: px(`<rect x="1" y="4" width="4" height="4" fill="#2b2b30"/><rect x="11" y="4" width="4" height="4" fill="#2b2b30"/><rect x="5" y="2" width="6" height="6" fill="#36363d"/><rect x="6" y="4" width="1" height="1" fill="#93c5fd"/><rect x="9" y="4" width="1" height="1" fill="#93c5fd"/><rect x="2" y="5" width="2" height="1" fill="#93c5fd"/><rect x="12" y="5" width="2" height="1" fill="#93c5fd"/><rect x="4" y="8" width="8" height="2" fill="#242429"/><rect x="5" y="10" width="6" height="2" fill="#242429"/><rect x="6" y="12" width="4" height="2" fill="#242429"/><rect x="3" y="14" width="10" height="2" fill="#16161a"/>`)
    };
    return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, wV[t]], ['b'+t, bV[t]]]));
  }

  if (style === 'blind') {
    const dot = (f, s) => mk(f, s, `<circle cx="22.5" cy="22.5" r="8"/>`, '2');
    return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, dot('#ffffff','#111')], ['b'+t, dot('#181a1f','#fff')]]));
  }

  if (style === 'tokens') {
    const tok = (f, s, tc, ch) => mk(f, s, `<circle cx="22.5" cy="22.5" r="16.5"/><circle cx="22.5" cy="22.5" r="13" fill="none" stroke="${tc}" stroke-width="1"/><text x="22.5" y="28.5" text-anchor="middle" fill="${tc}" stroke="none" font-family="sans-serif" font-weight="900" font-size="17">${ch}</text>`, '2');
    return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, tok('#f8fafc','#0f172a','#0f172a',t)], ['b'+t, tok('#1e293b','#f8fafc','#f8fafc',t)]]));
  }

  if (style === 'cyber') {
    const cy = (f, ne) => ({
      P: mk(f, ne, `<polygon points="22.5,10 30,20 26,34 19,34 15,20"/><circle cx="22.5" cy="19" r="2.2" fill="${ne}"/>${base}`, '1.8'),
      R: mk(f, ne, `<path d="M12 10h5v4h3v-4h5v4h3v-4h5v8l-3 3v15H15V21l-3-3v-8z"/><path d="M19 16v16M26 16v16"/>${base}`, '1.8'),
      N: mk(f, ne, `<path d="M15 36h17l-1-13 4-6-6-7-7 2-5 5 3 4 4-2-5 17z"/><circle cx="25" cy="14" r="1.5" fill="${ne}"/>${base}`, '1.8'),
      B: mk(f, ne, `<polygon points="22.5,6 28,15 26,35 19,35 17,15"/><line x1="18" y1="21" x2="27" y2="21"/><circle cx="22.5" cy="14" r="2" fill="${ne}"/>${base}`, '1.8'),
      Q: mk(f, ne, `<polygon points="9,12 15,23 18,10 22.5,22 27,10 30,23 36,12 32,35 13,35"/><circle cx="22.5" cy="7" r="2" fill="${ne}"/>${base}`, '1.8'),
      K: mk(f, ne, `<path d="M22.5 5v7M19 8.5h7"/><polygon points="13,15 22.5,11 32,15 29,35 16,35"/><polygon points="22.5,18 26,23 22.5,28 19,23" fill="${ne}"/>${base}`, '1.8')
    });
    const wC = cy('rgba(0,240,255,0.16)', '#00f0ff'), bC = cy('rgba(255,42,133,0.18)', '#ff2a85');
    return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, wC[t]], ['b'+t, bC[t]]]));
  }

  if (style === 'space') {
    const wS = {
      P: mk('#e2e8f0','#0f172a', `<polygon points="22.5,9 31,28 22.5,24 14,28"/><circle cx="22.5" cy="19" r="2.5" fill="#38bdf8"/>${base}`),
      R: mk('#e2e8f0','#0f172a', `<rect x="15" y="10" width="15" height="25" rx="2"/><rect x="10" y="15" width="25" height="6" rx="1" fill="#38bdf8"/><circle cx="22.5" cy="27" r="2.5" fill="#38bdf8"/>${base}`),
      N: mk('#e2e8f0','#0f172a', `<path d="M13 35l4-21 11-5 4 7-6 7 5 12H13z"/><polygon points="20,14 26,12 24,18" fill="#38bdf8"/>${base}`),
      B: mk('#e2e8f0','#0f172a', `<ellipse cx="22.5" cy="19" rx="5" ry="12"/><path d="M10 21h25M14 14l17 10M31 14L14 24" stroke="#0284c7"/>${base}`),
      Q: mk('#e2e8f0','#0f172a', `<polygon points="22.5,6 28,15 37,19 29,25 31,35 22.5,30 14,35 16,25 8,19 17,15"/><circle cx="22.5" cy="20" r="3.5" fill="#38bdf8"/>${base}`),
      K: mk('#e2e8f0','#0f172a', `<path d="M22.5 5v6M19.5 8h6"/><path d="M12 18l10.5-7 10.5 7-2 17H14l-2-17z"/><circle cx="22.5" cy="22" r="4" fill="#38bdf8"/>${base}`)
    };
    const bS = {
      P: mk('#1e1b2e','#090710', `<path d="M15 26c0-8 15-8 15 0l-3 9H18l-3-9z"/><circle cx="19" cy="21" r="1.5" fill="#a3e635"/><circle cx="26" cy="21" r="1.5" fill="#a3e635"/>${base}`),
      R: mk('#1e1b2e','#090710', `<path d="M13 11l4 4h11l4-4 2 10-4 4v10H15V25l-4-4 2-10z"/><circle cx="22.5" cy="22" r="3" fill="#a3e635"/>${base}`),
      N: mk('#1e1b2e','#090710', `<path d="M14 35c1-11 4-21 15-24l3 5-6 5c4 3 5 9 3 14H14z"/><circle cx="24" cy="15" r="1.8" fill="#a3e635"/>${base}`),
      B: mk('#1e1b2e','#090710', `<path d="M22.5 7c6 7 8 17 5 28h-10c-3-11-1-21 5-28z"/><ellipse cx="22.5" cy="20" rx="2.5" ry="5" fill="#a3e635"/>${base}`),
      Q: mk('#1e1b2e','#090710', `<path d="M9 11l6 11 3-13 4.5 11 4.5-11 3 13 6-11-3 24H12L9 11z"/><circle cx="22.5" cy="25" r="3.5" fill="#a3e635"/>${base}`),
      K: mk('#1e1b2e','#090710', `<path d="M15 7l7.5 6L30 7l3 11-4 17H16l-4-17 3-11z"/><polygon points="22.5,16 26,22 22.5,28 19,22" fill="#a3e635"/>${base}`)
    };
    return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, wS[t]], ['b'+t, bS[t]]]));
  }

  if (style === 'antique') {
    const ant = (f, s, ac) => ({
      P: mk(f, s, `<path d="M16 16a6.5 6.5 0 0 1 13 0v6H16v-6z"/><path d="M22.5 9v7" stroke="${ac}" stroke-width="2.2"/><circle cx="22.5" cy="28" r="6" fill="${ac}"/>${base}`),
      R: mk(f, s, `<path d="M13 10h19v4H13v-4zM15 14h15v21H15V14z"/><path d="M19 14v21M22.5 14v21M26 14v21" stroke="${ac}" stroke-width="1.2"/>${base}`),
      N: mk(f, s, `<path d="M13 35h19l-2-11c3-4 2-11-4-14l-4-2-3 4c-4 2-6 6-5 11l5 1 2-3-8 14z"/><path d="M18 11c4-2 8 0 10 4" stroke="${ac}" stroke-width="2"/>${base}`),
      B: mk(f, s, `<path d="M22.5 8c-5 5-7 13-5 27h10c2-14 0-22-5-27z"/><circle cx="22.5" cy="17" r="2.5" fill="${ac}"/>${base}`),
      Q: mk(f, s, `<path d="M11 14l4 8 7.5-11 7.5 11 4-8-2 21H13l-2-21z"/><circle cx="22.5" cy="8" r="2.2" fill="${ac}"/>${base}`),
      K: mk(f, s, `<path d="M13 13c3-4 16-4 19 0l-2 22H15l-2-22z"/><path d="M15 11l-3-3M30 11l3-3M22.5 6v4" stroke="${ac}" stroke-width="2"/>${base}`)
    });
    const wA = ant('#fdf8ee','#4a3520','#d97706'), bA = ant('#3b1c1c','#140808','#f59e0b');
    return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, wA[t]], ['b'+t, bA[t]]]));
  }

  if (style === 'pirates') {
    const pir = (f, s, ac) => ({
      P: mk(f, s, `<circle cx="22.5" cy="15" r="5.5"/><path d="M17 13h11" stroke="${ac}" stroke-width="2.2"/><path d="M14 35l3-13h11l3 13H14z"/>${base}`),
      R: mk(f, s, `<rect x="13" y="13" width="19" height="22" rx="2"/><circle cx="22.5" cy="22" r="4.5" fill="${ac}"/><path d="M11 10h23v4H11z"/>${base}`),
      N: mk(f, s, `<path d="M12 27h21l-3 8H15l-3-8z"/><path d="M22.5 9v18M22.5 10l9 7-9 5" fill="${ac}"/>${base}`),
      B: mk(f, s, `<circle cx="22.5" cy="21" r="8" fill="none" stroke-width="2.5"/><circle cx="22.5" cy="21" r="3" fill="${ac}"/><path d="M22.5 10v22M11.5 21h22"/>${base}`),
      Q: mk(f, s, `<path d="M10 15l5 9 7.5-12 7.5 12 5-9-3 20H13l-3-20z"/><circle cx="22.5" cy="9" r="2.2" fill="${ac}"/>${base}`),
      K: mk(f, s, `<path d="M9 17c5-6 22-6 27 0l-4 4H13l-4-4z" fill="${ac}"/><path d="M15 21h15l-1 14H16l-1-14z"/><circle cx="22.5" cy="15" r="2" fill="${f}"/>${base}`)
    });
    const wP = pir('#f8fafc','#1e293b','#0284c7'), bP = pir('#1e293b','#090d16','#ef4444');
    return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, wP[t]], ['b'+t, bP[t]]]));
  }

  if (style === 'fantasy') {
    const fset = (fill, stroke, gem, det) => ({
      P: mk(fill, stroke, `<path d="M16 14a6.5 6.5 0 0 1 13 0v5l-6.5 4-6.5-4v-5z"/><path d="M19 15h7M22.5 12v7" stroke="${det}"/><path d="M13 38l3-14h13l3 14H13z"/>${base}`),
      R: mk(fill, stroke, `<path d="M11 9h4v4h3V9h3v4h3V9h3v4h3V9h4v8l-3 3v15l3 3H11l3-3V20l-3-3V9z"/><path d="M19 35v-7a3.5 3.5 0 0 1 7 0v7" fill="${gem}"/>${base}`),
      N: mk(fill, stroke, `<path d="M14 36h18l-1-12c3-3 3-9-1-13l2-4-5 2c-3-1-6 0-8 2l-4-2 1 5c-3 3-3 7 0 10l3-2-5 14z"/><polygon points="23,13 26,16 23,19 20,16" fill="${gem}"/>${base}`),
      B: mk(fill, stroke, `<path d="M22.5 6l4 7-4 5-4-5 4-7z" fill="${gem}"/><path d="M15 35c1-9 3-14 7.5-17 4.5 3 6.5 8 7.5 17H15z"/><path d="M22.5 18v17" stroke="${det}"/>${base}`),
      Q: mk(fill, stroke, `<path d="M8 13l5 12 4.5-15 5 14 5-14 4.5 15 5-12-3 22H11L8 13z"/><circle cx="22.5" cy="8" r="2.5" fill="${gem}"/><circle cx="13" cy="10" r="1.8" fill="${gem}"/><circle cx="32" cy="10" r="1.8" fill="${gem}"/>${base}`),
      K: mk(fill, stroke, `<path d="M22.5 4v9M18.5 8h8" stroke="${gem}" stroke-width="2.4"/><path d="M12 16l4 5 6.5-7 6.5 7 4-5-2 19H14l-2-19z"/><polygon points="22.5,21 25.5,25 22.5,29 19.5,25" fill="${gem}"/>${base}`)
    });
    const wF = fset('#fff4d4','#5c3d14','#29b6f6','#8c5a19'), bF = fset('#26222e','#0d0b12','#ff3b5c','#c792ea');
    return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, wF[t]], ['b'+t, bF[t]]]));
  }

  if (style === 'minimal') {
    const mset = (f, s, d) => ({
      P: mk(f, s, `<circle cx="22.5" cy="14" r="5"/><path d="M13 38h19l-3-14H16l-3 14z"/>${base}`, '1.8'),
      R: mk(f, s, `<path d="M12 10h4v3h4.5v-3h4v3H29v-3h4v6l-2 2v15l2 3H12l2-3V18l-2-2v-6z"/>${base}`, '1.8'),
      N: mk(f, s, `<path d="M14 36h18l-1-13c2-4 1-11-5-13l-3-3-2 3c-5 1-8 5-8 10l4 2 3-2-6 16z"/><circle cx="19" cy="14" r="1.1" fill="${d}" stroke="none"/>${base}`, '1.8'),
      B: mk(f, s, `<circle cx="22.5" cy="8.5" r="2.3"/><path d="M22.5 11c-6 4-7 12-4 18h8c3-6 2-14-4-18z"/><path d="M20 18l5 5" stroke="${d}"/><path d="M15 29h15l2 7H13l2-7z"/>${base}`, '1.8'),
      Q: mk(f, s, `<circle cx="9" cy="13" r="2"/><circle cx="15.5" cy="10" r="2"/><circle cx="22.5" cy="9" r="2"/><circle cx="29.5" cy="10" r="2"/><circle cx="36" cy="13" r="2"/><path d="M10 16l4 18h17l4-18-6 9-6.5-11-6.5 11-6-9z"/>${base}`, '1.8'),
      K: mk(f, s, `<path d="M22.5 5v7M19 8.5h7"/><path d="M14 16h17l-2 18H16l-2-18z"/><path d="M12 20c3-4 18-4 21 0"/>${base}`, '1.8')
    });
    const wM = mset('#ffffff','#22262e','#22262e'), bM = mset('#22262e','#111317','#ffffff');
    return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, wM[t]], ['b'+t, bM[t]]]));
  }

  const isIv = style === 'ivory';
  const wF = isIv ? '#fdf6e3' : '#ffffff', wS = isIv ? '#3b2f2f' : '#000000';
  const bF = isIv ? '#2f3542' : '#000000', bS = isIv ? '#111317' : '#000000', bD = isIv ? '#dfe4ea' : '#ffffff';
  const cset = (f, s, d, isB) => ({
    P: mk(f, s, `<path d="M22.5 9c-2.2 0-4 1.8-4 4 0 .9.3 1.7.8 2.4-2 1.1-3.3 3.2-3.3 5.6 0 2 .9 3.8 2.4 5-3 1.1-7.4 5.6-7.4 13.5h23c0-7.9-4.4-12.4-7.4-13.5 1.5-1.2 2.4-3 2.4-5 0-2.4-1.3-4.5-3.3-5.6.5-.7.8-1.5.8-2.4 0-2.2-1.8-4-4-4z"/>`),
    R: mk(f, s, `<path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5M34 14l-3 3H14l-3-3M31 17v12.5H14V17M31 29.5l1.5 2.5h-20l1.5-2.5"/>${isB ? `<path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" stroke="${d}" stroke-width="1"/>` : `<path d="M11 14h23" fill="none"/>`}`),
    N: mk(f, s, `<path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.4 2.9-5.5 7.4-8 9-3 2-2.8 4.3-5 4-1-.9 1.4-3 0-3-1 0 .2 1.2-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.9-1.9 2-3.5c-.7-1-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.8-2 2.5-3c1 0 1 3 1 3"/><circle cx="9.5" cy="25.5" r=".7" fill="${d}" stroke="${d}"/><circle cx="15" cy="15.5" r=".9" fill="${d}" stroke="${d}"/>`),
    B: mk(f, s, `<path d="M9 36c3.4-1 10.1.4 13.5-2 3.4 2.4 10.1 1 13.5 2 0 0 1.7.5 3 2-.7 1-1.7 1-3 .5-3.4-1-10.1.5-13.5-1-3.4 1.5-10.1 0-13.5 1-1.4.5-2.3.5-3-.5 1.4-1.9 3-2 3-2zM15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" ${isB ? `stroke="${d}"` : ''}/>`),
    Q: mk(f, s, `<circle cx="6" cy="12" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="22.5" cy="8" r="2"/><circle cx="31" cy="9" r="2"/><circle cx="39" cy="12" r="2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12zM9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" ${isB ? `stroke="${d}"` : ''}/>`),
    K: mk(f, s, `<path d="M22.5 11.6V6M20 8h5" fill="none"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" fill="none" ${isB ? `stroke="${d}"` : ''}/>`)
  });
  const wC = cset(wF, wS, wS, false), bC = cset(bF, bS, bD, true);
  return Object.fromEntries(['P','R','N','B','Q','K'].flatMap(t => [['w'+t, wC[t]], ['b'+t, bC[t]]]));
};
