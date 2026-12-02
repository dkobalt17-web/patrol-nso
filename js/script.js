document.addEventListener("DOMContentLoaded", () => {
  // Офлайн-режим (включается автоматически после публикации сайта по https://)
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // Мобильное меню
  const burgerBtn = document.getElementById("burgerBtn");
  const navMenu = document.getElementById("navMenu");
  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener("click", () => navMenu.classList.toggle("open"));
  }

  // Ночной / дневной режим
  const themeToggle = document.getElementById("themeToggle");
  if (localStorage.getItem("np_nso_theme") === "dark") {
    document.body.classList.add("dark-theme");
    if (themeToggle) themeToggle.textContent = "☀️ День";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      const isDark = document.body.classList.contains("dark-theme");
      localStorage.setItem("np_nso_theme", isDark ? "dark" : "light");
      themeToggle.textContent = isDark ? "☀️ День" : "🌙 Ночь";
    });
  }

  // Копирование ID карты
  const copyIdBtn = document.getElementById("copyIdBtn");
  const mapIdText = document.getElementById("mapIdText");
  if (copyIdBtn && mapIdText) {
    copyIdBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(mapIdText.textContent.trim()).then(() => {
        const old = copyIdBtn.textContent;
        copyIdBtn.textContent = "Скопировано!";
        setTimeout(() => (copyIdBtn.textContent = old), 2000);
      });
    });
  }

  // Копирование формы регистрации
  const copyRegBtn = document.getElementById("copyRegBtn");
  const regTemplate = document.getElementById("regTemplate");
  if (copyRegBtn && regTemplate) {
    copyRegBtn.addEventListener("click", () => {
      const cleanText = regTemplate.innerText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .join("\n");
      navigator.clipboard.writeText(cleanText).then(() => {
        const old = copyRegBtn.textContent;
        copyRegBtn.textContent = "Форма скопирована!";
        setTimeout(() => (copyRegBtn.textContent = old), 2000);
      });
    });
  }

  // Аккордеоны (раскрывающиеся памятки)
  document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
      header.closest(".accordion-item").classList.toggle("open");
    });
  });

  // Поиск и фильтры на странице ситуаций
  const filterButtons = document.querySelectorAll(".filter-btn");
  const situationBlocks = document.querySelectorAll(".situation-block");
  const memoSearch = document.getElementById("memoSearch");
  const emptySearchMsg = document.getElementById("emptySearchMsg");
  let activeCategory = "all";

  function applyFilters() {
    if (!situationBlocks.length) return;
    const query = memoSearch ? memoSearch.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    situationBlocks.forEach((block) => {
      const matchesCategory = activeCategory === "all" || block.dataset.category === activeCategory;
      if (!matchesCategory) {
        block.style.display = "none";
        return;
      }

      const items = block.querySelectorAll(".accordion-item");
      let hasVisible = false;

      items.forEach((item) => {
        if (!query || item.textContent.toLowerCase().includes(query)) {
          item.style.display = "block";
          hasVisible = true;
          if (query) item.classList.add("open");
        } else {
          item.style.display = "none";
        }
      });

      block.style.display = hasVisible ? "block" : "none";
      if (hasVisible) visibleCount++;
    });

    if (emptySearchMsg) {
      emptySearchMsg.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter;
      applyFilters();
    });
  });

  if (memoSearch) {
    memoSearch.addEventListener("input", applyFilters);
  }
});