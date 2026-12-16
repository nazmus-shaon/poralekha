const EDU_MASCOT_RATIO = 200 / 260;
const EDU_MASCOT_SVG = `
<svg class="bear" viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="100" cy="252" rx="64" ry="7" fill="rgba(0,0,0,.16)"/>
  <g class="bear-feet">
    <ellipse cx="72" cy="237" rx="25" ry="15" fill="#8a5a32"/>
    <ellipse cx="128" cy="237" rx="25" ry="15" fill="#8a5a32"/>
    <ellipse cx="72" cy="240" rx="13" ry="8" fill="#e7cba3"/>
    <ellipse cx="128" cy="240" rx="13" ry="8" fill="#e7cba3"/>
  </g>
  <g class="bear-body">
    <ellipse cx="100" cy="182" rx="58" ry="60" fill="#9b6a3c"/>
    <ellipse cx="100" cy="194" rx="38" ry="41" fill="#e7cba3"/>
  </g>
  <g class="bear-arm-l" style="transform-origin:60px 145px">
    <ellipse cx="50" cy="178" rx="16" ry="34" fill="#8a5a32" transform="rotate(16 50 178)"/>
    <ellipse cx="45" cy="204" rx="9" ry="7" fill="#e7cba3" transform="rotate(16 45 204)"/>
  </g>
  <g class="bear-arm-r" style="transform-origin:140px 145px">
    <ellipse cx="150" cy="178" rx="16" ry="34" fill="#8a5a32" transform="rotate(-16 150 178)"/>
    <ellipse cx="155" cy="204" rx="9" ry="7" fill="#e7cba3" transform="rotate(-16 155 204)"/>
  </g>
  <g class="bear-head" style="transform-origin:100px 140px">
    <circle cx="50" cy="44" r="21" fill="#9b6a3c"/>
    <circle cx="150" cy="44" r="21" fill="#9b6a3c"/>
    <circle cx="50" cy="44" r="11" fill="#e7cba3"/>
    <circle cx="150" cy="44" r="11" fill="#e7cba3"/>
    <circle cx="100" cy="88" r="58" fill="#a8743f"/>
    <ellipse cx="66" cy="108" rx="9" ry="5.5" fill="#e98f7e" opacity=".55"/>
    <ellipse cx="134" cy="108" rx="9" ry="5.5" fill="#e98f7e" opacity=".55"/>
    <ellipse cx="100" cy="112" rx="27" ry="21" fill="#e7cba3"/>
    <g class="bear-eyes" style="transform-origin:100px 84px">
      <circle cx="78" cy="84" r="5.5" fill="#2f2118"/>
      <circle cx="122" cy="84" r="5.5" fill="#2f2118"/>
      <circle cx="80" cy="82" r="1.8" fill="#fff"/>
      <circle cx="124" cy="82" r="1.8" fill="#fff"/>
    </g>
    <g class="bear-glasses" fill="none" stroke="#2f2118" stroke-width="4" stroke-linecap="round">
      <circle cx="78" cy="84" r="15" fill="rgba(255,255,255,.22)"/>
      <circle cx="122" cy="84" r="15" fill="rgba(255,255,255,.22)"/>
      <path d="M93 82q7-6 14 0M63 81l-18-5M137 81l18-5"/>
    </g>
    <ellipse cx="100" cy="101" rx="9.5" ry="6.5" fill="#2f2118"/>
    <path class="bear-mouth" d="M100 107v7M86 112q14 15 28 0" fill="none"
          stroke="#2f2118" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="bear-grin">
      <path d="M100 107v5" stroke="#2f2118" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M88 112q12 2 24 0q-3 13-12 13t-12-13z" fill="#2f2118"
            stroke="#2f2118" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="100" cy="121.5" rx="5.5" ry="3" fill="#e57f7f"/>
    </g>
    <path class="bear-frown" d="M100 107v6M88 123q12-11 24 0" fill="none"
          stroke="#2f2118" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="bear-brows" d="M66 63l19-7M134 63l-19-7" fill="none"
          stroke="#5c3a1e" stroke-width="4" stroke-linecap="round"/>
  </g>
</svg>`;
