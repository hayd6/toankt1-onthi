const logo = `<svg width="39" height="40" viewBox="0 0 40 40" aria-hidden="true">
  <path d="M2 10l15 5v21L2 30Z" fill="#7894ff"/>
  <path d="M38 10l-16 5v21l16-6Z" fill="#224edb"/>
  <path d="M5 5l13 5v21L5 26Zm30 0L21 10v21l14-5Z" stroke="white" stroke-width="1.8" stroke-linejoin="round" fill="#3e66ee"/>
  <path d="M9 21v-6m4 8v-5m13 4v-5m4 4V11" stroke="white" stroke-width="2.4" stroke-linecap="round"/>
</svg>`;
function coinStack(x, y, count, scale = 1) {
  let coins = '';
  for (let i = 0; i < count; i++) {
    coins += `<g transform="translate(0 ${-7 * i})">
      <path d="M-27 0v7a27 8 0 0 0 54 0V0" fill="url(#gold)" stroke="#bb761b" stroke-width="1.1"/>
      <path d="M-23 5v5m4-3v5m5-4v5m6-4v5m6-4v5m6-5v5m6-6v5m6-7v5m5-7v5m3-6v4" stroke="#bd7412" opacity=".72" stroke-width=".9"/>
      <ellipse rx="27" ry="8" fill="#ffe48d" stroke="#c87e14" stroke-width="1.1"/>
      <ellipse rx="21" ry="5.2" fill="#ffcf53" stroke="#fff5be" stroke-width="1.3"/>
    </g>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${scale})">${coins}</g>`;
}
function drawing(chapter) {
  const pillars = [0, 1, 2, 3]
    .map(
      (i) => `<g transform="translate(${131 + i * 35} 87)">
      <path d="M-6 0h12l2 56H-8Z" fill="url(#marble)" stroke="#4368cf"/>
      <path d="M-3 4l-1 49M0 4v49m3-49 1 49" stroke="#8cabff" stroke-width="1.2"/>
      <path d="M-10-4h20v6H-10zm1 60H9v4H-9zm-2 4h22v4h-22Z" fill="#f6f9ff" stroke="#456ad3"/>
      <path d="M-7 3H7" stroke="#4064d0" stroke-width="2.7"/>
    </g>`
    )
    .join('');
  const bankArt = `<g stroke="#345ac1" stroke-width="1.35" stroke-linejoin="round">
    <path d="M118 75h130v80H118z" fill="#7194ee"/>
    <path d="M124 92h121v55H124z" fill="#476adb"/>
    <path d="M247 71l38 9v76l-38-5z" fill="#a9bfff"/>
    <path d="M255 89l21 4v53l-21-2Z" fill="#7695ec"/>
    <path d="M262 91v54m8-53v53" stroke="#afc6ff" stroke-width="4"/>
    <path d="M109 150h147v6H109zm-6 6h157v7H103zm-7 7h168v7H96Z" fill="#ecf3ff"/>
    <path d="M256 150l32 3v5l-32-2zm4 6 31 2v6l-31-1zm4 7 31 1v6h-31z" fill="#7495eb"/>
    ${pillars}
    <path d="M112 75h142v8H112z" fill="#f0f6ff"/>
    <path d="M254 75l36 5v7l-36-4z" fill="#5c7ce4"/>
    <path d="M103 71l79-43 78 43v6H103Z" fill="#e3ecff" stroke-width="1.8"/>
    <path d="M182 28l42 9 74 40-38-6Z" fill="#7594ee"/>
    <path d="M103 71h157l38 6v5l-38-5H103Z" fill="#f9fbff"/>
    <path d="M260 71l38 6v5l-38-5Z" fill="#5978d8"/>
    <path d="M121 66l61-32 60 32Z" fill="#94b0ff"/>
    <path d="M130 64l52-27 51 27Z" fill="#bcd2ff" stroke="none"/>
    <circle cx="182" cy="53" r="9.2" fill="#f1f5ff"/>
    <path d="M185 49c-6-3-8 3-3 4s3 7-3 4m3-11v14" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </g>`;
  const graph = `<g transform="translate(98,26) rotate(-5 90 70)">
    <rect x="4" y="6" width="171" height="138" rx="11" fill="#6786eb" stroke="#2e56ca" stroke-width="2"/>
    <rect width="170" height="138" rx="10" fill="#f7faff" stroke="#315dc8" stroke-width="2"/>
    <path d="M28 10v105h129M25 16l3-6 3 6m120 96 6 3-6 3" fill="none" stroke="#2b50b8" stroke-width="2"/>
    ${
      chapter === 4
        ? `<g fill="#355bc8" font-family="Georgia" font-size="25" text-anchor="middle">
      <path d="M57 25h-9v77h9m76-77h9v77h-9" fill="none" stroke="#315dc8" stroke-width="2.5"/>
      <text x="75" y="54">6</text><text x="116" y="54">2</text><text x="75" y="91">2</text><text x="116" y="91">3</text></g>`
        : `<path d="M30 104Q90 -60 150 95" fill="none" stroke="#3867ed" stroke-width="3.6"/>
      <path d="M90 25V115M28 25h62" fill="none" stroke="#6d8fef" stroke-width="1.6" stroke-dasharray="4 4"/>
      ${
        chapter === 3
          ? `<path d="M49 61Q90 -11 132 56V115H49Z" fill="#9db7ff" opacity=".65"/>
      <path d="M49 61Q90 -11 132 56V115H49Z" fill="url(#hatch)"/>`
          : `<path d="M49 25h85" stroke="#f0a61d" stroke-width="2.6"/>`
      }
      <circle cx="90" cy="25" r="5" fill="#fff" stroke="#345ed5" stroke-width="2.5"/>`
    }
    </g>`;
  return `<svg class="art" viewBox="0 0 376 200" aria-hidden="true">
    <defs>
      <linearGradient id="gold"><stop stop-color="#ffce48"/><stop offset=".38" stop-color="#ffed98"/><stop offset=".75" stop-color="#ffbd32"/><stop offset="1" stop-color="#ee9a0c"/></linearGradient>
      <linearGradient id="marble"><stop stop-color="#abc3fc"/><stop offset=".3" stop-color="#fff"/><stop offset=".64" stop-color="#eef4ff"/><stop offset="1" stop-color="#84a2ff"/></linearGradient>
      <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#406ae4"/></pattern>
    </defs>
    <g stroke="#83a6f9" stroke-width="1.3" opacity=".64" fill="none">
      <path d="M41 169h306M64 185V50m-4 6 4-6 4 6m271 109 8 4-8 4"/>
      <path d="M87 169V98m35 71V58m190 111V52m19 117V25" stroke-dasharray="3 5"/>
    </g>
    <ellipse cx="201" cy="172" rx="143" ry="9" fill="#adc4ff" opacity=".64"/>
    <path d="M38 132l49-34 24 6 38-38 53 15 41-32 26 6 56-36" fill="none" stroke="#5479f2" stroke-width="3" stroke-linejoin="round"/>
    <path d="M309 20l19-4-8 18Z" fill="#5479f2"/>
    <g fill="#fff" stroke="#5479f2" stroke-width="2.3"><circle cx="87" cy="98" r="4.4"/><circle cx="111" cy="104" r="4.4"/><circle cx="243" cy="49" r="4.4"/><circle cx="269" cy="55" r="4.4"/></g>
    <g fill="#6288f1"><path d="M93 35l2.4 8L103 46l-7.6 2.3L93 57l-2.4-8.7L83 46l7.6-3Z"/><path d="M319 83l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></g>
    <path d="M47 76h11m-5-6v12m282 24h9m-4-5v10M219 13v11m-5-6h10" stroke="#7098f5" stroke-width="1.6"/>
    ${chapter === 1 ? bankArt : graph}
    ${coinStack(98, 166, 4, 0.93)}
    ${coinStack(283, 164, 8, 1.07)}
    ${coinStack(318, 174, 3, 0.89)}
    <g transform="translate(252,155) rotate(-22)" stroke="#b87714">
      <ellipse rx="23" ry="26" fill="#e8a52b"/><ellipse cx="-3" rx="22" ry="26" fill="#ffdf70"/>
      <ellipse cx="-3" rx="17" ry="21" fill="#ffce41" stroke="#efa026" stroke-width="1.6"/>
      <path d="M3-10C-10-16-16-2-3 0S4 16-9 10M-3-15v30" fill="none" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`;
}
