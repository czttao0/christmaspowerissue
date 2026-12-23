// Grand Green Osaka — Architectural Skyline, Park Foreground, Detailed Floor Interiors,
// Animated Escalators, 3-Variant Trigger Scenes, Christmas Decorations & Tenant Avatars
(function () {
  // 1) Osaka Skyline Background inspired directly by the photo
  function getSkylineSvg() {
    return `<svg viewBox="0 0 480 860" preserveAspectRatio="xMidYMax slice">
      <!-- Subtle winter sky stars & distant horizon glow -->
      <circle cx="48" cy="92" r="1.4" fill="#FFF" opacity="0.65"/>
      <circle cx="118" cy="64" r="1.1" fill="#FFF" opacity="0.5"/>
      <circle cx="364" cy="78" r="1.3" fill="#FFF" opacity="0.6"/>
      <circle cx="430" cy="112" r="1.1" fill="#FFF" opacity="0.55"/>
      <circle cx="290" cy="52" r="1" fill="#FFF" opacity="0.45"/>

      <!-- Left flanking tall tower -->
      <g opacity="0.88">
        <polygon points="0,120 76,120 92,134 92,700 0,700" fill="#17384D"/>
        <rect x="0" y="120" width="76" height="580" fill="#214B63"/>
        <path d="M0 140 H76 M0 164 H76 M0 188 H76 M0 212 H76 M0 236 H76 M0 260 H76 M0 284 H76 M0 308 H76 M0 332 H76 M0 356 H76 M0 380 H76 M0 404 H76 M0 428 H76 M0 452 H76 M0 476 H76 M0 500 H76 M0 524 H76 M0 548 H76" stroke="rgba(165,215,245,0.22)" stroke-width="1"/>
        <path d="M16 120 V680 M32 120 V680 M48 120 V680 M64 120 V680" stroke="rgba(10,32,48,0.45)" stroke-width="1.2"/>
        <rect x="18" y="191" width="12" height="16" fill="#F2C49B" opacity="0.24"/>
        <rect x="50" y="239" width="12" height="16" fill="#F2F2F2" opacity="0.22"/>
        <rect x="34" y="311" width="12" height="16" fill="#F2C49B" opacity="0.2"/>
        <rect x="4" y="383" width="10" height="16" fill="#F2C49B" opacity="0.24"/>
        <rect x="34" y="455" width="28" height="12" fill="#F2F2F2" opacity="0.18"/>
      </g>

      <!-- Mid-left muted building behind -->
      <g opacity="0.72">
        <rect x="68" y="195" width="68" height="460" fill="#5D5962"/>
        <rect x="74" y="206" width="56" height="400" fill="none" stroke="rgba(255,255,255,0.12)" stroke-dasharray="6 8"/>
        <path d="M74 220 H130 M74 242 H130 M74 264 H130 M74 286 H130 M74 308 H130 M74 330 H130 M74 352 H130" stroke="rgba(30,26,34,0.38)" stroke-width="3"/>
      </g>

      <!-- Tall warm hotel tower behind right -->
      <g opacity="0.82">
        <rect x="268" y="96" width="94" height="540" fill="#7D857E"/>
        <rect x="274" y="104" width="82" height="18" fill="#5A6B66"/>
        <rect x="288" y="109" width="52" height="4" rx="2" fill="#F2C49B" opacity="0.68"/>
        <path d="M270 138 H360 M270 156 H360 M270 174 H360 M270 192 H360 M270 210 H360 M270 228 H360 M270 246 H360 M270 264 H360 M270 282 H360 M270 300 H360 M270 318 H360 M270 336 H360" stroke="rgba(240,248,240,0.22)" stroke-width="1"/>
        <path d="M286 124 V520 M306 124 V520 M326 124 V520 M346 124 V520" stroke="rgba(45,58,52,0.3)" stroke-width="1.2"/>
        <rect x="308" y="176" width="16" height="12" fill="#F2C49B" opacity="0.28"/>
        <rect x="288" y="212" width="16" height="12" fill="#F2C49B" opacity="0.22"/>
      </g>

      <!-- Right gleaming skyscraper -->
      <g opacity="0.92">
        <polygon points="392,70 480,70 480,700 374,700 374,88" fill="#1C4661"/>
        <rect x="392" y="70" width="88" height="630" fill="url(#rightTowerGrad)"/>
        <defs>
          <linearGradient id="rightTowerGrad" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stop-color="#4A89AC" stop-opacity="0.65"/>
            <stop offset="48%" stop-color="#224E69" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#609DC0" stop-opacity="0.55"/>
          </linearGradient>
        </defs>
        <path d="M392 94 H480 M392 118 H480 M392 142 H480 M392 166 H480 M392 190 H480 M392 214 H480 M392 238 H480 M392 262 H480 M392 286 H480 M392 310 H480 M392 334 H480 M392 358 H480 M392 382 H480 M392 406 H480 M392 430 H480 M392 454 H480 M392 478 H480 M392 502 H480 M392 526 H480 M392 550 H480 M392 574 H480" stroke="rgba(210,238,255,0.28)" stroke-width="1.2"/>
        <path d="M412 70 V680 M436 70 V680 M460 70 V680" stroke="rgba(12,35,52,0.45)" stroke-width="1.4"/>
        <rect x="414" y="168" width="20" height="18" fill="#F2F2F2" opacity="0.22"/>
        <rect x="438" y="240" width="20" height="18" fill="#F2C49B" opacity="0.26"/>
        <rect x="414" y="312" width="20" height="18" fill="#F2C49B" opacity="0.2"/>
        <rect x="394" y="408" width="16" height="18" fill="#F2F2F2" opacity="0.2"/>
        <rect x="364" y="544" width="116" height="122" fill="#2A5872" stroke="#9AC4DA" stroke-width="1"/>
        <rect x="364" y="538" width="116" height="8" fill="#3D6E48" opacity="0.8"/>
        <path d="M364 568 H480 M364 592 H480 M364 616 H480 M364 640 H480" stroke="rgba(210,238,255,0.24)" stroke-width="1"/>
      </g>

      <!-- Soft atmospheric bottom haze -->
      <rect x="0" y="560" width="480" height="300" fill="url(#horizonHaze)"/>
      <defs>
        <linearGradient id="horizonHaze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#005A8B" stop-opacity="0"/>
          <stop offset="100%" stop-color="#083B5C" stop-opacity="0.72"/>
        </linearGradient>
      </defs>
    </svg>`;
  }

  // 2) Iconic Umekita Park Foreground (curved white shell dome, wooden bridge, lawn, trees)
  function getParkForegroundSvg() {
    return `<svg viewBox="0 0 460 76" preserveAspectRatio="none">
      <defs>
        <linearGradient id="lawnGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#7EA65A"/>
          <stop offset="55%" stop-color="#5B8646"/>
          <stop offset="100%" stop-color="#3F6434"/>
        </linearGradient>
        <linearGradient id="shellGrad" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="60%" stop-color="#E7EFF4"/>
          <stop offset="100%" stop-color="#C7D6DF"/>
        </linearGradient>
        <linearGradient id="deckGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C29B72"/>
          <stop offset="100%" stop-color="#8B6847"/>
        </linearGradient>
      </defs>

      <!-- Green lawn base -->
      <path d="M0 14 Q160 4 290 14 T460 12 L460 76 L0 76 Z" fill="url(#lawnGrad)"/>
      <!-- Stepped stone plaza on bottom-right -->
      <polygon points="210,76 460,36 460,76" fill="#D5CCB8"/>
      <path d="M238 76 L460 42 M268 76 L460 49 M305 76 L460 56 M348 76 L460 64" stroke="#B6AB94" stroke-width="2"/>
      <path d="M250 72 L455 41" stroke="#F4D365" stroke-width="1.2" opacity="0.5"/>

      <!-- Iconic sweeping curved white shell pavilion roof (left foreground) -->
      <g>
        <ellipse cx="102" cy="40" rx="74" ry="11" fill="rgba(18,38,24,0.28)"/>
        <path d="M24 38 C36 8, 128 2, 174 30 C160 42, 118 42, 24 38 Z" fill="url(#shellGrad)" stroke="#BFD0DA" stroke-width="1"/>
        <!-- Hollowed dark opening of the pavilion -->
        <path d="M126 36 C134 15, 160 14, 172 31 C156 37, 138 38, 126 36 Z" fill="#1F323E"/>
        <path d="M132 34 C138 20, 154 19, 164 30" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
        <!-- Smaller secondary curved canopy on far left -->
        <path d="M0 54 C14 34, 62 32, 86 52 C60 60, 22 60, 0 54 Z" fill="url(#shellGrad)" stroke="#C6D5DF" stroke-width="0.9"/>
      </g>

      <!-- Sweeping curved elevated wooden footbridge -->
      <g>
        <path d="M0 40 C95 56, 260 50, 460 64 L460 71 C258 58, 92 64, 0 47 Z" fill="url(#deckGrad)" stroke="#684A2F" stroke-width="0.8"/>
        <path d="M0 39 C95 55, 260 49, 460 63" fill="none" stroke="#E8CEAA" stroke-width="1.2"/>
        <!-- Bridge support column -->
        <rect x="94" y="42" width="11" height="28" fill="#BDC6CC" stroke="#85929C" stroke-width="0.6"/>
        <rect x="330" y="59" width="6" height="17" fill="#7D8B94"/>
      </g>

      <!-- Park trees (bare winter silhouettes + warm greenery) -->
      <g>
        <circle cx="206" cy="22" r="10" fill="#4C7A42" opacity="0.9"/>
        <circle cx="220" cy="25" r="8" fill="#3D6735" opacity="0.9"/>
        <line x1="212" y1="26" x2="212" y2="38" stroke="#5A4032" stroke-width="2"/>
        <circle cx="388" cy="20" r="11" fill="#4A7740"/>
        <circle cx="404" cy="24" r="9" fill="#5E8F50"/>
        <circle cx="424" cy="26" r="10" fill="#3B6433"/>
        <line x1="396" y1="25" x2="396" y2="39" stroke="#5A4032" stroke-width="2"/>
        <line x1="422" y1="28" x2="422" y2="41" stroke="#5A4032" stroke-width="2"/>
        <!-- Tiny park lamp lights (sparkle on finale) -->
        <circle class="park-lamp" cx="182" cy="40" r="2.2" fill="#FFE6A3"/>
        <circle class="park-lamp" cx="256" cy="46" r="2.2" fill="#FFE6A3"/>
        <circle class="park-lamp" cx="352" cy="52" r="2.2" fill="#FFE6A3"/>
      </g>

      <!-- Subtle tiny pedestrians on the lawn & plaza -->
      <g fill="#1E2D38" opacity="0.82">
        <circle cx="192" cy="30" r="1.7"/><rect x="190.5" y="32" width="3" height="5" rx="1"/>
        <circle cx="240" cy="34" r="1.7"/><rect x="238.5" y="36" width="3" height="5" rx="1"/>
        <circle cx="394" cy="63" r="1.7"/><rect x="392.5" y="65" width="3" height="5" rx="1"/>
        <circle cx="412" cy="60" r="1.7"/><rect x="410.5" y="62" width="3" height="5" rx="1"/>
      </g>
    </svg>`;
  }

  // 3) Four Distinct Detailed Office Interiors (5F–8F)
  function getOfficeInteriorSvg(portionId) {
    if (portionId === 'office8') {
      // 8F: Executive Lounge + Pantry
      return `<svg viewBox="0 0 380 68" preserveAspectRatio="none">
        <rect width="380" height="68" fill="#183246"/>
        <!-- Warm recessed ceiling lights -->
        <rect x="34" y="3" width="44" height="4" rx="2" fill="#FFE7A3" opacity="0.7"/>
        <rect x="164" y="3" width="52" height="4" rx="2" fill="#FFE7A3" opacity="0.7"/>
        <rect x="302" y="3" width="44" height="4" rx="2" fill="#FFE7A3" opacity="0.7"/>
        <!-- Executive wooden wall panel -->
        <rect x="16" y="10" width="96" height="48" fill="#2A3E4C"/>
        <line x1="34" y1="10" x2="34" y2="58" stroke="#533B2C" stroke-width="1"/>
        <line x1="52" y1="10" x2="52" y2="58" stroke="#533B2C" stroke-width="1"/>
        <line x1="70" y1="10" x2="70" y2="58" stroke="#533B2C" stroke-width="1"/>
        <!-- Executive desk + monitor + chair -->
        <rect x="30" y="42" width="56" height="6" rx="1" fill="#A47148"/>
        <rect x="34" y="48" width="4" height="14" fill="#6F4E37"/>
        <rect x="78" y="48" width="4" height="14" fill="#6F4E37"/>
        <rect x="52" y="28" width="18" height="12" rx="1" fill="#0F172A" stroke="#94A3B8"/>
        <rect x="54" y="30" width="14" height="8" fill="#38BDF8" opacity="0.8"/>
        <!-- Glass partition -->
        <rect x="122" y="8" width="2.5" height="54" fill="#7DD3FC" opacity="0.5"/>
        <!-- Lounge sofa & coffee table -->
        <rect x="148" y="42" width="58" height="12" rx="3" fill="#475569"/>
        <rect x="144" y="38" width="10" height="16" rx="3" fill="#334155"/>
        <rect x="198" y="38" width="10" height="16" rx="3" fill="#334155"/>
        <rect x="160" y="54" width="34" height="5" rx="1" fill="#C68B59"/>
        <!-- Pantry coffee bar & cabinet -->
        <rect x="242" y="14" width="70" height="14" rx="2" fill="#334155"/>
        <rect x="240" y="40" width="84" height="22" fill="#9A6B4A"/>
        <rect x="240" y="37" width="84" height="5" fill="#E2E8F0"/>
        <rect x="256" y="28" width="12" height="9" fill="#1E293B"/>
        <circle cx="290" cy="34" r="3" fill="#FFF"/>
        <!-- Tall indoor potted plant -->
        <rect x="342" y="48" width="14" height="14" rx="2" fill="#B45309"/>
        <ellipse cx="349" cy="36" rx="10" ry="13" fill="#2F855A"/>
        <!-- Floor slab -->
        <rect x="0" y="62" width="380" height="6" fill="#0B1822"/>
      </svg>`;
    }

    if (portionId === 'office7') {
      // 7F: Tech & Design Lab
      return `<svg viewBox="0 0 380 68" preserveAspectRatio="none">
        <rect width="380" height="68" fill="#142C40"/>
        <!-- Cool LED strip ceiling lights -->
        <rect x="26" y="3" width="88" height="3" rx="1" fill="#BAE6FD" opacity="0.8"/>
        <rect x="150" y="3" width="88" height="3" rx="1" fill="#BAE6FD" opacity="0.8"/>
        <rect x="276" y="3" width="84" height="3" rx="1" fill="#BAE6FD" opacity="0.8"/>
        <!-- Whiteboard with charts -->
        <rect x="22" y="13" width="66" height="28" rx="2" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5"/>
        <polyline points="28,34 40,26 52,30 66,19 80,22" fill="none" stroke="#0284C7" stroke-width="2"/>
        <!-- Dual-monitor tech workstations -->
        <g>
          <rect x="108" y="43" width="68" height="5" fill="#94A3B8"/>
          <rect x="114" y="48" width="4" height="14" fill="#334155"/>
          <rect x="166" y="48" width="4" height="14" fill="#334155"/>
          <rect x="116" y="28" width="22" height="14" rx="1" fill="#0F172A" stroke="#64748B"/>
          <rect x="118" y="30" width="18" height="10" fill="#22D3EE" opacity="0.85"/>
          <rect x="142" y="28" width="22" height="14" rx="1" fill="#0F172A" stroke="#64748B"/>
          <rect x="144" y="30" width="18" height="10" fill="#818CF8" opacity="0.85"/>
        </g>
        <g>
          <rect x="196" y="43" width="68" height="5" fill="#94A3B8"/>
          <rect x="202" y="48" width="4" height="14" fill="#334155"/>
          <rect x="254" y="48" width="4" height="14" fill="#334155"/>
          <rect x="204" y="28" width="22" height="14" rx="1" fill="#0F172A" stroke="#64748B"/>
          <rect x="206" y="30" width="18" height="10" fill="#34D399" opacity="0.85"/>
          <rect x="230" y="28" width="22" height="14" rx="1" fill="#0F172A" stroke="#64748B"/>
          <rect x="232" y="30" width="18" height="10" fill="#38BDF8" opacity="0.85"/>
        </g>
        <!-- Compact server / storage rack corner -->
        <rect x="292" y="16" width="24" height="46" rx="2" fill="#0F172A" stroke="#475569"/>
        <circle cx="299" cy="24" r="1.8" fill="#34D399"/>
        <circle cx="307" cy="24" r="1.8" fill="#38BDF8"/>
        <circle cx="299" cy="34" r="1.8" fill="#FBBF24"/>
        <circle cx="307" cy="34" r="1.8" fill="#34D399"/>
        <!-- Drafting board & stool -->
        <rect x="330" y="38" width="32" height="5" transform="rotate(-10 346 40)" fill="#E2E8F0"/>
        <rect x="342" y="44" width="4" height="18" fill="#475569"/>
        <rect x="0" y="62" width="380" height="6" fill="#0B1822"/>
      </svg>`;
    }

    if (portionId === 'office6') {
      // 6F: Meeting & Conference Suite
      return `<svg viewBox="0 0 380 68" preserveAspectRatio="none">
        <rect width="380" height="68" fill="#1B364A"/>
        <!-- Pendant ceiling lamps -->
        <line x1="145" y1="0" x2="145" y2="12" stroke="#94A3B8" stroke-width="1"/>
        <rect x="132" y="12" width="26" height="4" rx="2" fill="#FDE68A"/>
        <line x1="215" y1="0" x2="215" y2="12" stroke="#94A3B8" stroke-width="1"/>
        <rect x="202" y="12" width="26" height="4" rx="2" fill="#FDE68A"/>
        <!-- Left focus booth -->
        <rect x="20" y="16" width="54" height="46" fill="rgba(186,230,253,0.14)" stroke="#7DD3FC" stroke-width="1"/>
        <rect x="28" y="42" width="36" height="5" fill="#C68B59"/>
        <!-- Glass conference room walls -->
        <rect x="92" y="10" width="184" height="52" fill="rgba(255,255,255,0.06)" stroke="rgba(186,230,253,0.45)" stroke-width="1.5"/>
        <!-- Wall presentation TV screen -->
        <rect x="150" y="18" width="66" height="20" rx="2" fill="#0F172A" stroke="#64748B"/>
        <rect x="154" y="21" width="24" height="14" fill="#38BDF8" opacity="0.65"/>
        <rect x="182" y="24" width="28" height="3" fill="#F6D365" opacity="0.8"/>
        <rect x="182" y="30" width="20" height="3" fill="#94A3B8" opacity="0.8"/>
        <!-- Long conference table & chairs -->
        <rect x="114" y="44" width="138" height="7" rx="2" fill="#B07D52"/>
        <rect x="128" y="51" width="5" height="11" fill="#475569"/>
        <rect x="232" y="51" width="5" height="11" fill="#475569"/>
        <rect x="122" y="36" width="12" height="8" rx="2" fill="#334155"/>
        <rect x="152" y="36" width="12" height="8" rx="2" fill="#334155"/>
        <rect x="182" y="36" width="12" height="8" rx="2" fill="#334155"/>
        <rect x="212" y="36" width="12" height="8" rx="2" fill="#334155"/>
        <rect x="242" y="36" width="12" height="8" rx="2" fill="#334155"/>
        <!-- Right lounge armchair & plant -->
        <rect x="298" y="44" width="28" height="14" rx="4" fill="#0D9488"/>
        <rect x="338" y="48" width="14" height="14" rx="2" fill="#9A3412"/>
        <ellipse cx="345" cy="36" rx="9" ry="12" fill="#22A85A"/>
        <rect x="0" y="62" width="380" height="6" fill="#0B1822"/>
      </svg>`;
    }

    // 5F: Open Desk Studio
    return `<svg viewBox="0 0 380 68" preserveAspectRatio="none">
      <rect width="380" height="68" fill="#163044"/>
      <!-- Warm ceiling panels -->
      <rect x="28" y="3" width="60" height="4" rx="2" fill="#FEF08A" opacity="0.72"/>
      <rect x="158" y="3" width="64" height="4" rx="2" fill="#FEF08A" opacity="0.72"/>
      <rect x="294" y="3" width="58" height="4" rx="2" fill="#FEF08A" opacity="0.72"/>
      <!-- Filing cabinets left -->
      <rect x="16" y="30" width="20" height="32" fill="#475569"/>
      <line x1="16" y1="40" x2="36" y2="40" stroke="#94A3B8"/>
      <line x1="16" y1="50" x2="36" y2="50" stroke="#94A3B8"/>
      <!-- 3 Open Desk Pods -->
      <g>
        <rect x="54" y="43" width="76" height="5" fill="#C89D72"/>
        <rect x="60" y="48" width="4" height="14" fill="#334155"/>
        <rect x="120" y="48" width="4" height="14" fill="#334155"/>
        <rect x="64" y="29" width="20" height="13" rx="1" fill="#0F172A" stroke="#94A3B8"/>
        <rect x="66" y="31" width="16" height="9" fill="#60A5FA" opacity="0.8"/>
        <rect x="96" y="29" width="20" height="13" rx="1" fill="#0F172A" stroke="#94A3B8"/>
        <rect x="98" y="31" width="16" height="9" fill="#FDE047" opacity="0.7"/>
      </g>
      <g>
        <rect x="154" y="43" width="76" height="5" fill="#C89D72"/>
        <rect x="160" y="48" width="4" height="14" fill="#334155"/>
        <rect x="220" y="48" width="4" height="14" fill="#334155"/>
        <rect x="164" y="29" width="20" height="13" rx="1" fill="#0F172A" stroke="#94A3B8"/>
        <rect x="166" y="31" width="16" height="9" fill="#34D399" opacity="0.8"/>
        <rect x="196" y="29" width="20" height="13" rx="1" fill="#0F172A" stroke="#94A3B8"/>
        <rect x="198" y="31" width="16" height="9" fill="#38BDF8" opacity="0.8"/>
      </g>
      <g>
        <rect x="254" y="43" width="76" height="5" fill="#C89D72"/>
        <rect x="260" y="48" width="4" height="14" fill="#334155"/>
        <rect x="320" y="48" width="4" height="14" fill="#334155"/>
        <rect x="264" y="29" width="20" height="13" rx="1" fill="#0F172A" stroke="#94A3B8"/>
        <rect x="266" y="31" width="16" height="9" fill="#FB923C" opacity="0.8"/>
        <rect x="296" y="29" width="20" height="13" rx="1" fill="#0F172A" stroke="#94A3B8"/>
        <rect x="298" y="31" width="16" height="9" fill="#60A5FA" opacity="0.8"/>
      </g>
      <!-- Water cooler & plant -->
      <rect x="344" y="36" width="12" height="26" fill="#E2E8F0"/>
      <rect x="345" y="26" width="10" height="11" rx="2" fill="#7DD3FC" opacity="0.8"/>
      <rect x="0" y="62" width="380" height="6" fill="#0B1822"/>
    </svg>`;
  }

  // 4) Detailed 4-Floor Mall Cutaway with Shops & Zigzag Central Escalators
  function getMallInteriorSvg() {
    // Each floor is 40px tall inside 160px total viewBox height (4F=0..40, 3F=40..80, 2F=80..120, 1F=120..160)
    const shop = (x, y, w, name, bg, awning, accent) => `
      <g>
        <rect x="${x}" y="${y + 7}" width="${w}" height="29" fill="${bg}" stroke="#4A3222" stroke-width="0.8"/>
        <!-- Glowing shop display window -->
        <rect x="${x + 4}" y="${y + 16}" width="${w - 8}" height="17" rx="1" fill="#FFF7E2" opacity="0.88"/>
        <!-- Awning / shop sign bar -->
        <rect x="${x}" y="${y + 6}" width="${w}" height="9" fill="${awning}"/>
        <text x="${x + w / 2}" y="${y + 12.8}" font-size="6.4" font-weight="800" fill="#FFF" text-anchor="middle" letter-spacing="0.4">${name}</text>
        <!-- Simple merchandise silhouettes -->
        <rect x="${x + 8}" y="${y + 23}" width="10" height="10" fill="${accent}" opacity="0.85"/>
        <rect x="${x + 22}" y="${y + 20}" width="12" height="13" fill="${awning}" opacity="0.65"/>
        <circle cx="${x + w - 12}" cy="${y + 26}" r="4.5" fill="${accent}" opacity="0.75"/>
      </g>
    `;

    return `<svg viewBox="0 0 420 160" preserveAspectRatio="none">
      <!-- Warm mall atrium interior wall -->
      <rect width="420" height="160" fill="#3B271B"/>
      <rect x="138" y="0" width="144" height="160" fill="#503525"/>
      <!-- Warm atrium ceiling lights -->
      <rect x="162" y="2" width="96" height="4" rx="2" fill="#FFE7A3" opacity="0.7"/>

      <!-- 4F Shops (y=0) — cohesive 5-color Christmas palette (#F2C49B, #062601, #F2F2F2, #73020C, #A60311) -->
      ${shop(6, 0, 62, 'BOOKS', 'rgba(6,38,1,0.72)', '#73020C', '#F2C49B')}
      ${shop(72, 0, 62, 'TECH', 'rgba(6,38,1,0.62)', 'rgba(115,2,12,0.85)', '#F2F2F2')}
      ${shop(286, 0, 62, 'SALON', 'rgba(115,2,12,0.45)', '#A60311', '#F2C49B')}
      ${shop(352, 0, 62, 'HOME', 'rgba(6,38,1,0.68)', 'rgba(166,3,17,0.82)', '#F2F2F2')}

      <!-- 3F Shops (y=40) -->
      ${shop(6, 40, 62, 'FASHION', 'rgba(115,2,12,0.42)', '#73020C', '#F2F2F2')}
      ${shop(72, 40, 62, 'GIFTS', 'rgba(6,38,1,0.66)', '#A60311', '#F2C49B')}
      ${shop(286, 40, 62, 'JEWEL', 'rgba(6,38,1,0.72)', 'rgba(115,2,12,0.9)', '#F2C49B')}
      <!-- Right side 3F stays slightly recessed behind the tall atrium Christmas tree -->
      <rect x="352" y="47" width="62" height="29" fill="rgba(6,38,1,0.55)"/>

      <!-- 2F Shops (y=80) -->
      ${shop(6, 80, 62, 'BAKERY', 'rgba(6,38,1,0.64)', 'rgba(166,3,17,0.86)', '#F2C49B')}
      ${shop(72, 80, 62, 'FLOWERS', 'rgba(115,2,12,0.38)', '#73020C', '#F2F2F2')}
      ${shop(286, 80, 62, 'TOYS', 'rgba(6,38,1,0.70)', '#A60311', '#F2C49B')}
      <rect x="352" y="87" width="62" height="29" fill="rgba(6,38,1,0.55)"/>

      <!-- 1F Shops (y=120) -->
      ${shop(6, 120, 62, 'CAFÉ', 'rgba(115,2,12,0.46)', '#73020C', '#F2C49B')}
      ${shop(72, 120, 62, 'SPORT', 'rgba(6,38,1,0.72)', 'rgba(115,2,12,0.84)', '#F2F2F2')}
      ${shop(286, 120, 62, 'SWEETS', 'rgba(6,38,1,0.60)', '#A60311', '#F2F2F2')}
      <!-- Ground glass double entrance doors -->
      <rect x="352" y="128" width="62" height="28" fill="#1E3A4A" stroke="#9AC4DA" stroke-width="1"/>
      <line x1="383" y1="128" x2="383" y2="156" stroke="#9AC4DA" stroke-width="1.2"/>

      <!-- Floor slabs & glass railings -->
      <rect x="0" y="36" width="420" height="4.5" fill="#C9A27E"/>
      <rect x="0" y="76" width="420" height="4.5" fill="#C9A27E"/>
      <rect x="0" y="116" width="420" height="4.5" fill="#C9A27E"/>
      <rect x="0" y="156" width="420" height="4.5" fill="#8C623F"/>

      <!-- Subtle glass safety railings along central atrium -->
      <rect x="138" y="28" width="144" height="8" fill="rgba(195,232,255,0.22)" stroke="rgba(220,242,255,0.45)" stroke-width="0.6"/>
      <rect x="138" y="68" width="144" height="8" fill="rgba(195,232,255,0.22)" stroke="rgba(220,242,255,0.45)" stroke-width="0.6"/>
      <rect x="138" y="108" width="144" height="8" fill="rgba(195,232,255,0.22)" stroke="rgba(220,242,255,0.45)" stroke-width="0.6"/>

      <!-- Level numbers on left pillar -->
      <g font-size="6.8" font-weight="900" fill="#FFE7A3">
        <rect x="136" y="4" width="15" height="9" rx="2" fill="#4A2A16"/><text x="143.5" y="11" text-anchor="middle">4F</text>
        <rect x="136" y="44" width="15" height="9" rx="2" fill="#4A2A16"/><text x="143.5" y="51" text-anchor="middle">3F</text>
        <rect x="136" y="84" width="15" height="9" rx="2" fill="#4A2A16"/><text x="143.5" y="91" text-anchor="middle">2F</text>
        <rect x="136" y="124" width="15" height="9" rx="2" fill="#4A2A16"/><text x="143.5" y="131" text-anchor="middle">1F</text>
      </g>

      <!-- Zigzag Central Escalators linking 1F -> 2F -> 3F -> 4F -->
      <!-- 1F -> 2F (goes left-to-right up) -->
      <g class="escalator-shaft">
        <polygon points="154,156 170,156 266,116 250,116" fill="#2A3A47" stroke="#A6C1D4" stroke-width="1"/>
        <line class="escalator-steps" x1="162" y1="156" x2="258" y2="116" stroke="#F6D365" stroke-width="3" stroke-dasharray="4 4"/>
        <line x1="154" y1="147" x2="250" y2="107" stroke="#DCEAF4" stroke-width="1.6"/>
      </g>
      <!-- 2F -> 3F (goes right-to-left up) -->
      <g class="escalator-shaft">
        <polygon points="266,116 250,116 154,76 170,76" fill="#2A3A47" stroke="#A6C1D4" stroke-width="1"/>
        <line class="escalator-steps-rev" x1="258" y1="116" x2="162" y2="76" stroke="#7DD3FC" stroke-width="3" stroke-dasharray="4 4"/>
        <line x1="266" y1="107" x2="170" y2="67" stroke="#DCEAF4" stroke-width="1.6"/>
      </g>
      <!-- 3F -> 4F (goes left-to-right up) -->
      <g class="escalator-shaft">
        <polygon points="154,76 170,76 266,36 250,36" fill="#2A3A47" stroke="#A6C1D4" stroke-width="1"/>
        <line class="escalator-steps" x1="162" y1="76" x2="258" y2="36" stroke="#F6D365" stroke-width="3" stroke-dasharray="4 4"/>
        <line x1="154" y1="67" x2="250" y2="27" stroke="#DCEAF4" stroke-width="1.6"/>
      </g>
    </svg>`;
  }

  // 3 graphic variations each for earlier-stage triggers:
  // server, fitout, computer
  const SCENE_SVGS = {
    server: [
      `<svg viewBox="0 0 380 68" preserveAspectRatio="xMidYMax meet">
        <rect x="66" y="16" width="22" height="46" rx="2" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
        <rect x="92" y="16" width="22" height="46" rx="2" fill="#0F172A" stroke="#38BDF8" stroke-width="1.5"/>
        <circle cx="74" cy="26" r="2" fill="#34D399"/><circle cx="81" cy="26" r="2" fill="#FBBF24"/>
        <circle cx="100" cy="34" r="2" fill="#60A5FA"/><circle cx="107" cy="34" r="2" fill="#34D399"/>
        <path d="M88 54 Q118 42 132 58" fill="none" stroke="#F6D365" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
      `<svg viewBox="0 0 380 68" preserveAspectRatio="xMidYMax meet">
        <rect x="62" y="10" width="84" height="5" fill="#64748B"/>
        <path d="M78 15 V30 M104 15 V30 M130 15 V30" stroke="#38BDF8" stroke-width="2"/>
        <rect x="66" y="26" width="28" height="36" rx="2" fill="#0F172A" stroke="#94A3B8" stroke-width="1.4"/>
        <rect x="70" y="32" width="20" height="4" fill="#22C55E"/>
        <rect x="70" y="40" width="20" height="4" fill="#38BDF8"/>
        <rect x="70" y="48" width="20" height="4" fill="#F59E0B"/>
        <rect x="102" y="40" width="24" height="22" rx="2" fill="#D97706"/>
      </svg>`,
      `<svg viewBox="0 0 380 68" preserveAspectRatio="xMidYMax meet">
        <rect x="58" y="22" width="20" height="40" rx="2" fill="#CBD5E1"/>
        <circle cx="68" cy="35" r="6" fill="#475569"/>
        <rect x="84" y="16" width="16" height="46" rx="2" fill="#1E293B" stroke="#38BDF8"/>
        <rect x="104" y="16" width="16" height="46" rx="2" fill="#1E293B" stroke="#38BDF8"/>
        <rect x="124" y="16" width="16" height="46" rx="2" fill="#1E293B" stroke="#38BDF8"/>
      </svg>`
    ],

    fitout: [
      `<svg viewBox="0 0 380 68" preserveAspectRatio="xMidYMax meet">
        <rect x="72" y="16" width="38" height="46" fill="#E2C7A8" stroke="#8C6239" stroke-width="1.4"/>
        <path d="M122 62 L130 22 M138 62 L130 22 M124 48 H136 M126 36 H134" stroke="#F59E0B" stroke-width="2.2"/>
        <rect x="148" y="44" width="20" height="16" fill="#D97706"/>
      </svg>`,
      `<svg viewBox="0 0 380 68" preserveAspectRatio="xMidYMax meet">
        <rect x="74" y="14" width="38" height="48" fill="rgba(186,230,253,0.45)" stroke="#BAE6FD" stroke-width="1.8"/>
        <rect x="122" y="42" width="28" height="16" rx="2" fill="#EF4444"/>
        <circle cx="128" cy="60" r="2.8" fill="#1E293B"/>
        <circle cx="144" cy="60" r="2.8" fill="#1E293B"/>
      </svg>`,
      `<svg viewBox="0 0 380 68" preserveAspectRatio="xMidYMax meet">
        <line x1="94" y1="0" x2="94" y2="18" stroke="#CBD5E1" stroke-width="2"/>
        <rect x="76" y="18" width="36" height="6" rx="2" fill="#FEF08A"/>
        <rect x="74" y="44" width="58" height="5" fill="#A16207"/>
        <path d="M80 49 L75 62 M124 49 L129 62" stroke="#78350F" stroke-width="2.8"/>
      </svg>`
    ],

    computer: [
      `<svg viewBox="0 0 380 68" preserveAspectRatio="xMidYMax meet">
        <rect x="72" y="24" width="26" height="18" rx="2" fill="#0F172A" stroke="#38BDF8" stroke-width="1.6"/>
        <rect x="75" y="27" width="20" height="12" fill="#38BDF8"/>
        <rect x="104" y="24" width="26" height="18" rx="2" fill="#0F172A" stroke="#818CF8" stroke-width="1.6"/>
        <rect x="107" y="27" width="20" height="12" fill="#818CF8"/>
      </svg>`,
      `<svg viewBox="0 0 380 68" preserveAspectRatio="xMidYMax meet">
        <rect x="70" y="38" width="24" height="22" fill="#C68B59" stroke="#8C5A32" stroke-width="1.4"/>
        <rect x="74" y="18" width="22" height="20" fill="#D4A373" stroke="#8C5A32" stroke-width="1.4"/>
        <rect x="102" y="30" width="28" height="18" rx="2" fill="#0F172A" stroke="#CBD5E1" stroke-width="1.4"/>
        <rect x="105" y="33" width="22" height="12" fill="#34D399"/>
      </svg>`,
      `<svg viewBox="0 0 380 68" preserveAspectRatio="xMidYMax meet">
        <rect x="64" y="30" width="22" height="15" rx="1.5" fill="#1E293B" stroke="#FDE047" stroke-width="1.4"/>
        <rect x="92" y="30" width="22" height="15" rx="1.5" fill="#1E293B" stroke="#38BDF8" stroke-width="1.4"/>
        <rect x="120" y="30" width="22" height="15" rx="1.5" fill="#1E293B" stroke="#FB7185" stroke-width="1.4"/>
      </svg>`
    ]
  };

  // Mall Christmas Tree placed neatly on the right side spanning 1F–3F so it doesn't block escalators!
  function mallTreeSvg(lit) {
    const ornamentCls = lit ? 'tree-ornament' : '';
    const starFill = lit ? '#FFE066' : '#8C7A42';
    const starCls = lit ? 'star-topper' : '';
    const glow = lit
      ? `<ellipse cx="383" cy="100" rx="46" ry="62" fill="rgba(255, 224, 102, 0.28)"/>`
      : '';
    return `<svg viewBox="0 0 420 160" preserveAspectRatio="none">
      ${glow}
      <rect x="377" y="138" width="12" height="18" rx="1" fill="#6D4C41"/>
      <polygon points="383,46 364,78 402,78" fill="${lit ? '#1D8A4E' : '#195434'}"/>
      <polygon points="383,68 358,108 408,108" fill="${lit ? '#167843' : '#14472B'}"/>
      <polygon points="383,92 350,140 416,140" fill="${lit ? '#116638' : '#103B24'}"/>
      <path d="M368 75 Q383 84 398 75" fill="none" stroke="${lit ? '#FFE066' : '#7B6F4C'}" stroke-width="2"/>
      <path d="M362 104 Q383 114 404 104" fill="none" stroke="${lit ? '#FF6B6B' : '#6A4444'}" stroke-width="2"/>
      <path d="M355 132 Q383 142 411 132" fill="none" stroke="${lit ? '#FFE066' : '#7B6F4C'}" stroke-width="2"/>
      <polygon class="${starCls}" points="383,32 386,40 395,40 388,45 390,53 383,48 376,53 378,45 371,40 380,40" fill="${starFill}"/>
      <circle class="${ornamentCls}" cx="375" cy="72" r="3" fill="#FF595E" color="#FF595E"/>
      <circle class="${ornamentCls} delay-1" cx="391" cy="74" r="3" fill="#FFD166" color="#FFD166"/>
      <circle class="${ornamentCls} delay-2" cx="370" cy="98" r="3.4" fill="#4CC9F0" color="#4CC9F0"/>
      <circle class="${ornamentCls}" cx="384" cy="94" r="3.4" fill="#FFD166" color="#FFD166"/>
      <circle class="${ornamentCls} delay-1" cx="397" cy="100" r="3.4" fill="#FF595E" color="#FF595E"/>
      <circle class="${ornamentCls} delay-2" cx="364" cy="126" r="3.6" fill="#FFD166" color="#FFD166"/>
      <circle class="${ornamentCls}" cx="381" cy="124" r="3.6" fill="#FF595E" color="#FF595E"/>
      <circle class="${ornamentCls} delay-1" cx="396" cy="127" r="3.6" fill="#4CC9F0" color="#4CC9F0"/>
      <circle class="${ornamentCls} delay-2" cx="406" cy="133" r="3" fill="#7DFFB3" color="#7DFFB3"/>
      <!-- Gifts -->
      <rect x="357" y="143" width="12" height="13" fill="#E0403E"/>
      <rect x="362" y="143" width="3" height="13" fill="#FFE066"/>
      <rect x="395" y="142" width="14" height="14" fill="#3B82F6"/>
      <rect x="400" y="142" width="3" height="14" fill="#FFF"/>
    </svg>`;
  }

  // Office Christmas Lights (3 distinct styles)
  function officeLightsSvg(styleIdx, lit) {
    const colorsSets = [
      ['#FF595E', '#FFD166', '#34D399', '#60A5FA'],
      ['#FFE066', '#FFF3B0', '#FF9F1C', '#FFE066'],
      ['#FF6B9D', '#7DFFB3', '#4CC9F0', '#FFE066']
    ];
    const palette = colorsSets[styleIdx % 3];
    const bulbs = [];
    for (let i = 0; i < 14; i++) {
      const x = 18 + i * 26;
      const y = 12 + Math.sin(i * 0.9) * 4.5;
      const c = lit ? palette[i % palette.length] : '#5A6E7C';
      const delay = i % 3 === 1 ? 'delay-1' : i % 3 === 2 ? 'delay-2' : '';
      bulbs.push(`<circle class="${lit ? 'tree-ornament ' + delay : ''}" cx="${x}" cy="${y}" r="3.8" fill="${c}" color="${c}"/>`);
    }
    return `<svg viewBox="0 0 380 68" preserveAspectRatio="none">
      <path d="M0 9 Q38 19 76 11 T152 11 T228 11 T304 11 T380 9" fill="none" stroke="${lit ? '#1E3A2F' : '#334155'}" stroke-width="2.2"/>
      ${bulbs.join('')}
      ${lit ? `<rect x="0" y="0" width="380" height="68" fill="rgba(255, 224, 130, 0.12)"/>` : ''}
    </svg>`;
  }

  // Office Christmas Party
  function officePartySvg(lit) {
    return `<svg viewBox="0 0 380 68" preserveAspectRatio="none">
      ${lit ? `<rect x="0" y="0" width="380" height="68" fill="rgba(255, 190, 120, 0.18)"/>` : ''}
      <path d="M0 8 L32 19 L64 8 L96 19 L128 8 L160 19 L192 8 L224 19 L256 8 L288 19 L320 8 L352 19 L380 8" fill="none" stroke="${lit ? '#F6D365' : '#64748B'}" stroke-width="2"/>
      <polygon points="72,22 58,46 86,46" fill="${lit ? '#22A85A' : '#1E4D32'}"/>
      <polygon points="72,32 54,58 90,58" fill="${lit ? '#1A8C4A' : '#163D27'}"/>
      <circle class="${lit ? 'tree-ornament' : ''}" cx="72" cy="20" r="3.2" fill="${lit ? '#FFE066' : '#7A6E45'}" color="#FFE066"/>
      ${lit ? `
        <g class="party-confetti">
          <circle cx="110" cy="22" r="2.4" fill="#FFE066"/>
          <circle cx="146" cy="18" r="2.4" fill="#FF595E"/>
          <circle cx="192" cy="25" r="2.4" fill="#4CC9F0"/>
          <circle cx="244" cy="19" r="2.4" fill="#7DFFB3"/>
          <circle cx="290" cy="24" r="2.4" fill="#FF6B9D"/>
        </g>
      ` : ''}
    </svg>`;
  }

  // Tenant Pop-up Avatars
  function avatarSvg(type) {
    if (type === 'server') {
      return `<svg viewBox="0 0 40 40">
        <rect width="40" height="40" fill="#DBEAFE"/>
        <circle cx="20" cy="19" r="8" fill="#F4C7A1"/>
        <path d="M11 17 Q20 6 29 17 Z" fill="#2563EB"/>
        <rect x="15" y="17" width="4" height="2.5" rx="1" fill="#1E293B"/>
        <rect x="21" y="17" width="4" height="2.5" rx="1" fill="#1E293B"/>
        <path d="M17 23 Q20 25 23 23" fill="none" stroke="#7C2D12" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="11" y="27" width="18" height="14" rx="5" fill="#1D4ED8"/>
      </svg>`;
    }
    if (type === 'fitout') {
      return `<svg viewBox="0 0 40 40">
        <rect width="40" height="40" fill="#FEF3C7"/>
        <circle cx="20" cy="20" r="8" fill="#EAC096"/>
        <path d="M10 17 Q20 4 30 17 Z" fill="#F59E0B"/>
        <rect x="9" y="16" width="22" height="3" rx="1.5" fill="#D97706"/>
        <circle cx="17" cy="20" r="1.4" fill="#1E293B"/>
        <circle cx="23" cy="20" r="1.4" fill="#1E293B"/>
        <path d="M17 24 Q20 26 23 24" fill="none" stroke="#7C2D12" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="11" y="28" width="18" height="14" rx="5" fill="#FACC15"/>
      </svg>`;
    }
    if (type === 'computer') {
      return `<svg viewBox="0 0 40 40">
        <rect width="40" height="40" fill="#EDE9FE"/>
        <circle cx="20" cy="19" r="8" fill="#F1C29B"/>
        <path d="M12 16 Q20 7 28 16 Z" fill="#334155"/>
        <circle cx="17" cy="19" r="1.4" fill="#1E293B"/>
        <circle cx="23" cy="19" r="1.4" fill="#1E293B"/>
        <path d="M17 23 Q20 25 23 23" fill="none" stroke="#7C2D12" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="11" y="27" width="18" height="14" rx="5" fill="#7C3AED"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 40 40">
      <rect width="40" height="40" fill="#FEE2E2"/>
      <circle cx="20" cy="21" r="8" fill="#F4C7A1"/>
      <polygon points="11,17 20,4 29,17" fill="#DC2626"/>
      <rect x="10" y="15" width="20" height="4" rx="2" fill="#FFF"/>
      <circle cx="20" cy="5" r="2.8" fill="#FFF"/>
      <circle cx="17" cy="21" r="1.4" fill="#1E293B"/>
      <circle cx="23" cy="21" r="1.4" fill="#1E293B"/>
      <path d="M16 25 Q20 28 24 25" fill="none" stroke="#991B1B" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="11" y="29" width="18" height="12" rx="5" fill="#16A34A"/>
    </svg>`;
  }

  window.GameArt = {
    getSkylineSvg,
    getParkForegroundSvg,
    getOfficeInteriorSvg,
    getMallInteriorSvg,
    getSceneSvg(triggerType, variantIndex, lit = false) {
      if (triggerType === 'xmas_tree') return mallTreeSvg(lit);
      if (triggerType === 'xmas_lights') return officeLightsSvg(variantIndex || 0, lit);
      if (triggerType === 'xmas_party') return officePartySvg(lit);
      const list = SCENE_SVGS[triggerType] || SCENE_SVGS.computer;
      return list[variantIndex % list.length];
    },
    getAvatarSvg(triggerType) {
      if (triggerType.startsWith('xmas_')) return avatarSvg('xmas');
      return avatarSvg(triggerType);
    }
  };
})();
