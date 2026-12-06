/* =========================================================
   Chapter 24 · Thúy Hà — interactions
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- CONFIG ---------- */
  // Sinh nhật tuổi 24: 00:00 ngày 18/05/2027 (giờ Việt Nam, UTC+7)
  const BIRTHDAY = new Date("2027-05-18T00:00:00+07:00");

  // Kích thước ảnh (giữ chỗ khi ảnh đang tải)
  const DIMS = {"family/01":[956,1276],"family/02":[956,1276],"family/03":[1050,1400],"family/04":[1050,1400],"family/05":[956,1276],"family/06":[956,1276],"family/07":[1050,1400],"family/08":[1050,1400],"growth/01":[1400,836],"growth/02":[1400,908],"growth/03":[1400,933],"growth/04":[933,1400],"growth/05":[1050,1400],"growth/06":[1080,1362],"growth/07":[1400,1050],"growth/08":[1050,1400],"growth/09":[1400,933],"growth/10":[1050,1400],"growth/11":[1050,1400],"growth/12":[1050,1400],"growth/13":[1400,933],"growth/14":[1050,1400],"growth/15":[1050,1400],"growth/16":[932,1400],"growth/17":[864,1159],"growth/18":[1050,1400],"love/01":[932,1400],"love/02":[932,1400],"love/03":[1085,1373],"love/04":[933,1400],"love/05":[801,620],"love/06":[1050,1400],"love/07":[1050,1400],"love/08":[1050,1400],"love/09":[1050,1400],"love/10":[1050,1400],"love/11":[1050,1400],"love/12":[1050,1400],"love/13":[1050,1400],"love/14":[1050,1400],"love/15":[1050,1400],"love/16":[1050,1400],"love/17":[1050,1400],"love/18":[1050,1400],"love/19":[1050,1400],"love/20":[1050,1400]};

  const ALBUMS = {
    growth: {
      caption: "Tuổi trẻ rực rỡ — công việc, bạn bè và những chuyến đi.",
      items: [
        ["01", "Sinh nhật VTVLive tuổi 14"], ["02", "Cả team cùng thả tim"], ["03", "Một đêm diễn thật vui"],
        ["04", "Ba cô gái váy trắng"], ["05", "Một tối đi ăn cưới"], ["06", "Lẩu cùng các chị em"],
        ["07", "Hội chị em trong gương"], ["08", "Đêm đi chơi cùng hội bạn"], ["09", "Xe ơi, lên đường thôi"],
        ["10", "Gió núi chiều hôm ấy"], ["11", "Ngồi ngắm phố lên đèn"], ["12", "Pink & green"],
        ["13", "Bạn thân là để chọc nhau"], ["14", "Gương ơi gương"], ["15", "Nắng hè và chiếc váy nâu"],
        ["16", "Good things take time"], ["17", "Một chút cá tính"], ["18", "Selfie trong thang máy"]
      ]
    },
    family: {
      caption: "Gia đình — nơi nàng luôn là công chúa nhỏ.",
      items: [
        ["01", "Cả nhà mình"], ["02", "Bế bé xinh"], ["03", "Sinh nhật bé tròn 1 tuổi"], ["04", "Áo dài và em bé"],
        ["05", "Bên mẹ"], ["06", "Mẹ và con gái"], ["07", "Dắt bé đi chơi"], ["08", "Những tối dạo phố"]
      ]
    },
    love: {
      caption: "Với anh yêu — những ngày bình thường mà ngọt ngào.",
      items: [
        ["01", "Chúng mình"], ["02", "Ngoéo tay nhé"], ["03", "Non nước một ngày hè"], ["04", "Tay trong tay"],
        ["05", "Trái tim mùa đông"], ["06", "Tựa vai"], ["07", "Hai đứa ngốc"], ["08", "Gió sông"],
        ["09", "Phố cổ về đêm"], ["10", "Góc nghiêng"], ["11", "Ai nhìn ai đấy?"], ["12", "Trốn sau tóc"],
        ["13", "Bến thuyền"], ["14", "Ô trong mưa"], ["15", "Một ngày dạo chơi"], ["16", "Bờ hồ chiều"],
        ["17", "Gương tròn"], ["18", "Mái chùa lên đèn"], ["19", "Bờ sông sỏi"], ["20", "Trái tim nhỏ"]
      ]
    }
  };

  /* ---------- PETALS ---------- */
  function makePetals() {
    if (reduceMotion) return;
    const box = $(".petals");
    const n = window.innerWidth < 600 ? 10 : 16;
    const colors = ["#f3c1ca", "#eeaab8", "#f7d6da", "#e7cf9f", "#f0b7c2"];
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const size = 10 + Math.random() * 12;
      p.style.left = Math.random() * 100 + "vw";
      p.style.width = p.style.height = size + "px";
      p.style.color = colors[i % colors.length];
      p.style.opacity = (0.45 + Math.random() * 0.4).toFixed(2);
      p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      p.style.animationDuration = 14 + Math.random() * 12 + "s";
      p.style.animationDelay = -Math.random() * 24 + "s";
      p.innerHTML = '<svg style="animation-duration:' + (3 + Math.random() * 3).toFixed(1) + 's"><use href="#petal"/></svg>';
      box.appendChild(p);
    }
  }

  /* ---------- OPENER + MUSIC ---------- */
  const bgm = $("#bgm");
  const musicBtn = $("#musicBtn");
  let musicAvailable = false;

  // Chỉ hiện nút nhạc nếu có file assets/music/song.mp3
  bgm.addEventListener("loadedmetadata", () => { musicAvailable = true; musicBtn.hidden = false; });
  bgm.addEventListener("error", () => { musicAvailable = false; musicBtn.hidden = true; });
  bgm.load();

  function playMusic() {
    if (!musicAvailable) return;
    bgm.volume = 0;
    bgm.play().then(() => {
      musicBtn.classList.add("playing");
      let v = 0;
      const fade = setInterval(() => { v = Math.min(0.6, v + 0.03); bgm.volume = v; if (v >= 0.6) clearInterval(fade); }, 120);
    }).catch(() => {});
  }
  musicBtn.addEventListener("click", () => {
    if (bgm.paused) playMusic();
    else { bgm.pause(); musicBtn.classList.remove("playing"); }
  });

  $("#openBtn").addEventListener("click", () => {
    $("#opener").classList.add("hide");
    document.body.classList.remove("locked");
    playMusic();
    setTimeout(observeReveals, 300);
  });

  /* ---------- REVEAL ON SCROLL ---------- */
  let io;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { $$(".reveal, .g-item").forEach(el => el.classList.add("in")); return; }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal:not(.in), .g-item:not(.in)").forEach(el => io.observe(el));
  }

  /* ---------- COUNTDOWN ---------- */
  function tick() {
    const diff = BIRTHDAY - new Date();
    if (diff <= 0) {
      $("#cdGrid").hidden = true;
      $("#cdDone").hidden = false;
      return;
    }
    const d = Math.floor(diff / 864e5);
    const h = Math.floor(diff / 36e5) % 24;
    const m = Math.floor(diff / 6e4) % 60;
    const s = Math.floor(diff / 1e3) % 60;
    $("#cdD").textContent = d;
    $("#cdH").textContent = String(h).padStart(2, "0");
    $("#cdM").textContent = String(m).padStart(2, "0");
    $("#cdS").textContent = String(s).padStart(2, "0");
    setTimeout(tick, 1000);
  }

  /* ---------- CALENDAR (05/2027) ---------- */
  function buildCalendar() {
    const grid = $("#calGrid");
    const dows = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
    let html = dows.map(d => '<div class="dow">' + d + "</div>").join("");
    const first = new Date(2027, 4, 1).getDay();          // 0 = CN
    const offset = (first + 6) % 7;                       // Monday-first
    for (let i = 0; i < offset; i++) html += "<div></div>";
    for (let day = 1; day <= 31; day++) {
      html += day === 18
        ? '<div class="day bday"><svg><use href="#crown"/></svg>18</div>'
        : '<div class="day">' + day + "</div>";
    }
    grid.innerHTML = html;
  }

  $("#icsBtn").addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Chapter24//ThuyHa//VI",
      "BEGIN:VEVENT",
      "UID:chapter24-thuyha-20270518",
      "DTSTAMP:20261201T000000Z",
      "DTSTART;VALUE=DATE:20270518",
      "DTEND;VALUE=DATE:20270519",
      "SUMMARY:Sinh nhật Thúy Hà · Chapter 24 👑",
      "DESCRIPTION:Happy Birthday Nguyễn Thúy Hà — The Queen Era.",
      "RRULE:FREQ=YEARLY",
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    a.download = "sinh-nhat-thuy-ha.ics";
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* ---------- ALBUM + LIGHTBOX ---------- */
  const gallery = $("#gallery");
  let current = "growth";
  let lbIndex = 0;

  function renderAlbum(key) {
    current = key;
    const album = ALBUMS[key];
    $("#albumCaption").textContent = album.caption;
    gallery.innerHTML = album.items.map(([file, cap], i) =>
      '<figure class="g-item" data-i="' + i + '"><img src="assets/img/' + key + "/" + file + '.jpg" alt="' + cap + '" width="' + (DIMS[key + "/" + file] || [3, 4])[0] + '" height="' + (DIMS[key + "/" + file] || [3, 4])[1] + '" loading="lazy" /></figure>'
    ).join("");
    $$(".g-item", gallery).forEach((el, i) => {
      el.style.transitionDelay = (i % 6) * 0.08 + "s";
      el.addEventListener("click", () => openLightbox(i));
    });
    observeReveals();
  }

  $$(".tab").forEach(t => t.addEventListener("click", () => {
    if (t.classList.contains("active")) return;
    $$(".tab").forEach(x => x.classList.remove("active"));
    t.classList.add("active");
    gallery.style.opacity = 0;
    setTimeout(() => { renderAlbum(t.dataset.set); gallery.style.opacity = 1; }, 350);
  }));
  gallery.style.transition = "opacity .35s ease";

  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  function showLb(i) {
    const items = ALBUMS[current].items;
    lbIndex = (i + items.length) % items.length;
    const [file, cap] = items[lbIndex];
    lbImg.style.opacity = 0;
    const src = "assets/img/" + current + "/" + file + ".jpg";
    const pre = new Image();
    pre.onload = () => { lbImg.src = src; lbImg.alt = cap; lbCap.textContent = cap; lbImg.style.opacity = 1; };
    pre.src = src;
  }
  function openLightbox(i) { showLb(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); }
  function closeLightbox() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); }
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", e => { e.stopPropagation(); showLb(lbIndex - 1); });
  $("#lbNext").addEventListener("click", e => { e.stopPropagation(); showLb(lbIndex + 1); });
  lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) showLb(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- WISHES (lưu trên trình duyệt) ---------- */
  const WISH_KEY = "chapter24-wishes";
  const seedWishes = [
    { name: "Hà của tuổi 23", msg: "Tuổi 24 nhớ sống thật dịu dàng với chính mình nhé. Đội vương miện lên nào, Queen!" }
  ];
  let memoryWishes = [];
  function loadWishes() {
    try { const raw = localStorage.getItem(WISH_KEY); return raw ? JSON.parse(raw) : []; }
    catch (e) { return memoryWishes; }
  }
  function saveWishes(list) {
    memoryWishes = list;
    try { localStorage.setItem(WISH_KEY, JSON.stringify(list)); } catch (e) { /* bộ nhớ tạm */ }
  }
  function esc(s) { return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  function renderWishes() {
    const all = loadWishes().concat(seedWishes);
    $("#wishCount").textContent = all.length;
    $("#wishList").innerHTML = all.map(w =>
      '<div class="wish-card"><div class="wish-avatar">' + esc(w.name.trim().charAt(0).toUpperCase() || "♥") +
      '</div><div><p class="wish-text">“' + esc(w.msg) + '”</p><p class="wish-name">' + esc(w.name) + "</p></div></div>"
    ).join("");
  }
  $("#wishForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#wishName").value.trim(), msg = $("#wishMsg").value.trim();
    if (!name || !msg) return;
    const list = loadWishes();
    list.unshift({ name, msg });
    saveWishes(list);
    renderWishes();
    e.target.reset();
  });

  /* ---------- BACK TO TOP ---------- */
  const topBtn = $("#topBtn");
  window.addEventListener("scroll", () => {
    topBtn.classList.toggle("show", window.scrollY > window.innerHeight * 0.9);
  }, { passive: true });
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- INIT ---------- */
  makePetals();
  buildCalendar();
  renderAlbum("growth");
  renderWishes();
  tick();
})();
