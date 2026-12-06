/* =========================================================
   QUEEN CHAPTER 24 · Thúy Hà — interactions
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     CONFIG — chỉnh ở đây
     ========================================================= */

  // Nhạc: bỏ file mp3 vào assets/music/ rồi khai báo ở đây (có thể thêm nhiều bài).
  // Nếu không tìm thấy file nào, trang tự phát giai điệu hộp nhạc dự phòng.
  const TRACKS = [
    { src: "assets/music/song.mp3", title: "A Thousand Years", artist: "Christina Perri" }
  ];

  // LƯU BÚT: để trống = lời chúc chỉ lưu trên máy người viết.
  // Dán link Google Apps Script (xem README + file guestbook-google-apps-script.gs)
  // để mọi người cùng gửi và cùng thấy lời chúc của nhau.
  const GUESTBOOK_URL = "";

  // Kích thước ảnh (để giữ chỗ khi ảnh đang tải)
  const DIMS = {"family/01":[956,1276],"family/02":[956,1276],"family/03":[1050,1400],"family/04":[1050,1400],"family/05":[956,1276],"family/06":[956,1276],"family/07":[1050,1400],"family/08":[1050,1400],"growth/01":[1400,836],"growth/02":[1400,908],"growth/03":[1400,933],"growth/04":[933,1400],"growth/05":[1050,1400],"growth/06":[1080,1362],"growth/07":[1400,1050],"growth/08":[1050,1400],"growth/09":[1400,933],"growth/10":[1050,1400],"growth/11":[1050,1400],"growth/12":[1050,1400],"growth/13":[1400,933],"growth/14":[1050,1400],"growth/15":[1050,1400],"growth/16":[932,1400],"growth/17":[864,1159],"growth/18":[1050,1400],"love/01":[932,1400],"love/02":[932,1400],"love/03":[1085,1373],"love/04":[933,1400],"love/05":[801,620],"love/06":[1050,1400],"love/07":[1050,1400],"love/08":[1050,1400],"love/09":[1050,1400],"love/10":[1050,1400],"love/11":[1050,1400],"love/12":[1050,1400],"love/13":[1050,1400],"love/14":[1050,1400],"love/15":[1050,1400],"love/16":[1050,1400],"love/17":[1050,1400],"love/18":[1050,1400],"love/19":[1050,1400],"love/20":[1050,1400]};

  const ALBUMS = {
    growth: {
      title: "Hành trình trong năm nay",
      sub: "NỖ LỰC HƠN · TỎA SÁNG HƠN",
      items: [
        ["10", "Gió núi chiều hôm ấy"], ["12", "Pink & green"], ["01", "Sinh nhật VTVLive tuổi 14"],
        ["02", "Cả team cùng thả tim"], ["03", "Một đêm diễn thật vui"], ["04", "Ba cô gái váy trắng"],
        ["07", "Hội chị em trong gương"], ["06", "Lẩu cùng các chị em"], ["05", "Một tối đi ăn cưới"],
        ["08", "Đêm đi chơi cùng hội bạn"], ["09", "Xe ơi, lên đường thôi"], ["11", "Ngồi ngắm phố lên đèn"],
        ["13", "Bạn thân là để chọc nhau"], ["14", "Gương ơi gương"], ["15", "Nắng hè và chiếc váy nâu"],
        ["16", "Good things take time"], ["17", "Một chút cá tính"], ["18", "Selfie trong thang máy"]
      ]
    },
    love: {
      title: "Hành trình với tình yêu",
      sub: "YÊU SÂU HƠN · TRƯỞNG THÀNH HƠN",
      items: [
        ["01", "Chúng mình"], ["02", "Ngoéo tay nhé"], ["03", "Non nước một ngày hè"], ["04", "Tay trong tay"],
        ["05", "Trái tim mùa đông"], ["06", "Tựa vai"], ["07", "Hai đứa ngốc"], ["08", "Gió sông"],
        ["09", "Phố cổ về đêm"], ["10", "Góc nghiêng"], ["11", "Ai nhìn ai đấy?"], ["12", "Trốn sau tóc"],
        ["13", "Bến thuyền"], ["14", "Ô trong mưa"], ["15", "Một ngày dạo chơi"], ["16", "Bờ hồ chiều"],
        ["17", "Gương tròn"], ["18", "Mái chùa lên đèn"], ["19", "Bờ sông sỏi"], ["20", "Trái tim nhỏ"]
      ]
    },
    family: {
      title: "Hành trình với gia đình",
      sub: "GẦN NHAU HƠN · TRÂN TRỌNG HƠN",
      items: [
        ["06", "Mẹ và con gái"], ["05", "Bên mẹ"], ["01", "Cả nhà mình"], ["02", "Bế bé xinh"],
        ["03", "Sinh nhật bé tròn 1 tuổi"], ["04", "Áo dài và em bé"], ["07", "Dắt bé đi chơi"], ["08", "Những tối dạo phố"]
      ]
    }
  };

  const imgPath = key => "assets/img/" + key + ".jpg";

  /* =========================================================
     AMBIENT: sky sparkles + petals
     ========================================================= */
  function startSky(sel = "#sky", count = 70) {
    const cv = $(sel);
    if (!cv || reduceMotion) return;
    const ctx = cv.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W, H, stars = [], running = true;
    function size() {
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * W, y: Math.random() * H * (Math.random() < .7 ? .6 : 1),
        r: Math.random() < .15 ? 2.2 + Math.random() * 2 : .6 + Math.random() * 1.1,
        p: Math.random() * Math.PI * 2, s: .4 + Math.random() * 1.1
      }));
    }
    function sparkle(x, y, r, a) {
      ctx.globalAlpha = a; ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.4); ctx.quadraticCurveTo(x, y, x + r * 2.4, y);
      ctx.quadraticCurveTo(x, y, x, y + r * 2.4); ctx.quadraticCurveTo(x, y, x - r * 2.4, y);
      ctx.quadraticCurveTo(x, y, x, y - r * 2.4); ctx.fill();
    }
    function frame(t) {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        const a = .25 + .75 * (.5 + .5 * Math.sin(s.p + t / 1000 * s.s));
        const fade = 1 - Math.min(1, s.y / H) * .6;
        if (s.r > 2) sparkle(s.x, s.y, s.r, a * fade);
        else { ctx.globalAlpha = a * fade * .9; ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); }
      }
      requestAnimationFrame(frame);
    }
    size();
    window.addEventListener("resize", size);
    new IntersectionObserver(es => {
      const vis = es[0].isIntersecting;
      if (vis && !running) { running = true; requestAnimationFrame(frame); }
      if (!vis) running = false;
    }).observe(cv);
    requestAnimationFrame(frame);
  }

  function makePetals() {
    if (reduceMotion) return;
    const box = $(".petals");
    const n = window.innerWidth < 600 ? 9 : 14;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const sz = 8 + Math.random() * 9;
      p.style.cssText = "left:" + Math.random() * 100 + "vw;width:" + sz + "px;height:" + sz * 1.15 + "px;opacity:" +
        (.45 + Math.random() * .4).toFixed(2) + ";animation-duration:" + (13 + Math.random() * 12) + "s;animation-delay:" + (-Math.random() * 25) + "s";
      p.style.setProperty("--dx", (Math.random() * 140 - 70) + "px");
      box.appendChild(p);
    }
  }

  /* =========================================================
     MUSIC BOX (dự phòng khi chưa có file mp3) — giai điệu tự sáng tác
     ========================================================= */
  const MusicBox = (() => {
    let ctx, master, wet, timer, step = 0, nextTime = 0, playing = false;
    const EIGHTH = 60 / 76 / 2;
    const ARP = {
      F: [53, 60, 65, 69, 72, 69], CE: [52, 60, 64, 67, 72, 67], Dm: [50, 57, 62, 65, 69, 65],
      Bb: [46, 53, 58, 62, 65, 62], C: [48, 55, 60, 64, 67, 64]
    };
    const BARS = ["F", "CE", "Dm", "Bb", "F", "CE", "Bb", "C", "Dm", "Bb", "F", "C", "Dm", "Bb", "C", "F"];
    // [slot, midi, độ dài (slot)] — một bè melody đơn giản, 3/4
    const MEL = [
      [[0, 84, 2], [2, 81, 2], [4, 77, 2]], [[0, 79, 3], [3, 81, 1], [4, 84, 2]],
      [[0, 86, 4], [4, 84, 2]], [[0, 82, 2], [2, 81, 2], [4, 79, 2]],
      [[0, 81, 2], [2, 84, 2], [4, 89, 2]], [[0, 88, 3], [3, 86, 1], [4, 84, 2]],
      [[0, 86, 2], [2, 82, 2], [4, 79, 2]], [[0, 79, 4], [4, 84, 2]],
      [[0, 86, 2], [2, 89, 2], [4, 88, 2]], [[0, 86, 3], [3, 84, 1], [4, 82, 2]],
      [[0, 81, 2], [2, 84, 2], [4, 81, 2]], [[0, 79, 6]],
      [[0, 81, 2], [2, 86, 2], [4, 89, 2]], [[0, 91, 3], [3, 89, 1], [4, 86, 2]],
      [[0, 88, 2], [2, 84, 2], [4, 79, 2]], [[0, 77, 6]]
    ];
    function init() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain(); master.gain.value = 0;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 5200;
      master.connect(lp); lp.connect(ctx.destination);
      // reverb
      const len = ctx.sampleRate * 2.8, ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
      const conv = ctx.createConvolver(); conv.buffer = ir;
      wet = ctx.createGain(); wet.gain.value = .45;
      wet.connect(conv); conv.connect(master);
      // echo nhẹ
      const dl = ctx.createDelay(); dl.delayTime.value = EIGHTH * 3;
      const fb = ctx.createGain(); fb.gain.value = .22;
      wet.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(master);
    }
    function bell(midi, t, dur, vol) {
      const f = 440 * Math.pow(2, (midi - 69) / 12);
      const g = ctx.createGain();
      const end = t + Math.max(1.4, dur * 2.2);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + .008);
      g.gain.exponentialRampToValueAtTime(.0006, end);
      [[1, 1], [2, .22], [3.01, .06]].forEach(([m, a]) => {
        const o = ctx.createOscillator(), og = ctx.createGain();
        o.type = "sine"; o.frequency.value = f * m; og.gain.value = a;
        o.connect(og); og.connect(g); o.start(t); o.stop(end + .05);
      });
      g.connect(master); g.connect(wet);
    }
    function schedule() {
      while (nextTime < ctx.currentTime + .3) {
        const bar = Math.floor(step / 6) % 16, slot = step % 6;
        bell(ARP[BARS[bar]][slot], nextTime, 1, .055);
        MEL[bar].forEach(([s, m, d]) => { if (s === slot) bell(m, nextTime, d * EIGHTH, .13); });
        nextTime += EIGHTH; step++;
      }
    }
    return {
      play() {
        if (!ctx) init();
        ctx.resume();
        if (playing) return;
        playing = true;
        nextTime = ctx.currentTime + .12;
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(.32, ctx.currentTime + 1.5);
        schedule(); timer = setInterval(schedule, 60);
      },
      pause() {
        if (!ctx || !playing) return;
        playing = false; clearInterval(timer);
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + .6);
      },
      restart() { step = 0; if (playing) { this.pause(); setTimeout(() => this.play(), 650); } },
      get playing() { return playing; }
    };
  })();

  /* =========================================================
     PLAYER
     ========================================================= */
  const bgm = $("#bgm"), player = $("#player"), mascot = $("#mascot");
  let noteTimer = 0;
  let mode = "pending";          // pending | audio | synth
  let trackIdx = 0, wantPlay = false;

  function setInfo(title, artist) { $("#plTitle").textContent = title; $("#plArtist").textContent = artist; }
  function setPlayingUI(on) {
    player.classList.toggle("playing", on);
    $("#plPlay use").setAttribute("href", on ? "#i-pause" : "#i-play");
    mascot.classList.toggle("playing", on);
    clearInterval(noteTimer);
    if (on && !reduceMotion) { spawnNote(); noteTimer = setInterval(spawnNote, 900); }
  }
  function useSynth() {
    if (mode === "synth") return;
    mode = "synth";
    player.classList.add("synth");
    setInfo("Lullaby for the Queen", "Music box · Chapter 24");
    if (wantPlay) { MusicBox.play(); setPlayingUI(true); }
  }
  function loadTrack(i) {
    trackIdx = (i + TRACKS.length) % TRACKS.length;
    const t = TRACKS[trackIdx];
    bgm.src = t.src;
    bgm.loop = TRACKS.length === 1;
    setInfo(t.title, t.artist);
  }
  bgm.addEventListener("loadedmetadata", () => { if (mode === "pending") mode = "audio"; });
  bgm.addEventListener("error", () => {
    if (mode === "synth") return;
    // thử bài tiếp theo, hết bài thì dùng hộp nhạc
    if (trackIdx < TRACKS.length - 1 && mode !== "audio") loadTrack(trackIdx + 1);
    else useSynth();
  });
  bgm.addEventListener("timeupdate", () => {
    if (bgm.duration) $("#plBar").style.width = (bgm.currentTime / bgm.duration * 100) + "%";
  });
  bgm.addEventListener("ended", () => { if (TRACKS.length > 1) { loadTrack(trackIdx + 1); play(); } });

  function play() {
    wantPlay = true;
    if (mode === "synth") { MusicBox.play(); setPlayingUI(true); return; }
    bgm.volume = 0;
    bgm.play().then(() => {
      mode = "audio"; setPlayingUI(true);
      let v = 0; const fade = setInterval(() => { v = Math.min(.8, v + .05); bgm.volume = v; if (v >= .8) clearInterval(fade); }, 100);
    }).catch(() => useSynth());
  }
  function pause() {
    wantPlay = false;
    if (mode === "synth") MusicBox.pause(); else bgm.pause();
    setPlayingUI(false);
  }
  function isPlaying() { return mode === "synth" ? MusicBox.playing : !bgm.paused; }

  $("#plPlay").addEventListener("click", () => (isPlaying() ? pause() : play()));
  $("#plPrev").addEventListener("click", () => {
    if (mode === "synth") return MusicBox.restart();
    if (bgm.currentTime > 3 || TRACKS.length === 1) bgm.currentTime = 0;
    else { loadTrack(trackIdx - 1); if (wantPlay) play(); }
  });
  $("#plNext").addEventListener("click", () => {
    if (mode === "synth") return MusicBox.restart();
    if (TRACKS.length === 1) bgm.currentTime = 0;
    else { loadTrack(trackIdx + 1); if (wantPlay) play(); }
  });
  $("#plLike").addEventListener("click", e => {
    const btn = e.currentTarget, on = btn.classList.toggle("on");
    btn.querySelector("use").setAttribute("href", on ? "#i-heart-fill" : "#i-heart");
    if (!on) return;
    const r = btn.getBoundingClientRect();
    for (let i = 0; i < 7; i++) {
      const h = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      h.setAttribute("class", "float-heart");
      h.innerHTML = '<use href="#i-heart-fill"/>';
      h.style.left = r.left + r.width / 2 - 9 + "px"; h.style.top = r.top + "px";
      h.style.setProperty("--x", (Math.random() * 80 - 40) + "px");
      h.style.animationDelay = i * .08 + "s";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 2400);
    }
  });
  // tạm dừng khi chuyển tab, phát lại khi quay lại
  let resumeOnShow = false;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { resumeOnShow = isPlaying(); if (resumeOnShow) { mode === "synth" ? MusicBox.pause() : bgm.pause(); } }
    else if (resumeOnShow) { mode === "synth" ? MusicBox.play() : bgm.play().catch(() => {}); }
  });

  /* =========================================================
     GATE
     ========================================================= */
  const gate = $("#gate");
  startSky("#gateSky", 90);
  $("#gateBtn").addEventListener("click", () => {
    if (gate.classList.contains("opening")) return;
    play();                                   // cử chỉ chạm -> được phép phát nhạc
    const r = $("#gateBtn").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 34, 190);
    gate.classList.add("opening");
    setTimeout(() => {
      document.body.classList.remove("locked");
      $("#page").classList.add("entered");
      gate.classList.add("hide");
      setTimeout(observeReveals, 400);
      setTimeout(() => say("Mình là Bé Mùi — chạm vào mình để bật / tắt nhạc nha ♡", 5200), 2600);
    }, 1250);
    setTimeout(() => gate.remove(), 2700);
  });

  /* =========================================================
     REVEAL
     ========================================================= */
  let io;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(el => el.classList.add("in")); return; }
    io = io || new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: .14, rootMargin: "0px 0px -30px 0px" });
    $$(".reveal:not(.in)").forEach(el => io.observe(el));
  }

  /* =========================================================
     LẤP LÁNH: khi chạm + khi mở thiệp
     ========================================================= */
  const tapLayer = $("#tapLayer");
  function burst(x, y, n = 8, dist = 60) {
    if (reduceMotion) return;
    const cls = ["", "pink", "lav"];
    for (let i = 0; i < n; i++) {
      const s = document.createElement("i");
      s.className = "spark " + cls[i % 3];
      const a = Math.random() * Math.PI * 2, d = dist * (.4 + Math.random() * .6);
      s.style.left = x + "px"; s.style.top = y + "px";
      s.style.setProperty("--tx", Math.cos(a) * d + "px");
      s.style.setProperty("--ty", Math.sin(a) * d + "px");
      s.style.setProperty("--s", (.6 + Math.random() * .9).toFixed(2));
      s.style.animationDuration = (.7 + Math.random() * .6).toFixed(2) + "s";
      tapLayer.appendChild(s);
      setTimeout(() => s.remove(), 1400);
    }
  }
  document.addEventListener("pointerdown", e => {
    if (document.body.classList.contains("locked") || e.target.closest(".gb-form")) return;
    burst(e.clientX, e.clientY, 7, 46);
  });

  /* =========================================================
     PARALLAX nhẹ cho hoạ tiết khi cuộn
     ========================================================= */
  const parallaxEls = reduceMotion ? [] : $$("[data-speed]");
  let pxTick = false;
  function parallax() {
    pxTick = false;
    const vh = window.innerHeight;
    parallaxEls.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const off = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
      el.style.setProperty("--py", off.toFixed(1) + "px");
    });
  }
  window.addEventListener("scroll", () => { if (!pxTick) { pxTick = true; requestAnimationFrame(parallax); } }, { passive: true });
  parallax();

  /* =========================================================
     LINH VẬT: BÉ MÙI — bật / tắt nhạc
     ========================================================= */
  function spawnNote() {
    const n = document.createElement("span");
    n.className = "m-note";
    n.textContent = Math.random() < .5 ? "♪" : "♫";
    n.style.setProperty("--nx", (-30 - Math.random() * 40) + "px");
    n.style.setProperty("--nr", (Math.random() * 40 - 20) + "deg");
    $(".m-notes").appendChild(n);
    setTimeout(() => n.remove(), 2300);
  }
  let sayTimer = 0;
  function say(text, ms = 2600) {
    const b = $("#mBubble");
    b.textContent = text; b.classList.add("show");
    clearTimeout(sayTimer); sayTimer = setTimeout(() => b.classList.remove("show"), ms);
  }
  mascot.addEventListener("click", () => {
    if (isPlaying()) { pause(); say("Bé Mùi đi ngủ đây… z z"); }
    else { play(); setTimeout(() => say("♪ " + $("#plTitle").textContent + " — " + $("#plArtist").textContent), 300); }
  });

  /* =========================================================
     LƯU BÚT
     ========================================================= */
  const GB_KEY = "chapter24-guestbook";
  const ICONS = { heart: "i-heart-fill", crown: "i-crown", cake: "i-cake", flower: "i-flower", sparkle: "i-sparkle" };
  let gbItems = [];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function fmtTime(t) {
    const d = new Date(t); if (isNaN(d)) return "";
    const p = n => String(n).padStart(2, "0");
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear();
  }
  function gbLocal() { try { return JSON.parse(localStorage.getItem(GB_KEY) || "[]"); } catch (e) { return gbItems; } }
  function gbSaveLocal(list) { try { localStorage.setItem(GB_KEY, JSON.stringify(list)); } catch (e) {} }
  function renderGB(newFirst) {
    $("#gbCount").textContent = gbItems.length;
    const list = $("#gbList");
    if (!gbItems.length) { list.innerHTML = '<p class="gb-empty">Chưa có lời chúc nào — hãy là người đầu tiên chúc Hà nhé ♡</p>'; return; }
    list.innerHTML = gbItems.map((w, i) =>
      '<article class="gb-card' + (newFirst && i === 0 ? " new" : "") + '"><span class="gb-ic"><svg><use href="#' + (ICONS[w.icon] || "i-heart-fill") +
      '"/></svg></span><p class="gb-msg">' + esc(w.msg) + '</p><p class="gb-from">' + esc(w.name) + '</p><span class="gb-time">' + fmtTime(w.time) + "</span></article>"
    ).join("");
    if (newFirst) list.scrollTo({ left: 0, behavior: "smooth" });
  }
  async function loadGB() {
    if (GUESTBOOK_URL) {
      try {
        const r = await fetch(GUESTBOOK_URL);
        const data = await r.json();
        gbItems = Array.isArray(data) ? data : [];
      } catch (e) { gbItems = gbLocal(); }
    } else gbItems = gbLocal();
    renderGB(false);
  }
  $("#gbForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("#gbName").value.trim().slice(0, 40), msg = $("#gbMsg").value.trim().slice(0, 500);
    if (!name || !msg) return;
    const icon = ($("#gbForm input[name=icon]:checked") || {}).value || "heart";
    const item = { name, msg, icon, time: new Date().toISOString() };
    const btn = $(".gb-send"); btn.disabled = true;
    $("#gbStatus").textContent = "Đang gửi…";
    if (GUESTBOOK_URL) {
      try { await fetch(GUESTBOOK_URL, { method: "POST", body: JSON.stringify(item) }); }
      catch (err) { $("#gbStatus").textContent = "Chưa gửi được, thử lại sau nhé ♡"; btn.disabled = false; return; }
    } else {
      gbSaveLocal([item].concat(gbLocal()));
    }
    gbItems.unshift(item);
    renderGB(true);
    e.target.reset();
    $("#gbStatus").textContent = "Cảm ơn bạn đã gửi lời chúc đến Hà ♡";
    btn.disabled = false;
    const r = btn.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top, 22, 110);
    say("Cảm ơn bạn nhiều nha ♡", 2200);
  });
  loadGB();

  /* =========================================================
     OVERLAYS + nút Back của điện thoại
     ========================================================= */
  const stack = [];
  let ignorePop = false;
  function pushOverlay(name, closeFn) {
    stack.push({ name, closeFn });
    try { history.pushState({ ov: name }, ""); } catch (e) { /* file:// */ }
  }
  function popOverlay(name) {
    const i = stack.map(s => s.name).lastIndexOf(name);
    if (i < 0) return;
    stack.splice(i, 1);
    try { if (history.state && history.state.ov === name) { ignorePop = true; history.back(); } } catch (e) {}
  }
  window.addEventListener("popstate", () => {
    if (ignorePop) { ignorePop = false; return; }
    const top = stack.pop();
    if (top) top.closeFn(true);
  });

  /* ---------- album sheet ---------- */
  const sheet = $("#sheet"), sheetGrid = $("#sheetGrid");
  let curSet = "growth", sheetIO;
  function openSheet(key) {
    curSet = key;
    const al = ALBUMS[key];
    $("#sheetTitle").textContent = al.title + " ♡";
    $("#sheetSub").textContent = al.sub + " · " + al.items.length + " ẢNH";
    sheetGrid.innerHTML = al.items.map(([f, cap], i) => {
      const d = DIMS[key + "/" + f] || [3, 4];
      return '<figure class="s-item" data-i="' + i + '"><img src="' + imgPath(key + "/" + f) + '" alt="' + cap +
        '" width="' + d[0] + '" height="' + d[1] + '" loading="lazy" /><figcaption>' + cap + "</figcaption></figure>";
    }).join("");
    $(".sheet-body").scrollTop = 0;
    sheetIO && sheetIO.disconnect();
    sheetIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); sheetIO.unobserve(e.target); } }),
      { root: $(".sheet-body"), threshold: .08 });
    $$(".s-item", sheetGrid).forEach((el, i) => {
      el.style.transitionDelay = (i % 4) * .07 + "s";
      sheetIO.observe(el);
      el.addEventListener("click", () => openLightbox(i));
    });
    sheet.classList.add("open"); sheet.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    pushOverlay("sheet", closeSheet);
  }
  function closeSheet(fromPop) {
    sheet.classList.remove("open"); sheet.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (!fromPop) popOverlay("sheet");
  }
  $$(".j-card").forEach(c => c.addEventListener("click", () => openSheet(c.dataset.set)));
  $("#sheetBack").addEventListener("click", () => closeSheet());

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  let lbIdx = 0;
  function showLb(i) {
    const items = ALBUMS[curSet].items;
    lbIdx = (i + items.length) % items.length;
    const [f, cap] = items[lbIdx], src = imgPath(curSet + "/" + f);
    lbImg.style.opacity = 0;
    const pre = new Image();
    pre.onload = () => { lbImg.src = src; lbImg.alt = cap; lbImg.style.opacity = 1; };
    pre.src = src;
    $("#lbCap").textContent = cap;
    $("#lbCount").textContent = (lbIdx + 1) + " / " + items.length;
  }
  function openLightbox(i) { showLb(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); pushOverlay("lb", closeLightbox); }
  function closeLightbox(fromPop) { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); if (!fromPop) popOverlay("lb"); }
  $("#lbClose").addEventListener("click", () => closeLightbox());
  $("#lbPrev").addEventListener("click", e => { e.stopPropagation(); showLb(lbIdx - 1); });
  $("#lbNext").addEventListener("click", e => { e.stopPropagation(); showLb(lbIdx + 1); });
  lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
  swipe(lb, dx => showLb(lbIdx + (dx < 0 ? 1 : -1)), () => closeLightbox());

  function swipe(el, onX, onDown) {
    let x0 = null, y0 = null;
    el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) onX && onX(dx);
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onDown && onDown();
      x0 = y0 = null;
    });
  }

  /* ---------- thiệp nguyện ước 2027 ---------- */
  const wc = $("#wishcard");
  let wcTimers = [];
  function clearWc() { wcTimers.forEach(clearTimeout); wcTimers = []; }
  function openWishcard() {
    clearWc();
    wc.className = "wishcard";
    void wc.offsetWidth;
    wc.classList.add("open"); wc.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (!isPlaying()) play();
    pushOverlay("wishcard", closeWishcard);
  }
  function unsealWishcard() {
    if (!wc.classList.contains("open") || wc.classList.contains("opened")) return;
    wc.classList.add("opened");
    const sr = $("#envSeal").getBoundingClientRect();
    burst(sr.left + sr.width / 2, sr.top + sr.height / 2, 26, 150);
    wcTimers.push(setTimeout(() => wc.classList.add("rise"), 750));
    wcTimers.push(setTimeout(() => { wc.classList.add("full"); heartBurst(); $(".lc-scroll").scrollTop = 0; }, 1650));
  }
  function closeWishcard(fromPop) {
    clearWc();
    wc.classList.remove("open"); wc.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    wcTimers.push(setTimeout(() => { wc.className = "wishcard"; }, 800));
    if (fromPop !== true) popOverlay("wishcard");
  }
  function heartBurst() {
    if (reduceMotion) return;
    const cx = window.innerWidth / 2, cy = window.innerHeight * .3;
    for (let i = 0; i < 14; i++) {
      const h = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      h.setAttribute("class", "float-heart");
      h.innerHTML = '<use href="#i-heart-fill"/>';
      h.style.left = cx + (Math.random() * 220 - 110) + "px";
      h.style.top = cy + Math.random() * 120 + "px";
      h.style.setProperty("--x", (Math.random() * 120 - 60) + "px");
      h.style.animationDelay = (Math.random() * .6).toFixed(2) + "s";
      h.style.color = Math.random() < .5 ? "#ffc3dd" : "#e3d3ff";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 2600);
    }
  }
  $("#storyBtn").addEventListener("click", openWishcard);
  $("#envSeal").addEventListener("click", unsealWishcard);
  $("#envelope").addEventListener("click", e => { if (e.target !== $("#envSeal")) unsealWishcard(); });
  $("#wcClose").addEventListener("click", () => closeWishcard());
  $("#lcFold").addEventListener("click", () => closeWishcard());

  document.addEventListener("keydown", e => {
    if (wc.classList.contains("open")) {
      if (e.key === "Escape") closeWishcard();
      if (e.key === "Enter" || e.key === " ") unsealWishcard();
      return;
    }
    if (lb.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showLb(lbIdx + 1);
      if (e.key === "ArrowLeft") showLb(lbIdx - 1);
      return;
    }
    if (sheet.classList.contains("open") && e.key === "Escape") closeSheet();
  });

  /* =========================================================
     INIT
     ========================================================= */
  loadTrack(0);
  startSky();
  makePetals();
})();
