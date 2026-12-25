(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const icons = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
    github:
      '<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.02 1.76 2.7 1.25 3.36.95.1-.75.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.25.45-2.28 1.18-3.08-.12-.3-.51-1.46.12-3.04 0 0 .96-.31 3.16 1.17a11 11 0 0 1 5.76 0c2.2-1.48 3.16-1.17 3.16-1.17.63 1.58.24 2.74.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.16c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .8Z"/>',
    linkedin:
      '<rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" stroke="none"/><path stroke="white" stroke-width="2.4" d="M7 10.5V18m4.4-7.5V18m0-4a3 3 0 1 1 6 0v4"/><circle fill="white" stroke="none" cx="7" cy="6.8" r="1.45"/>',
    search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5q0-2-2-2H5Q3 3 3 5v8q0 2 2 2"/>',
    phone:
      '<path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4c0 4-18-1-18-15q0-2 1-2Z"/>',
    menu: '<path d="M3 7h18M3 16h18"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    pause: '<path stroke-width="3" d="M9 6v12m6-12v12"/>',
    play: '<path d="m8 5 11 7-11 7Z"/>',
  };
  const icon = (name) =>
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    icons[name] +
    "</svg>";
  $$("[data-icon]").forEach((el) =>
    el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)),
  );

  // Animated point mesh. A shared surface is sampled in depth, creating folds and interference.
  const canvas = $("#field"),
    ctx = canvas.getContext("2d"),
    motion = $("#motion");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let width,
    height,
    gradient,
    paused = reduced.matches,
    visible = true,
    frame = 0,
    last = 0,
    time = 0;
  let mx = -900,
    my = -900,
    tx = -900,
    ty = -900;
  let depth = 0,
    progress = 0;
  const sky = $("#atmosphere");
  let seed = 9541;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const stars = Array.from({ length: 580 }, () => [
    rand(),
    rand(),
    rand(),
    rand() * 6.28,
  ]);
  const mist = Array.from({ length: 3700 }, () => [
    rand(),
    rand(),
    (rand() - 0.5) * rand(),
    rand(),
  ]);
  function size() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const d = Math.min(devicePixelRatio || 1, 1.7);
    canvas.width = width * d;
    canvas.height = height * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    gradient = ctx.createLinearGradient(0, 0, width, 0);
    ["#0089ff", "#2962ff", "#6230fa", "#9429fc", "#eb21ae", "#ff5388"].forEach(
      (c, i) => gradient.addColorStop(i / 5, c),
    );
    draw();
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = gradient;
    const mobile = width < 680,
      amp = Math.min(height * 0.37, width * 0.29),
      t = time + depth * 1.8;
    const cols = Math.min(485, Math.ceil(width / 3.25)),
      rows = mobile ? 36 : 56;
    const Y = (u, v) => {
      const edge = Math.pow(Math.abs(2 * u - 1), 1.65);
      const a = u * 9.2 - 0.8 + t * 0.38;
      return (
        height *
          ((mobile ? 0.828 : 0.839) -
            0.265 * Math.sin(Math.min(1, depth) * 1.57) +
            0.134 * Math.sin(depth * 2)) +
        amp *
          (0.58 + 0.63 * edge) *
          (-0.85 * edge +
            (0.26 + 0.18 * edge) * Math.sin(a + v * 1.95) +
            0.165 * Math.sin(u * 16.4 - v * 3.65 - t * 0.44 + 0.5) +
            (v - 0.5) * (0.49 + 0.46 * Math.cos(7 * u + t * 0.54)) +
            0.055 * Math.sin(27 * u + v * 4 + t * 0.63))
      );
    };
    const repel = (x, y) => {
      const dx = x - mx,
        dy = y - my,
        dist = dx * dx + dy * dy;
      return dist < 23000 ? dy * 1.6 * (1 - dist / 23000) ** 3 : 0;
    };
    for (let i = 0; i < (mobile ? 160 : stars.length); i++) {
      const [u, v, r, p] = stars[i],
        x = u * width + Math.cos(t * 0.45 + p) * 11,
        y = v * height + Math.sin(t * 0.68 + p) * 12;
      ctx.globalAlpha =
        (0.24 + r * 0.62) *
        (0.84 + 0.16 * Math.sin(t + p)) *
        (u > 0.21 && u < 0.79 && v > 0.27 && v < 0.71 ? 0.26 : 1);
      const radius = 0.5 + 1.75 * r ** 4;
      ctx.beginPath();
      ctx.arc(x, y + repel(x, y), radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 0.7;
    for (let j = 0; j < rows; j++) {
      const v = j / (rows - 1);
      const r = 0.75 + v * 1.2;
      ctx.beginPath();
      for (let i = 0; i <= cols; i++) {
        const u = (i + 0.45 * Math.sin(v * 4 + t + (4 * i) / cols)) / cols;
        const x = u * width,
          y = Y(u, v);
        ctx.rect(x, y + repel(x, y), r, r);
      }
      ctx.globalAlpha = 0.27 + v * 0.49;
      ctx.fill();
      if (j % 3 === 0) {
        ctx.beginPath();
        for (let k = 0; k <= 150; k++) {
          const x = (k * width) / 150,
            y = Y(k / 150, v);
          ctx.lineTo(x, y + repel(x, y));
        }
        ctx.globalAlpha = 0.23;
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 0.38;
    ctx.beginPath();
    for (let i = 0; i < (mobile ? 1000 : mist.length); i++) {
      const [u, v, offset, r] = mist[i],
        x = u * width,
        y = Y(u, v) + offset * amp * 1.25;
      ctx.rect(x, y + repel(x, y), r * 1.9 + 0.5, r * 1.9 + 0.5);
    }
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  function tick(now) {
    if (paused || !visible) return;
    if (now - last > (depth > 1 ? 48 : 31)) {
      time += Math.min((now - last) * 0.001, 0.05);
      last = now;
      mx += (tx - mx) * 0.23;
      my += (ty - my) * 0.23;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function animate() {
    cancelAnimationFrame(frame);
    motion.innerHTML = icon(paused ? "play" : "pause");
    motion.title = paused ? "Play animation" : "Pause animation";
    motion.setAttribute("aria-label", motion.title);
    document.body.classList.toggle("paused", paused);
    if (!paused && visible) frame = requestAnimationFrame(tick);
  }
  motion.onclick = () => {
    paused = !paused;
    update();
    animate();
  };
  reduced.onchange = () => {
    paused = reduced.matches;
    update();
    animate();
  };
  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      tx = e.clientX;
      ty = e.clientY;
      if (mx < 0) {
        mx = tx;
        my = ty;
      }
    },
    { passive: true },
  );
  document.documentElement.onpointerleave = () => {
    tx = mx = -900;
  };
  new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    animate();
  }).observe(canvas);
  window.addEventListener("resize", size);
  size();
  animate();

  // Each record contains both the recruiter summary and the developer view.
  // Reveal each group once. Scrolling, focus and fragment navigation remain native.
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        reveal.unobserve(el);
        if (paused || reduced.matches || !el.animate) continue;
        const delay = Number(el.dataset.delay || 0);
        el.animate(
          [
            { opacity: 0, translate: "0 35px", scale: ".985" },
            { opacity: 1, translate: "0 0", scale: "1" },
          ],
          {
            duration: 620,
            delay,
            easing: "cubic-bezier(.16,1,.3,1)",
            fill: "backwards",
          },
        );
      }
    },
    { rootMargin: "0px 0px -2% 0px" },
  );
  $$(".sectionHead,.filters,.split > *,#contact .wrap").forEach((el) =>
    reveal.observe(el),
  );
  const work = [
    [
      "SnapSolver",
      "Generative AI",
      "Turn a handwritten math problem into a step-by-step explanation. I worked on the backend and API integration for this team capstone.",
      "Our team connected a drawing canvas to Gemini through an Express API and rendered the returned equations with MathJax.",
      ["React", "Express", "Gemini API"],
      "SnapSolver_FinalYearProject",
    ],
    [
      "CarbonX",
      "Data engineering",
      "Track carbon credits from issuance to trade, with company balances and an audit trail for each transaction.",
      "I modeled the trading workflow in MySQL, built reporting views and wrote a trigger that updates balances after a trade closes.",
      ["Python", "MySQL", "Streamlit"],
      "CarbonX-Carbon-Credit-Trading-Platform",
    ],
    [
      "HR Attrition Dashboard",
      "Data analytics",
      "Explore turnover across 1,470 employee records by department, role, tenure and salary.",
      "I cleaned the employee data in Power Query and wrote DAX measures for attrition, income and tenure with interactive slicers.",
      ["Power BI", "DAX", "Power Query"],
      "HR-Attrition-Analytics-Dashboard",
    ],
    [
      "Lunar Terrain Detection",
      "Machine learning",
      "Identify craters and boulders in lunar images to help teams review terrain for potential landing sites.",
      "For the ISRO hackathon, I used OpenCV and NumPy to detect and count lunar features and displayed annotated images in Streamlit.",
      ["OpenCV", "NumPy", "Streamlit"],
      "ISRO-Craters-and-Boulders-Detection-Project",
    ],
    [
      "Credit Card Fraud Detection",
      "Machine learning",
      "Flag unusual transactions and examine how often the classifier misses fraud or raises a false alarm.",
      "I evaluated classification on imbalanced transaction data using precision, recall, F1 scores and confusion matrices.",
      ["Python", "pandas", "scikit-learn"],
      "CREDIT_CARD_FRAUD_DETECTION",
    ],
    [
      "PayPerform 360",
      "Data analytics",
      "Review salaries, bonuses and performance across five departments in a single Excel dashboard.",
      "I organized payroll data for 100 employees, automated bonus calculations and summarized department trends with pivot tables and VBA.",
      ["Excel", "VBA", "Pivot tables"],
      "Employee-Performance-And-Payroll-Management-System",
    ],
    [
      "EcoSort AI",
      "Machine learning",
      "Upload a photo to classify waste as biodegradable or non-biodegradable.",
      "I prepared image datasets and connected the classification workflow to a Streamlit interface for testing individual images.",
      ["Python", "Streamlit", "Image classification"],
      "Waste-Classification-AI--SIH",
    ],
    [
      "Insurance Cost Prediction",
      "Machine learning",
      "Explore how age, smoking and other factors relate to medical charges, then estimate costs from a profile.",
      "I combined one-hot encoding and linear regression in a preprocessing pipeline, then measured error with MAE, RMSE and R².",
      ["Python", "scikit-learn", "Seaborn"],
      "Insurance-EDA-and-Cost-Prediction",
    ],
    [
      "Product Management Assistant",
      "Generative AI",
      "Manage a product catalog and use an AI assistant to draft descriptions, summarize products and answer questions.",
      "I separated catalog operations from the Groq API integration and connected search, reporting and edits through Gradio.",
      ["Python", "Groq", "Gradio"],
      "Product_Manegment_System-",
    ],
    [
      "Admission Chance Predictor",
      "Machine learning",
      "Estimate admission chances from an academic profile using a browser-based form.",
      "I built a Flask endpoint that preprocesses submitted data, runs a serialized prediction model and returns the estimate to the page.",
      ["Python", "Flask", "HTML"],
      "admission_chance_project",
    ],
  ];
  const base = "https://github.com/Mousam098/";
  const cards = $("#cards"),
    more = $("#more");
  let category = "All",
    dev = false,
    expanded = false;
  // Original illustrations, separate from each project's user interface.
  function art(i) {
    const colors = [
      ["#2812ac", "#916cff"],
      ["#006559", "#47e4b9"],
      ["#1632a5", "#55adff"],
      ["#11122f", "#7e73a6"],
      ["#961349", "#ff8861"],
      ["#6622b8", "#f684ce"],
      ["#125339", "#95d353"],
      ["#094b8a", "#4ccee1"],
      ["#4637a7", "#c571fa"],
      ["#8a391a", "#ffc74e"],
    ][i];
    const repeat = (n, fn) =>
      Array.from({ length: n }, (_, j) => fn(j)).join("");
    const shapes = [
      '<g transform="translate(200 100) rotate(-10)"><rect x="-82" y="-59" width="164" height="118" rx="16" fill="#ffffff26" stroke="white"/><text x="0" y="12" fill="white" font-size="42" font-style="italic" font-family="Georgia" text-anchor="middle">x² + y²</text><path d="M77 -28 Q80 -49 102 -53 Q80 -56 76 -77 Q74 -56 52 -53 Q72 -49 77 -28" fill="#fff"/></g>',
      repeat(
        4,
        (j) =>
          '<g transform="translate(200 ' +
          (139 - j * 25) +
          ')"><path d="M-72 0v13a72 23 0 0 0 144 0V0" fill="#13504777" stroke="white"/><ellipse rx="72" ry="23" fill="#73efc8" stroke="white"/></g>',
      ) +
        '<text x="200" y="71" text-anchor="middle" font-family="DM" font-size="24" font-weight="bold" fill="#005746">CO₂</text>',
      repeat(
        6,
        (j) =>
          '<rect x="' +
          (106 + 33 * j) +
          '" y="' +
          (156 - [42, 77, 55, 92, 72, 117][j]) +
          '" width="22" height="' +
          [42, 77, 55, 92, 72, 117][j] +
          '" rx="6" fill="white" opacity="' +
          (0.45 + 0.1 * j) +
          '"/>',
      ),
      '<circle cx="200" cy="128" r="96" fill="#dfd9ff"/>' +
        repeat(
          16,
          (j) =>
            '<circle cx="' +
            (200 + Math.sin(j * 6.9) * 69) +
            '" cy="' +
            (124 + Math.cos(j * 3) * 59) +
            '" r="' +
            ((j % 6) + 5) +
            '" fill="#988aba" stroke="#b2aace" stroke-width="4"/>',
        ) +
        '<circle cx="200" cy="65" r="21" fill="none" stroke="#ff634b" stroke-width="2"/>',
      '<g transform="translate(200 100) rotate(-12)"><rect x="-88" y="-54" width="176" height="108" rx="13" fill="#fff3" stroke="white"/><path d="M-88 -24H88M-65 25h39m12 0h23" stroke="white" stroke-width="9"/><circle cx="64" cy="35" r="30" fill="#aa1454" stroke="white"/><path d="M64 22v15m0 9v1" stroke="white" stroke-width="6"/></g>',
      '<circle cx="200" cy="100" r="59" fill="none" stroke="#fff5" stroke-width="30"/><circle cx="200" cy="100" r="59" fill="none" stroke="white" stroke-width="30" stroke-dasharray="220 151" transform="rotate(-90 200 100)"/>',
      '<path d="M147 148Q120 55 265 35Q267 173 147 148Z" fill="#efffbe"/><path d="M130 170 234 70M177 124 175 86M196 105 234 108" stroke="#368654" stroke-width="6" fill="none"/>',
      repeat(
        32,
        (j) =>
          '<circle cx="' +
          (90 + j * 7) +
          '" cy="' +
          (151 - j * 3 + Math.sin(j * 4) * 22) +
          '" r="4" fill="#fffa"/>',
      ) + '<path d="M83 155 320 47" stroke="white" stroke-width="2"/>',
      '<path d="M200 24 278 64 278 144 200 180 122 144 122 64Z M122 64 200 102 278 64M200 102V180M161 44 239 84V122" stroke="white" fill="#fff2" stroke-width="3"/>',
      '<path d="m90 83 110-48 110 48-110 45Z M132 109v32q68 49 136 0v-32l-68 30Z" fill="white"/><path d="M300 83v67" stroke="white" stroke-width="4"/>',
    ];
    return (
      '<svg class="art" aria-hidden="true" viewBox="0 0 400 200"><defs><linearGradient id="bg' +
      i +
      '" x2="1" y2=".6"><stop stop-color="' +
      colors[0] +
      '"/><stop offset="1" stop-color="' +
      colors[1] +
      '"/></linearGradient></defs><rect width="400" height="200" fill="url(#bg' +
      i +
      ')"/>' +
      repeat(
        22,
        (j) =>
          '<ellipse cx="200" cy="104" rx="' +
          (169 + j * 6) +
          '" ry="' +
          (38 + j * 5) +
          '" stroke="#ffffff31" fill="none" transform="rotate(' +
          (-21 + j * 0.5) +
          ' 200 104)"/>',
      ) +
      shapes[i] +
      "</svg>"
    );
  }
  function render() {
    $$(".card").forEach((c) => reveal.unobserve(c));
    const filtered = work.filter(
      (w) => category === "All" || w[1] === category,
    );
    cards.innerHTML = filtered
      .slice(0, expanded ? Infinity : 6)
      .map(
        (w) =>
          '<article class="card">' +
          art(work.indexOf(w)) +
          '<div class="info"><small>' +
          w[1] +
          "</small><h3>" +
          w[0] +
          "</h3><p>" +
          w[dev ? 3 : 2] +
          '</p><div class="tags">' +
          w[4].map((s) => "<span>" + s + "</span>").join("") +
          '</div><a target="_blank" rel="noopener noreferrer" href="' +
          base +
          w[5] +
          '" aria-label="' +
          w[0] +
          ' on GitHub">' +
          icon("github") +
          "View on GitHub</a></div></article>",
      )
      .join("");
    $$(".card").forEach((el, i) => {
      el.dataset.delay = String(
        (i % (innerWidth > 1000 ? 3 : innerWidth > 650 ? 2 : 1)) * 65,
      );
      reveal.observe(el);
    });
    more.hidden = filtered.length <= 6;
    more.textContent = expanded
      ? "Show fewer projects"
      : "Show all " + filtered.length + " projects";
    more.setAttribute("aria-expanded", String(expanded));
  }
  for (const group of [".mode", ".filters"]) {
    const buttons = $$(group + " button");
    buttons.forEach(
      (b, i) =>
        (b.onclick = () => {
          buttons.forEach((other) =>
            other.setAttribute("aria-pressed", String(b === other)),
          );
          if (group === ".mode") dev = i === 1;
          else {
            category = b.textContent;
            expanded = false;
          }
          render();
        }),
    );
  }
  cards.onpointermove = (e) => {
    const panel = e.target.closest(".card");
    if (!panel || e.pointerType === "touch" || paused) return;
    panel.style.setProperty(
      "--shineX",
      e.clientX - panel.getBoundingClientRect().left + "px",
    );
    panel.style.setProperty(
      "--shineY",
      e.clientY - panel.getBoundingClientRect().top + "px",
    );
    const r = panel.getBoundingClientRect();
    panel.style.setProperty(
      "--rx",
      (0.5 - (e.clientY - r.top) / r.height) * 6 + "deg",
    );
    panel.style.setProperty(
      "--ry",
      ((e.clientX - r.left) / r.width - 0.5) * 7 + "deg",
    );
  };
  more.onclick = () => {
    expanded = !expanded;
    render();
    if (!expanded) $("#projects").scrollIntoView();
    else $$(".card")[6].scrollIntoView({ block: "center" });
  };
  render();
  const header = $("header"),
    links = $$("#nav a"),
    menu = $("#menu");
  function toggleMenu(open) {
    header.classList.toggle("open", open);
    menu.innerHTML = icon(open ? "close" : "menu");
    menu.setAttribute("aria-expanded", String(open));
  }
  menu.onclick = () => toggleMenu(!header.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (header.classList.contains("open") && !e.composedPath().includes(menu))
      toggleMenu(false);
  });
  function update() {
    const y = Math.max(0, scrollY);
    progress = Math.min(
      1,
      y / Math.max(1, document.documentElement.scrollHeight - innerHeight),
    );
    $("#progress").style.transform = "scaleX(" + progress + ")";
    const phase = Math.min(1, y / Math.max(1, innerHeight * 0.78));
    if (!paused) {
      depth = y / innerHeight;
      sky.style.setProperty(
        "--hue",
        Math.round(50 * Math.sin(progress * Math.PI * 2)) + "deg",
      );
      sky.style.setProperty("--shift", -96 * Math.sin(depth * 1.4) + "px");
      sky.style.setProperty("--drift", 65 * Math.sin(depth * 2.2) + "px");
    }
    sky.style.setProperty("--strength", String(1 - 0.66 * phase));
    header.classList.toggle("stuck", y > 28);
    const current = [...links, $(".talk")]
      .reverse()
      .find((a) => $(a.hash).getBoundingClientRect().top < innerHeight * 0.39);
    links.forEach((a) => a.classList.toggle("active", a === current));
  }
  let scheduled = false;
  function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      update();
    });
  }
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  new ResizeObserver(scheduleUpdate).observe($("main"));
  update();
  const dialog = $("#palette"),
    query = $("#query"),
    results = $("#results");
  function search() {
    const pages = [...links, $(".talk")].map((a) => [
      a.hash === "#contact" ? "Contact" : a.textContent,
      a.hash,
    ]);
    const items = pages.concat(
      work.map((w) => [
        w[0] + " · GitHub",
        base + w[5],
        w[4].join(" ") + " " + w[1],
      ]),
    );
    results.replaceChildren();
    items
      .filter((w) =>
        (w[0] + " " + (w[2] || ""))
          .toLowerCase()
          .includes(query.value.trim().toLowerCase()),
      )
      .forEach((w) => {
        const a = document.createElement("a");
        a.href = w[1];
        a.textContent = w[0];
        if (!w[1].startsWith("#")) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        a.onclick = () => dialog.close();
        results.append(a);
      });
    if (!results.children.length)
      results.textContent = "No matches. Try Python or SQL.";
  }
  $("#quick").onclick = () => {
    toggleMenu(false);
    query.value = "";
    search();
    dialog.showModal();
    query.focus();
  };
  query.oninput = search;
  query.onkeydown = (e) => {
    if (e.key === "Enter") results.querySelector("a")?.click();
  };
  $("#palette button").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else $("#quick").click();
    }
    if (e.key === "Escape") toggleMenu(false);
  });
  $("#copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText($(".email").textContent);
      $("#feedback").textContent = "Email copied";
    } catch {
      $("#feedback").textContent = "Select the email address to copy it.";
    }
    setTimeout(() => {
      $("#feedback").textContent = "";
    }, 3000);
  };
})();
