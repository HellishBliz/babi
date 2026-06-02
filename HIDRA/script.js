(function () {
  "use strict";

  const grid = document.getElementById("grid");
  const searchInput = document.getElementById("search");
  const filterWrap = document.getElementById("filters");
  const noResult = document.getElementById("no-result");

  let activeFilter = "all";
  let query = "";

  const categoryLabel = { liar: "Spesies Liar", ternak: "Ras Ternak", peliharaan: "Ras Peliharaan" };

  function cardTemplate(pig) {
    return `
      <article class="card" data-id="${pig.id}" data-category="${pig.category}" tabindex="0" role="button" aria-label="Lihat detail ${escapeHtml(pig.name)}">
        <div class="card-media">
          <img src="${pig.img}" alt="Foto ${escapeHtml(pig.name)} (${escapeHtml(pig.sci)})" loading="lazy" />
          <span class="card-badge badge-${pig.category}">${categoryLabel[pig.category]}</span>
        </div>
        <div class="card-body">
          <h3>${escapeHtml(pig.name)}</h3>
          <p class="sci">${escapeHtml(pig.sci)}</p>
          <p class="card-short">${escapeHtml(pig.short)}</p>
          <p class="card-meta"><span>📍 ${escapeHtml(pig.origin)}</span></p>
        </div>
        <p class="card-source">
          Foto: ${escapeHtml(pig.credit.author)} —
          <a href="${pig.credit.source}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Wikimedia Commons</a>,
          ${escapeHtml(pig.credit.license)}
        </p>
      </article>`;
  }

  function render() {
    const q = query.trim().toLowerCase();
    const list = PIGS.filter(function (p) {
      const matchCat = activeFilter === "all" || p.category === activeFilter;
      const haystack = (p.name + " " + p.sci + " " + p.origin + " " + p.short + " " + p.desc).toLowerCase();
      const matchQuery = q === "" || haystack.indexOf(q) !== -1;
      return matchCat && matchQuery;
    });

    grid.innerHTML = list.map(cardTemplate).join("");
    noResult.hidden = list.length !== 0;

    const counter = document.getElementById("result-count");
    if (counter) {
      counter.textContent = list.length === 0
        ? ""
        : "Menampilkan " + list.length + " dari " + PIGS.length + " jenis babi";
    }
  }

  // ---- Modal ----
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  const modalTitle = document.getElementById("modal-title");
  const modalSci = document.getElementById("modal-sci");
  const modalDesc = document.getElementById("modal-desc");
  const modalBadge = document.getElementById("modal-badge");
  const modalSource = document.getElementById("modal-source");
  const modalSpecs = document.getElementById("modal-specs");
  let lastFocused = null;

  function openModal(pig) {
    lastFocused = document.activeElement;
    modalImg.src = pig.img;
    modalImg.alt = "Foto " + pig.name;
    modalTitle.textContent = pig.name;
    modalSci.textContent = pig.sci;
    modalDesc.textContent = pig.desc;
    modalBadge.textContent = categoryLabel[pig.category];
    modalBadge.className = "badge badge-" + pig.category;
    modalSpecs.innerHTML =
      specRow("Asal", pig.origin) +
      specRow("Ukuran", pig.size) +
      specRow("Status", pig.status);
    modalSource.innerHTML =
      "Sumber foto: " + escapeHtml(pig.credit.author) +
      ' — <a href="' + pig.credit.source + '" target="_blank" rel="noopener">Wikimedia Commons</a>, ' +
      escapeHtml(pig.credit.license);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close").focus();
  }

  function specRow(label, value) {
    return "<div class=\"spec\"><dt>" + escapeHtml(label) + "</dt><dd>" + escapeHtml(value) + "</dd></div>";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  // ---- Events ----
  grid.addEventListener("click", function (e) {
    const card = e.target.closest(".card");
    if (!card) return;
    const pig = PIGS.find(function (p) { return p.id === card.dataset.id; });
    if (pig) openModal(pig);
  });

  grid.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".card");
    if (!card) return;
    e.preventDefault();
    const pig = PIGS.find(function (p) { return p.id === card.dataset.id; });
    if (pig) openModal(pig);
  });

  modal.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  searchInput.addEventListener("input", function (e) {
    query = e.target.value;
    render();
  });

  filterWrap.addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    filterWrap.querySelectorAll(".filter-btn").forEach(function (b) {
      b.classList.toggle("is-active", b === btn);
    });
    render();
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ---- Init ----
  document.getElementById("stat-total").textContent = PIGS.length;
  document.getElementById("year").textContent = new Date().getFullYear();

  // Animate hero counter
  animateCount(document.getElementById("stat-total"), PIGS.length);
  function animateCount(el, target) {
    let cur = 0;
    const step = Math.max(1, Math.round(target / 30));
    const timer = setInterval(function () {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(timer); }
      el.textContent = cur;
    }, 30);
  }

  render();
})();
