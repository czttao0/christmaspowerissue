// Grand Green Osaka — Christmas Power Rush
(function () {
  const GAME_DURATION = 60; // seconds
  const PATIENCE_TIME = 12; // seconds before request expires (0 marks)
  const MAX_REQUESTS_PER_PORTION = 2;

  const PORTIONS = ['mall', 'office5', 'office6', 'office7', 'office8'];

  // 4 phases:
  // 0–10s: Warm Up
  // 10–30s: Speed Up 1 (20s)
  // 30–45s: Speed Up 2 (15s)
  // 45–60s: Final Stage (15s, resumes phase 1 speed + spawns 5 Christmas triggers)
  const PHASES = [
    { id: 1, name: 'WARM UP', start: 0, end: 10, spawnInterval: 3.1, tempo: 1.0 },
    { id: 2, name: 'SPEED UP!', start: 10, end: 30, spawnInterval: 2.15, tempo: 1.18 },
    { id: 3, name: 'TURBO RUSH!', start: 30, end: 45, spawnInterval: 1.45, tempo: 1.35 },
    { id: 4, name: 'CHRISTMAS FINALE', start: 45, end: 60, spawnInterval: 3.1, tempo: 1.08 }
  ];

  const EARLY_TRIGGERS = [
    { type: 'server', label: 'Server Room' },
    { type: 'fitout', label: 'Office Fit-Out' },
    { type: 'computer', label: 'More PCs' }
  ];

  // Final stage: exactly 1 special Christmas trigger per portion
  const FINALE_TRIGGERS = [
    { portion: 'mall', type: 'xmas_tree', label: 'Xmas Tree!' },
    { portion: 'office5', type: 'xmas_lights', variant: 0, label: 'Xmas Lights' },
    { portion: 'office6', type: 'xmas_lights', variant: 1, label: 'Xmas Lights' },
    { portion: 'office7', type: 'xmas_lights', variant: 2, label: 'Xmas Lights' },
    { portion: 'office8', type: 'xmas_party', variant: 0, label: 'Xmas Party!' }
  ];

  // DOM refs
  const buildingEl = document.getElementById('building');
  const timerValueEl = document.getElementById('timer-value');
  const scoreValueEl = document.getElementById('score-value');
  const phaseBadgeEl = document.getElementById('phase-badge');
  const phaseFillEl = document.getElementById('phase-progress-fill');
  const muteBtn = document.getElementById('mute-btn');
  const muteIcon = document.getElementById('mute-icon');
  const fxLayer = document.getElementById('fx-layer');
  const startOverlay = document.getElementById('start-overlay');
  const endOverlay = document.getElementById('end-overlay');
  const startBtn = document.getElementById('start-btn');
  const replayBtn = document.getElementById('replay-btn');
  const shareIgBtn = document.getElementById('share-ig-btn');
  const shareToast = document.getElementById('share-toast');
  const dragGhost = document.getElementById('drag-ghost');
  const dragGhostText = document.getElementById('drag-ghost-text');
  const endScoreEl = document.getElementById('end-score-value');
  const statFulfilledEl = document.getElementById('stat-fulfilled');
  const statMissedEl = document.getElementById('stat-missed');
  const statAvgEl = document.getElementById('stat-avg');
  const powerCards = Array.from(document.querySelectorAll('.power-card'));

  const portionEls = {};
  PORTIONS.forEach((id) => {
    const root = document.querySelector(`.floor-portion[data-portion="${id}"]`);
    portionEls[id] = {
      root,
      sceneSlot: root.querySelector('[data-scene-slot]'),
      decoSlot: root.querySelector('[data-deco-slot]'),
      requestsSlot: root.querySelector('[data-requests-slot]')
    };
  });

  // Game state
  let state = null;
  let rafId = null;
  let lastFrameTs = 0;
  let nextReqId = 1;

  // Drag state
  let dragState = {
    active: false,
    pointerId: null,
    power: 0,
    cardEl: null,
    hoveredPortion: null
  };

  // Init decorative snow, Osaka skyline, Umekita Park, detailed interiors, animated people & string lights
  function initAtmosphere() {
    const skylineLayer = document.getElementById('skyline-layer');
    if (skylineLayer && window.GameArt.getSkylineSvg) {
      skylineLayer.innerHTML = window.GameArt.getSkylineSvg();
    }

    const parkLayer = document.getElementById('park-foreground');
    if (parkLayer && window.GameArt.getParkForegroundSvg) {
      parkLayer.innerHTML = window.GameArt.getParkForegroundSvg();
    }

    // Populate distinct office interiors (5F-8F) & 4-floor mall cutaway (1F-4F)
    ['office5', 'office6', 'office7', 'office8'].forEach((id) => {
      const slot = document.querySelector(`[data-interior-slot="${id}"]`);
      if (slot) slot.innerHTML = window.GameArt.getOfficeInteriorSvg(id);
    });
    const mallSlot = document.querySelector('[data-interior-slot="mall"]');
    if (mallSlot) mallSlot.innerHTML = window.GameArt.getMallInteriorSvg();

    // Spawn animated office workers walking on each office floor
    const officeShirts = ['#F2C49B', '#A60311', '#F2F2F2', '#73020C'];
    ['office5', 'office6', 'office7', 'office8'].forEach((id, fi) => {
      const wLayer = document.querySelector(`[data-walkers-slot="${id}"]`);
      if (!wLayer) return;
      wLayer.innerHTML = '';
      for (let i = 0; i < 3; i++) {
        const w = document.createElement('div');
        w.className = 'walker';
        w.style.left = `${14 + i * 26}%`;
        w.style.setProperty('--shirt', officeShirts[(fi * 2 + i) % officeShirts.length]);
        w.style.setProperty('--walk-dist', `${42 + ((fi + i) % 3) * 26}px`);
        w.style.animationDuration = `${4.5 + ((fi + i) % 3) * 1.8}s`;
        w.style.animationDelay = `${-i * 2.1 - fi * 0.7}s`;
        w.innerHTML = '<span class="walker-head"></span><span class="walker-body"></span><span class="walker-legs"></span>';
        wLayer.appendChild(w);
      }
    });

    // Spawn animated shoppers moving along all 4 mall levels
    const mallWLayer = document.querySelector('[data-walkers-slot="mall"]');
    if (mallWLayer) {
      mallWLayer.innerHTML = '';
      const mallColors = ['#A60311', '#F2C49B', '#73020C', '#F2F2F2'];
      const floorBottomPct = ['3%', '28%', '53%', '78%']; // 1F, 2F, 3F, 4F
      floorBottomPct.forEach((bottomPct, fIdx) => {
        for (let i = 0; i < 2; i++) {
          const w = document.createElement('div');
          w.className = 'walker';
          w.style.bottom = bottomPct;
          w.style.left = i === 0 ? '6%' : '68%';
          w.style.setProperty('--shirt', mallColors[(fIdx * 2 + i) % mallColors.length]);
          w.style.setProperty('--walk-dist', i === 0 ? '58px' : '-56px');
          w.style.animationDuration = `${4.2 + (fIdx % 3) * 1.4}s`;
          w.style.animationDelay = `${-(fIdx * 1.3 + i * 2.2)}s`;
          w.innerHTML = '<span class="walker-head"></span><span class="walker-body"></span><span class="walker-legs"></span>';
          mallWLayer.appendChild(w);
        }
      });

      // Add shoppers riding up & down the zigzag central escalators (1F→2F, 2F→3F, 3F→4F)
      const escRoutes = [
        { x0: '37%', y0: '3%', x1: '60%', y1: '28%', color: '#F2C49B', dur: '5.5s', delay: '0s' },
        { x0: '60%', y0: '28%', x1: '37%', y1: '53%', color: '#F2F2F2', dur: '5.8s', delay: '-2.2s' },
        { x0: '37%', y0: '53%', x1: '60%', y1: '78%', color: '#A60311', dur: '5.4s', delay: '-1.1s' },
        { x0: '60%', y0: '78%', x1: '37%', y1: '53%', color: '#73020C', dur: '6.2s', delay: '-3.0s' }
      ];
      escRoutes.forEach((r) => {
        const rider = document.createElement('div');
        rider.className = 'esc-rider';
        rider.style.setProperty('--esc-x0', r.x0);
        rider.style.setProperty('--esc-y0', r.y0);
        rider.style.setProperty('--esc-x1', r.x1);
        rider.style.setProperty('--esc-y1', r.y1);
        rider.style.setProperty('--shirt', r.color);
        rider.style.animationDuration = r.dur;
        rider.style.animationDelay = r.delay;
        rider.innerHTML = '<span class="walker-head"></span><span class="walker-body"></span><span class="walker-legs"></span>';
        mallWLayer.appendChild(rider);
      });
    }

    const snowLayer = document.getElementById('snow-layer');
    snowLayer.innerHTML = '';
    for (let i = 0; i < 34; i++) {
      const flake = document.createElement('span');
      flake.className = 'snowflake';
      const size = 2.5 + Math.random() * 4;
      flake.style.width = `${size}px`;
      flake.style.height = `${size}px`;
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.setProperty('--drift', `${(Math.random() - 0.5) * 46}px`);
      flake.style.animationDuration = `${6 + Math.random() * 7}s`;
      flake.style.animationDelay = `${-Math.random() * 12}s`;
      snowLayer.appendChild(flake);
    }

    const bulbColors = ['#A60311', '#F2C49B', '#F2F2F2', '#73020C', '#F2C49B'];
    ['roof-lights', 'louver-lights'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.innerHTML = '';
      for (let i = 0; i < 18; i++) {
        const b = document.createElement('span');
        b.className = 'bulb';
        b.style.setProperty('--bulb-color', bulbColors[i % bulbColors.length]);
        el.appendChild(b);
      }
    });
  }

  function resetState() {
    state = {
      running: false,
      ended: false,
      elapsed: 0,
      score: 0,
      fulfilled: 0,
      missed: 0,
      currentPhase: 1,
      spawnCooldown: 0.7,
      finaleQueue: FINALE_TRIGGERS.map((t) => ({ ...t })),
      finaleSpawnTimer: 0.6,
      requests: {}, // portionId -> Array<Request>
      litXmas: {}, // portionId -> { type, variant }
      cooldowns: {
        5: { remaining: 0, max: 3 },
        8: { remaining: 0, max: 5 },
        10: { remaining: 0, max: 7 }
      }
    };

    PORTIONS.forEach((id) => {
      state.requests[id] = [];
      portionEls[id].requestsSlot.innerHTML = '';
      portionEls[id].sceneSlot.innerHTML = '';
      portionEls[id].decoSlot.innerHTML = '';
      portionEls[id].root.classList.remove('drag-over', 'drag-reject', 'flash-ok');
    });

    buildingEl.classList.remove('finale');
    document.getElementById('roof-lights').classList.remove('lit');
    document.getElementById('louver-lights').classList.remove('lit');
    fxLayer.innerHTML = '';

    // Show Mall Christmas tree unlit from the start so the building feels festive
    portionEls.mall.decoSlot.innerHTML = window.GameArt.getSceneSvg('xmas_tree', 0, false);

    updateHud();
    updatePowerCards();
  }

  function getPhase(elapsed) {
    for (const p of PHASES) {
      if (elapsed >= p.start && elapsed < p.end) return p;
    }
    return PHASES[PHASES.length - 1];
  }

  function startGame() {
    resetState();
    state.running = true;
    startOverlay.classList.add('hidden');
    endOverlay.classList.add('hidden');
    window.GameAudio.ensureContext();
    window.GameAudio.setTempoScale(1.0);
    window.GameAudio.startMusic();

    // Immediate opening request so player acts right away
    spawnRandomRequest();
    lastFrameTs = performance.now();
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
  }

  function endGame() {
    state.running = false;
    state.ended = true;
    if (rafId) cancelAnimationFrame(rafId);
    cancelDrag();

    // Clear remaining bubbles & illuminate the entire building for the finale!
    PORTIONS.forEach((id) => {
      state.requests[id] = [];
      portionEls[id].requestsSlot.innerHTML = '';
      portionEls[id].sceneSlot.innerHTML = '';
    });

    buildingEl.classList.add('finale');
    document.getElementById('roof-lights').classList.add('lit');
    document.getElementById('louver-lights').classList.add('lit');

    // Light up all 5 Christmas scenes
    FINALE_TRIGGERS.forEach((t) => {
      portionEls[t.portion].decoSlot.innerHTML = window.GameArt.getSceneSvg(t.type, t.variant || 0, true);
    });

    window.GameAudio.setTempoScale(1.06);
    window.GameAudio.playSfx('finale');

    // Populate end summary
    endScoreEl.textContent = String(state.score);
    statFulfilledEl.textContent = String(state.fulfilled);
    statMissedEl.textContent = String(state.missed);
    const avg = state.fulfilled > 0 ? (state.score / state.fulfilled).toFixed(1) : '0.0';
    statAvgEl.textContent = avg;

    if (shareToast) {
      shareToast.textContent = '';
      shareToast.classList.add('hidden');
    }

    setTimeout(() => {
      endOverlay.classList.remove('hidden');
    }, 350);
  }

  function showShareToast(msg) {
    if (!shareToast) return;
    shareToast.textContent = msg;
    shareToast.classList.remove('hidden');
    setTimeout(() => {
      if (shareToast.textContent === msg) shareToast.classList.add('hidden');
    }, 4500);
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function generateStoryBlob() {
    return new Promise((resolve) => {
      const W = 1080;
      const H = 1920;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // 1) #005A8B winter sky background
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#005A8B');
      sky.addColorStop(0.75, '#004A73');
      sky.addColorStop(1, '#062601');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // 2) Gentle snowfall
      for (let i = 0; i < 65; i++) {
        const sx = (i * 197 + 43) % W;
        const sy = (i * 313 + 71) % (H - 180);
        const sr = 2 + (i % 5);
        ctx.fillStyle = 'rgba(242, 242, 242, 0.55)';
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3) Subtle Osaka skyline silhouettes
      ctx.fillStyle = 'rgba(18, 52, 74, 0.85)';
      ctx.fillRect(0, 320, 190, 1600);
      ctx.fillRect(890, 220, 190, 1700);
      ctx.fillStyle = 'rgba(92, 108, 104, 0.55)';
      ctx.fillRect(620, 270, 240, 1650);

      // 4) Stylized Grand Green Osaka building silhouette behind card
      // Glass office tower (inset)
      ctx.fillStyle = '#123044';
      ctx.fillRect(150, 420, 780, 780);
      ctx.strokeStyle = 'rgba(165, 215, 245, 0.25)';
      ctx.lineWidth = 3;
      for (let gx = 220; gx < 910; gx += 78) {
        ctx.beginPath();
        ctx.moveTo(gx, 420);
        ctx.lineTo(gx, 1200);
        ctx.stroke();
      }
      for (let gy = 615; gy < 1200; gy += 195) {
        ctx.beginPath();
        ctx.moveTo(150, gy);
        ctx.lineTo(930, gy);
        ctx.stroke();
      }

      // Stepped terracotta podium (wider)
      ctx.fillStyle = '#D8A981';
      ctx.fillRect(90, 1200, 900, 560);
      ctx.fillStyle = '#73020C';
      ctx.fillRect(90, 1200, 900, 36);
      ctx.fillStyle = '#3B271B';
      ctx.fillRect(110, 1270, 860, 460);

      // Glowing Christmas string lights along roof & louver
      const bulbColors = ['#A60311', '#F2C49B', '#F2F2F2', '#73020C'];
      [420, 1200].forEach((by) => {
        const startX = by === 420 ? 165 : 105;
        const endX = by === 420 ? 915 : 975;
        for (let bx = startX, bi = 0; bx <= endX; bx += 44, bi++) {
          ctx.fillStyle = bulbColors[bi % bulbColors.length];
          ctx.beginPath();
          ctx.arc(bx, by, 10, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Green park lawn bottom strip
      ctx.fillStyle = '#3F6434';
      ctx.fillRect(0, 1740, W, 180);
      // Iconic curved white dome hint
      ctx.fillStyle = '#F2F2F2';
      ctx.beginPath();
      ctx.ellipse(260, 1760, 220, 68, 0, Math.PI, 0);
      ctx.fill();

      // 5) Centered frosted burgundy result card (matches game ending!)
      const cardX = 115;
      const cardY = 500;
      const cardW = 850;
      const cardH = 920;
      drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
      ctx.fillStyle = 'rgba(115, 2, 12, 0.72)';
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#F2C49B';
      ctx.stroke();

      ctx.textAlign = 'center';

      // Top badge
      ctx.fillStyle = '#F2C49B';
      ctx.font = 'bold 34px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('🎄  MERRY CHRISTMAS GAME  🎄', W / 2, cardY + 96);

      // Heading
      ctx.fillStyle = '#F2F2F2';
      ctx.font = '900 72px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Wishing you a', W / 2, cardY + 195);
      ctx.fillText('Merry Christmas!', W / 2, cardY + 280);

      // Dashboard subtitle
      ctx.fillStyle = '#F2C49B';
      ctx.font = 'bold 32px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('OSAKA POWER ISSUE DASHBOARD', W / 2, cardY + 356);

      // Total score box
      drawRoundedRect(ctx, cardX + 75, cardY + 398, cardW - 150, 230, 32);
      ctx.fillStyle = 'rgba(6, 38, 1, 0.56)';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(242, 196, 155, 0.5)';
      ctx.stroke();

      ctx.fillStyle = '#F2F2F2';
      ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('TOTAL SCORE', W / 2, cardY + 462);

      ctx.fillStyle = '#F2C49B';
      ctx.font = '900 132px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText(String(state.score), W / 2, cardY + 592);

      // 3 stat pills
      const avg = state.fulfilled > 0 ? (state.score / state.fulfilled).toFixed(1) : '0.0';
      const stats = [
        { num: String(state.fulfilled), lbl: 'Fulfilled' },
        { num: String(state.missed), lbl: 'Missed' },
        { num: avg, lbl: 'Avg Marks' }
      ];
      const pillW = 216;
      const gap = 26;
      const startPX = cardX + (cardW - (pillW * 3 + gap * 2)) / 2;
      stats.forEach((s, i) => {
        const px = startPX + i * (pillW + gap);
        drawRoundedRect(ctx, px, cardY + 662, pillW, 138, 22);
        ctx.fillStyle = 'rgba(6, 38, 1, 0.52)';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(242, 196, 155, 0.35)';
        ctx.stroke();
        ctx.fillStyle = '#F2F2F2';
        ctx.font = '900 54px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(s.num, px + pillW / 2, cardY + 732);
        ctx.fillStyle = '#F2C49B';
        ctx.font = 'bold 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillText(s.lbl, px + pillW / 2, cardY + 774);
      });

      // Footer
      ctx.fillStyle = 'rgba(242, 242, 242, 0.85)';
      ctx.font = 'bold 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      ctx.fillText('Christmas Osaka Power Issue · Grand Green Osaka', W / 2, cardY + 868);

      canvas.toBlob((blob) => resolve(blob), 'image/png');
    });
  }

  async function shareToInstagram() {
    if (!shareIgBtn) return;
    const origText = shareIgBtn.textContent;
    shareIgBtn.disabled = true;
    shareIgBtn.textContent = 'Preparing Story…';
    try {
      const blob = await generateStoryBlob();
      if (!blob) throw new Error('Could not generate image');
      const file = new File([blob], 'christmas-osaka-score.png', { type: 'image/png' });

      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Christmas Osaka Power Issue',
          text: `Wishing you a Merry Christmas! I scored ${state.score} pts on Christmas Osaka Power Issue!`
        });
        showShareToast('Shared! Pick Instagram to post your Story.');
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'christmas-osaka-score.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        showShareToast('Image saved! Open Instagram to post your Story.');
      }
    } catch (err) {
      if (err && err.name !== 'AbortError') {
        showShareToast('Could not share — please try again.');
      }
    } finally {
      shareIgBtn.disabled = false;
      shareIgBtn.textContent = origText;
    }
  }

  function loop(ts) {
    if (!state.running) return;
    const dt = Math.min(0.1, (ts - lastFrameTs) / 1000);
    lastFrameTs = ts;

    state.elapsed += dt;
    if (state.elapsed >= GAME_DURATION) {
      state.elapsed = GAME_DURATION;
      updateHud();
      endGame();
      return;
    }

    const phase = getPhase(state.elapsed);
    if (phase.id !== state.currentPhase) {
      state.currentPhase = phase.id;
      window.GameAudio.setTempoScale(phase.tempo);
      if (phase.id === 4) {
        state.finaleSpawnTimer = 0.25;
      }
    }

    // Spawn logic
    if (phase.id < 4) {
      state.spawnCooldown -= dt;
      if (state.spawnCooldown <= 0) {
        spawnRandomRequest();
        // Slight jitter around phase interval
        state.spawnCooldown = phase.spawnInterval * (0.85 + Math.random() * 0.3);
      }
    } else {
      // Final 15s: spawn each of the 5 special Christmas triggers at relaxed Phase 1 pace
      if (state.finaleQueue.length > 0) {
        state.finaleSpawnTimer -= dt;
        if (state.finaleSpawnTimer <= 0) {
          spawnNextFinaleTrigger();
          state.finaleSpawnTimer = 1.9;
        }
      }
    }

    // Update power cooldowns
    [5, 8, 10].forEach((p) => {
      if (state.cooldowns[p].remaining > 0) {
        state.cooldowns[p].remaining = Math.max(0, state.cooldowns[p].remaining - dt);
      }
    });

    // Update active request patience timers
    PORTIONS.forEach((id) => {
      const list = state.requests[id];
      for (let i = list.length - 1; i >= 0; i--) {
        const req = list[i];
        req.elapsed += dt;
        const ratio = Math.max(0, 1 - req.elapsed / PATIENCE_TIME);
        if (req.timerFillEl) {
          req.timerFillEl.style.transform = `scaleX(${ratio})`;
          req.timerFillEl.style.background =
            ratio > 0.5 ? '#22A85A' : ratio > 0.25 ? '#F59E0B' : '#E0403E';
        }
        if (req.chipEl && ratio < 0.28) {
          req.chipEl.classList.add('urgent');
        }
        if (req.elapsed >= PATIENCE_TIME) {
          expireRequest(id, i);
        }
      }
    });

    updateHud();
    updatePowerCards();
    rafId = requestAnimationFrame(loop);
  }

  function spawnRandomRequest() {
    const eligible = PORTIONS.filter((id) => state.requests[id].length < MAX_REQUESTS_PER_PORTION);
    if (eligible.length === 0) return;

    // Prefer empty portions so the building stays lively
    const empty = eligible.filter((id) => state.requests[id].length === 0);
    const pool = empty.length > 0 ? empty : eligible;
    const portionId = pool[Math.floor(Math.random() * pool.length)];

    const trigger = EARLY_TRIGGERS[Math.floor(Math.random() * EARLY_TRIGGERS.length)];
    const variant = Math.floor(Math.random() * 3); // 3 variations per trigger!
    const kva = 1 + Math.floor(Math.random() * 10); // 1 to 10 kVA

    addRequest(portionId, {
      id: nextReqId++,
      type: trigger.type,
      label: trigger.label,
      variant,
      kva,
      elapsed: 0,
      isXmas: false
    });
  }

  function spawnNextFinaleTrigger() {
    // Pick next queued Christmas trigger whose portion has room
    const idx = state.finaleQueue.findIndex(
      (t) => state.requests[t.portion].length < MAX_REQUESTS_PER_PORTION
    );
    if (idx === -1) return;
    const t = state.finaleQueue.splice(idx, 1)[0];
    const kva = t.portion === 'mall' ? 8 + Math.floor(Math.random() * 3) : 4 + Math.floor(Math.random() * 7);

    // Show unlit Christmas decoration on that floor right away
    portionEls[t.portion].decoSlot.innerHTML = window.GameArt.getSceneSvg(t.type, t.variant || 0, false);

    addRequest(t.portion, {
      id: nextReqId++,
      type: t.type,
      label: t.label,
      variant: t.variant || 0,
      kva,
      elapsed: 0,
      isXmas: true
    });
  }

  function addRequest(portionId, req) {
    const slot = portionEls[portionId].requestsSlot;

    // Update interior graphic variation for this floor (keep unlit/lit mall tree visible)
    if (!req.isXmas) {
      portionEls[portionId].sceneSlot.innerHTML = window.GameArt.getSceneSvg(req.type, req.variant, false);
    } else if (portionId !== 'mall') {
      portionEls[portionId].sceneSlot.innerHTML = '';
    }

    const chip = document.createElement('div');
    chip.className = `request-chip${req.isXmas ? ' xmas-request' : ''}`;
    chip.dataset.reqId = String(req.id);
    chip.innerHTML = `
      <div class="tenant-avatar">${window.GameArt.getAvatarSvg(req.type)}</div>
      <div class="req-meta">
        <span class="req-kva">${req.kva} kVA</span>
        <span class="req-label">${req.label}</span>
      </div>
      <div class="req-timer-bar"><div class="req-timer-fill"></div></div>
    `;

    req.chipEl = chip;
    req.timerFillEl = chip.querySelector('.req-timer-fill');
    slot.appendChild(chip);
    state.requests[portionId].push(req);
    window.GameAudio.playSfx('pop');
  }

  function expireRequest(portionId, index) {
    const [req] = state.requests[portionId].splice(index, 1);
    if (req && req.chipEl) req.chipEl.remove();
    state.missed += 1;
    window.GameAudio.playSfx('timeout');
    spawnFloatingText(portionEls[portionId].root, 'Missed! 0 pts', 'warn');

    if (state.requests[portionId].length === 0 && !req.isXmas) {
      portionEls[portionId].sceneSlot.innerHTML = '';
    }
  }

  function calculateMarks(elapsed) {
    // Max 10 marks if answered quickly (~<=1.5s), smoothly drops to 1 near timeout
    const remainingRatio = Math.max(0, 1 - elapsed / PATIENCE_TIME);
    return Math.max(1, Math.min(10, Math.round(1 + remainingRatio * 9.5)));
  }

  function handleDrop(portionId, power) {
    if (!state.running) return;
    if (state.cooldowns[power].remaining > 0) return;

    const list = state.requests[portionId];
    const pRoot = portionEls[portionId].root;
    if (!list || list.length === 0) {
      flashReject(pRoot, 'No request!');
      return;
    }

    // Find all requests that this power unit can satisfy (power >= req.kva)
    const satisfiable = list
      .map((req, idx) => ({ req, idx }))
      .filter(({ req }) => power >= req.kva);

    if (satisfiable.length === 0) {
      // Dropped unit is too small -> bounce back with warning
      flashReject(pRoot, `Need ≥ ${Math.min(...list.map((r) => r.kva))} kVA`);
      window.GameAudio.playSfx('reject');
      return;
    }

    // Pick the best match: prefer Christmas request, then highest kVA (smartest use), then most urgent
    satisfiable.sort((a, b) => {
      if (a.req.isXmas !== b.req.isXmas) return a.req.isXmas ? -1 : 1;
      if (b.req.kva !== a.req.kva) return b.req.kva - a.req.kva;
      return b.req.elapsed - a.req.elapsed;
    });

    const { req, idx } = satisfiable[0];
    list.splice(idx, 1);
    if (req.chipEl) req.chipEl.remove();

    const marks = calculateMarks(req.elapsed);
    state.score += marks;
    state.fulfilled += 1;

    // Start cooldown for used power unit
    state.cooldowns[power].remaining = state.cooldowns[power].max;

    // Visual & audio celebration
    pRoot.classList.remove('flash-ok');
    void pRoot.offsetWidth;
    pRoot.classList.add('flash-ok');

    if (req.isXmas) {
      state.litXmas[portionId] = { type: req.type, variant: req.variant };
      portionEls[portionId].decoSlot.innerHTML = window.GameArt.getSceneSvg(req.type, req.variant, true);
      window.GameAudio.playSfx('xmas');
      spawnFloatingText(pRoot, `🎄 +${marks}`, 'xmas');
    } else {
      window.GameAudio.playSfx('success');
      spawnFloatingText(pRoot, `+${marks} pts`, '');
      if (list.length === 0) {
        portionEls[portionId].sceneSlot.innerHTML = '';
      }
    }

    updateHud();
    updatePowerCards();
  }

  function flashReject(pRoot, msg) {
    pRoot.classList.remove('drag-reject');
    void pRoot.offsetWidth;
    pRoot.classList.add('drag-reject');
    setTimeout(() => pRoot.classList.remove('drag-reject'), 360);
    spawnFloatingText(pRoot, msg, 'warn');
  }

  function spawnFloatingText(targetEl, text, variant) {
    const stageRect = fxLayer.getBoundingClientRect();
    const rect = targetEl.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = `float-score${variant ? ' ' + variant : ''}`;
    el.textContent = text;
    el.style.left = `${rect.left - stageRect.left + rect.width * 0.5}px`;
    el.style.top = `${rect.top - stageRect.top + rect.height * 0.48}px`;
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 920);
  }

  function updateHud() {
    const remaining = Math.max(0, Math.ceil(GAME_DURATION - state.elapsed));
    timerValueEl.textContent = `${remaining}s`;
    scoreValueEl.textContent = String(state.score);

    const phase = getPhase(state.elapsed);
    if (phaseBadgeEl) {
      phaseBadgeEl.textContent = phase.name;
      phaseBadgeEl.className = `phase-badge phase-${phase.id}`;
    }
    phaseFillEl.style.width = `${Math.min(100, (state.elapsed / GAME_DURATION) * 100)}%`;
  }

  function updatePowerCards() {
    powerCards.forEach((card) => {
      const p = Number(card.dataset.power);
      const cd = state.cooldowns[p];
      const overlay = card.querySelector('.power-cooldown-overlay');
      const timerText = card.querySelector('.power-cd-timer');

      if (cd.remaining > 0) {
        const pct = (cd.remaining / cd.max) * 100;
        card.classList.add('cooling');
        overlay.style.height = `${pct}%`;
        timerText.textContent = `${cd.remaining.toFixed(1)}s`;
      } else {
        card.classList.remove('cooling');
        overlay.style.height = '0%';
        timerText.textContent = '';
      }
    });
  }

  // Pointer-based Drag & Drop (mouse + touch)
  function findPortionAt(clientX, clientY) {
    for (const id of PORTIONS) {
      const rect = portionEls[id].root.getBoundingClientRect();
      if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
        return id;
      }
    }
    return null;
  }

  function setHoveredPortion(id) {
    if (dragState.hoveredPortion === id) return;
    if (dragState.hoveredPortion) {
      portionEls[dragState.hoveredPortion].root.classList.remove('drag-over');
    }
    dragState.hoveredPortion = id;
    if (id) {
      portionEls[id].root.classList.add('drag-over');
    }
  }

  function cancelDrag() {
    if (dragState.cardEl) dragState.cardEl.classList.remove('dragging');
    setHoveredPortion(null);
    dragGhost.classList.add('hidden');
    dragState = {
      active: false,
      pointerId: null,
      power: 0,
      cardEl: null,
      hoveredPortion: null
    };
  }

  powerCards.forEach((card) => {
    card.addEventListener('pointerdown', (e) => {
      if (!state || !state.running) return;
      const power = Number(card.dataset.power);
      if (state.cooldowns[power].remaining > 0) {
        window.GameAudio.playSfx('reject');
        return;
      }
      e.preventDefault();
      card.setPointerCapture(e.pointerId);

      dragState.active = true;
      dragState.pointerId = e.pointerId;
      dragState.power = power;
      dragState.cardEl = card;
      card.classList.add('dragging');

      dragGhostText.textContent = `${power} kVA`;
      dragGhost.style.left = `${e.clientX}px`;
      dragGhost.style.top = `${e.clientY}px`;
      dragGhost.classList.remove('hidden');

      window.GameAudio.playSfx('pickup');
      setHoveredPortion(findPortionAt(e.clientX, e.clientY));
    });

    card.addEventListener('pointermove', (e) => {
      if (!dragState.active || e.pointerId !== dragState.pointerId) return;
      e.preventDefault();
      dragGhost.style.left = `${e.clientX}px`;
      dragGhost.style.top = `${e.clientY}px`;
      setHoveredPortion(findPortionAt(e.clientX, e.clientY));
    });

    const endHandler = (e) => {
      if (!dragState.active || e.pointerId !== dragState.pointerId) return;
      e.preventDefault();
      const target = findPortionAt(e.clientX, e.clientY);
      const power = dragState.power;
      cancelDrag();
      if (target) {
        handleDrop(target, power);
      }
    };

    card.addEventListener('pointerup', endHandler);
    card.addEventListener('pointercancel', () => cancelDrag());
  });

  // Buttons
  startBtn.addEventListener('click', startGame);
  replayBtn.addEventListener('click', startGame);
  if (shareIgBtn) shareIgBtn.addEventListener('click', shareToInstagram);
  muteBtn.addEventListener('click', () => {
    const muted = window.GameAudio.toggleMute();
    muteIcon.textContent = muted ? '🔇' : '🔊';
  });

  // Boot
  initAtmosphere();
  resetState();
})();
