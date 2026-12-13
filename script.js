(() => {
  const NIKKAH_START = new Date("2026-12-20T11:30:00+05:30");
  const NIKKAH_END = new Date("2026-12-20T12:00:00+05:30");
  const TITLE = "Nikkah of Mohammed Shafeek M & Rahna A";
  const LOCATION = "Arafa Auditorium (Arafa Convention Centre), Vallakkadavu, Thiruvananthapuram, Kerala";
  const MAP_LINK = "https://maps.app.goo.gl/fnBMpexQDw3oXQe97";

  /* ---------- Opening gate ---------- */
  const gate = document.getElementById("gate");
  const openGate = () => {
    if (gate.classList.contains("open")) return;
    gate.classList.add("open");
    document.body.classList.remove("locked");
    burst();
    setTimeout(() => gate.classList.add("gone"), 2400);
  };
  gate.addEventListener("click", openGate);
  gate.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGate(); }
  });

  /* ---------- Gold sparkles ---------- */
  const canvas = document.getElementById("sparkles");
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W, H, dpr;
  const particles = [];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.width = innerWidth * dpr;
    H = canvas.height = innerHeight * dpr;
  };
  resize();
  addEventListener("resize", resize);

  const spawn = (x, y, burstMode) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = burstMode ? (Math.random() * 3 + 1) * dpr : 0;
    particles.push({
      x: x ?? Math.random() * W,
      y: y ?? H + 10,
      r: (Math.random() * 1.8 + 0.6) * dpr,
      vx: burstMode ? Math.cos(angle) * speed : (Math.random() - 0.5) * 0.25 * dpr,
      vy: burstMode ? Math.sin(angle) * speed : -(Math.random() * 0.5 + 0.2) * dpr,
      life: 0,
      max: burstMode ? 90 + Math.random() * 60 : 500 + Math.random() * 400,
      tw: Math.random() * Math.PI * 2,
    });
  };

  function burst() {
    if (reduced) return;
    for (let i = 0; i < 120; i++) spawn(W / 2, H / 2, true);
  }

  for (let i = 0; i < 35; i++) spawn(undefined, Math.random() * H);

  const loop = () => {
    ctx.clearRect(0, 0, W, H);
    if (!reduced && particles.length < 45 && Math.random() < 0.15) spawn();
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.995;
      p.tw += 0.05;
      const fade = Math.min(1, p.life / 30) * Math.max(0, 1 - p.life / p.max);
      const alpha = fade * (0.55 + 0.45 * Math.sin(p.tw));
      if (p.life > p.max || p.y < -10) { particles.splice(i, 1); continue; }
      ctx.beginPath();
      ctx.fillStyle = `rgba(234, 205, 140, ${alpha})`;
      ctx.shadowColor = "rgba(242, 192, 99, .8)";
      ctx.shadowBlur = 8 * dpr;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(loop);
  };
  if (!reduced) loop();

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Countdown ---------- */
  const els = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    mins: document.getElementById("cd-mins"),
    secs: document.getElementById("cd-secs"),
  };
  const msg = document.getElementById("timer-msg");
  const timer = document.getElementById("timer");
  const pad = (n) => String(n).padStart(2, "0");
  const set = (el, v) => {
    if (el.textContent !== v) {
      el.textContent = v;
      el.classList.remove("tick");
      void el.offsetWidth;
      el.classList.add("tick");
    }
  };

  const tick = () => {
    const now = new Date();
    if (now >= NIKKAH_END) {
      timer.style.display = "none";
      msg.innerHTML = "<em>Alhamdulillah</em><br>The Nikkah has been solemnised. Jazakumullahu khairan for your duas.";
      return false;
    }
    if (now >= NIKKAH_START) {
      timer.style.display = "none";
      msg.innerHTML = "<em>Alhamdulillah</em><br>The Nikkah is taking place right now.";
      return true;
    }
    let diff = Math.floor((NIKKAH_START - now) / 1000);
    const d = Math.floor(diff / 86400); diff -= d * 86400;
    const h = Math.floor(diff / 3600); diff -= h * 3600;
    const m = Math.floor(diff / 60);
    const s = diff - m * 60;
    set(els.days, pad(d));
    set(els.hours, pad(h));
    set(els.mins, pad(m));
    set(els.secs, pad(s));
    return true;
  };
  tick();
  const interval = setInterval(() => { if (!tick()) clearInterval(interval); }, 1000);

  /* ---------- Calendar ---------- */
  const toUTC = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const details = `In sha Allah, join us for the Nikkah of Mohammed Shafeek M & Rahna A.\nVenue: ${LOCATION}\nMap: ${MAP_LINK}`;

  document.getElementById("gcal").href =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(TITLE)}` +
    `&dates=${toUTC(NIKKAH_START)}/${toUTC(NIKKAH_END)}` +
    `&details=${encodeURIComponent(details)}` +
    `&location=${encodeURIComponent(LOCATION)}`;

  document.getElementById("ics").addEventListener("click", () => {
    const esc = (s) => s.replace(/[,;\\]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Shafeek & Rahna//Nikkah//EN",
      "BEGIN:VEVENT",
      `UID:nikkah-shafeek-rahna-20261220@invite`,
      `DTSTAMP:${toUTC(new Date())}`,
      `DTSTART:${toUTC(NIKKAH_START)}`,
      `DTEND:${toUTC(NIKKAH_END)}`,
      `SUMMARY:${esc(TITLE)}`,
      `DESCRIPTION:${esc(details)}`,
      `LOCATION:${esc(LOCATION)}`,
      "BEGIN:VALARM",
      "TRIGGER:-PT3H",
      "ACTION:DISPLAY",
      "DESCRIPTION:Nikkah of Shafeek & Rahna today",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "Shafeek-Rahna-Nikkah.ics" });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  /* ---------- Share ---------- */
  document.getElementById("share").addEventListener("click", async () => {
    const url = location.href.split("#")[0];
    const text = "Assalamu Alaikum! You're warmly invited to the Nikkah of Shafeek & Rahna — Sunday, 20 December 2026, 11:30 AM at Arafa Auditorium, Vallakadavu.";
    if (navigator.share) {
      try { await navigator.share({ title: TITLE, text, url }); } catch (_) { /* dismissed */ }
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + "\n" + url)}`, "_blank", "noopener");
    }
  });
})();
