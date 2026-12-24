(() => {
  const WISHES = [
    "Wishing you warmth, genuine rest, good food, and peaceful moments with the people you care about—however you choose to spend this season.",
    "May your days ahead be lighter, your table be full, and your heart be at ease. Happy Holidays to you and yours!",
    "No matter how or what you celebrate, here's to cozy nights, good company, and a refreshing close to the year.",
    "Sending you good health, quiet joy, and plenty of reasons to smile this holiday season and into the new year.",
    "Take a breather, enjoy the good stuff, and soak in the season's warmth. Wishing you the very best!"
  ];

  let wishIndex = 0;
  let customMessageActive = false;
  let warmVibesCount = 0;

  const yearEl = document.getElementById("current-year");
  const nextYearLabelEl = document.getElementById("next-year-label");
  const messageEl = document.getElementById("greeting-message");
  const recipientBadgeEl = document.getElementById("recipient-badge");
  const senderSignatureEl = document.getElementById("sender-signature");
  const sparkStatusEl = document.getElementById("spark-status");

  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");

  const sendSparkBtn = document.getElementById("send-spark-btn");
  const nextWishBtn = document.getElementById("next-wish-btn");
  const toggleSnowBtn = document.getElementById("toggle-snow");

  const modal = document.getElementById("customizer-modal");
  const openModalBtn = document.getElementById("open-customizer");
  const closeModalBtn = document.getElementById("close-customizer");
  const resetBtn = document.getElementById("reset-customizer");
  const form = document.getElementById("customizer-form");
  const inputTo = document.getElementById("input-to");
  const inputFrom = document.getElementById("input-from");
  const inputMsg = document.getElementById("input-msg");
  const copyFeedback = document.getElementById("copy-feedback");

  // --- Year & Countdown to Next Year ---
  const now = new Date();
  const currentYear = now.getFullYear();
  const nextYear = currentYear + 1;
  yearEl.textContent = String(currentYear);
  nextYearLabelEl.textContent = String(nextYear);

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    const current = new Date();
    const target = new Date(current.getFullYear() + 1, 0, 1, 0, 0, 0);
    const diff = Math.max(0, target.getTime() - current.getTime());

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMins.textContent = pad(mins);
    cdSecs.textContent = pad(secs);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // --- Personalization via URL Parameters ---
  function applyPersonalization({ to, from, msg }) {
    const cleanTo = (to || "").trim();
    const cleanFrom = (from || "").trim();
    const cleanMsg = (msg || "").trim();

    if (cleanTo) {
      recipientBadgeEl.textContent = `For ${cleanTo}`;
      recipientBadgeEl.classList.remove("hidden");
      document.title = `Happy Holidays, ${cleanTo}!`;
    } else {
      recipientBadgeEl.classList.add("hidden");
      document.title = "Happy Holidays";
    }

    if (cleanFrom) {
      senderSignatureEl.textContent = `— Warmly, ${cleanFrom}`;
      senderSignatureEl.classList.remove("hidden");
    } else {
      senderSignatureEl.classList.add("hidden");
    }

    if (cleanMsg) {
      customMessageActive = true;
      messageEl.textContent = cleanMsg;
    } else {
      customMessageActive = false;
      messageEl.textContent = WISHES[wishIndex];
    }
  }

  function loadFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const data = {
      to: params.get("to") || "",
      from: params.get("from") || "",
      msg: params.get("msg") || ""
    };
    inputTo.value = data.to;
    inputFrom.value = data.from;
    inputMsg.value = data.msg;
    applyPersonalization(data);
  }

  loadFromUrl();

  // --- Cycle Inclusive Holiday Messages ---
  nextWishBtn.addEventListener("click", () => {
    wishIndex = (wishIndex + 1) % WISHES.length;
    customMessageActive = false;
    messageEl.classList.add("fading");
    setTimeout(() => {
      messageEl.textContent = WISHES[wishIndex];
      messageEl.classList.remove("fading");
    }, 180);
  });

  // --- Warm Vibes Spark Burst ---
  function spawnSparks(originX, originY) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const symbols = ["✦", "✧", "✨", "★"];
    const colors = ["#fde68a", "#f5b942", "#fffbeb", "#99f6e4"];

    for (let i = 0; i < 14; i++) {
      const el = document.createElement("span");
      el.className = "spark-burst";
      el.textContent = symbols[i % symbols.length];
      el.style.left = `${originX}px`;
      el.style.top = `${originY}px`;
      el.style.color = colors[i % colors.length];

      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
      const dist = 48 + Math.random() * 88;
      el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      el.style.setProperty("--dy", `${Math.sin(angle) * dist - 28}px`);

      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1200);
    }
  }

  sendSparkBtn.addEventListener("click", (e) => {
    warmVibesCount += 1;
    const rect = sendSparkBtn.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    spawnSparks(x, y);

    sparkStatusEl.textContent =
      warmVibesCount === 1
        ? "Warm holiday vibes sent! ✨"
        : `${warmVibesCount} bursts of warm holiday vibes sent ✨`;
  });

  // --- Modal Controls ---
  function openModal() {
    copyFeedback.textContent = "";
    modal.classList.remove("hidden");
    inputTo.focus();
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  openModalBtn.addEventListener("click", openModal);
  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const to = inputTo.value.trim();
    const from = inputFrom.value.trim();
    const msg = inputMsg.value.trim();

    applyPersonalization({ to, from, msg });

    const url = new URL(window.location.href);
    url.search = "";
    if (to) url.searchParams.set("to", to);
    if (from) url.searchParams.set("from", from);
    if (msg) url.searchParams.set("msg", msg);

    window.history.replaceState({}, "", url.toString());

    try {
      await navigator.clipboard.writeText(url.toString());
      copyFeedback.textContent = "Applied! Shareable link copied to your clipboard.";
    } catch {
      copyFeedback.textContent = "Applied! Copy the link from your browser's address bar.";
    }
  });

  resetBtn.addEventListener("click", () => {
    inputTo.value = "";
    inputFrom.value = "";
    inputMsg.value = "";
    applyPersonalization({ to: "", from: "", msg: "" });
    const url = new URL(window.location.href);
    url.search = "";
    window.history.replaceState({}, "", url.toString());
    copyFeedback.textContent = "Card reset to default.";
  });

  // --- Gentle Snowfall Canvas ---
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let snowEnabled = !prefersReducedMotion;
  let flakes = [];
  let animId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(85, Math.max(32, Math.floor(window.innerWidth / 18)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.1 + 0.7,
      vy: Math.random() * 0.65 + 0.25,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.55 + 0.2
    }));
  }

  function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!snowEnabled) return;

    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 235, ${f.alpha})`;
      ctx.fill();

      f.y += f.vy;
      f.x += f.vx + Math.sin(f.y * 0.01) * 0.2;

      if (f.y > canvas.height + 6) {
        f.y = -6;
        f.x = Math.random() * canvas.width;
      }
      if (f.x > canvas.width + 6) f.x = -6;
      if (f.x < -6) f.x = canvas.width + 6;
    }

    animId = requestAnimationFrame(drawSnow);
  }

  function updateSnowToggleUI() {
    toggleSnowBtn.setAttribute("aria-pressed", String(snowEnabled));
    toggleSnowBtn.querySelector(".btn-label").textContent = snowEnabled ? "Snow On" : "Snow Off";
  }

  toggleSnowBtn.addEventListener("click", () => {
    snowEnabled = !snowEnabled;
    updateSnowToggleUI();
    if (snowEnabled) {
      if (!animId) drawSnow();
    } else {
      if (animId) cancelAnimationFrame(animId);
      animId = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  });

  resizeCanvas();
  updateSnowToggleUI();
  if (snowEnabled) drawSnow();

  window.addEventListener("resize", () => {
    resizeCanvas();
  });
})();
