/* Дополнительные функции интерфейса. Основной script.js и Supabase не изменяются. */
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeButton = document.getElementById("themeToggle");
  const menu = document.querySelector(".section-menu");

  // Запоминаем тему только в браузере посетителя.
  let theme = "dark";
  try { theme = localStorage.getItem("bekzat-theme") || "dark"; } catch (_) {}
  const applyTheme = (value) => {
    body.classList.toggle("light-theme", value === "light");
    body.classList.toggle("dark-theme", value !== "light");
    if (themeButton) {
      themeButton.textContent = value === "light" ? "Тёмная тема" : "Светлая тема";
      themeButton.setAttribute("aria-pressed", String(value === "light"));
    }
  };
  applyTheme(theme);
  themeButton?.addEventListener("click", () => {
    theme = body.classList.contains("light-theme") ? "dark" : "light";
    applyTheme(theme);
    try { localStorage.setItem("bekzat-theme", theme); } catch (_) {}
  });

  // Закрываем меню после выбора раздела или клика вне меню.
  menu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => { menu.open = false; });
  });
  document.addEventListener("click", event => {
    if (menu?.open && !menu.contains(event.target)) menu.open = false;
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu) menu.open = false;
  });

  // Плавное появление секций и карточек при прокрутке.
  const revealItems = document.querySelectorAll("main > .box, main section.box, .grid .card");
  revealItems.forEach(item => item.classList.add("reveal"));
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    body.classList.add("reveal-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07 });
    revealItems.forEach(item => observer.observe(item));
  }
});
