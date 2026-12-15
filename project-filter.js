// Поиск и фильтрация уже размещённых на странице проектов.
// Данные берутся из карточек HTML — подключение к Supabase для этого не требуется.
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("projectSearch");
  const count = document.getElementById("projectCount");
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const cards = Array.from(document.querySelectorAll(".project-card[data-category]"));

  if (!count) return;

  let activeCategory = "all";

  function updateProjects() {
    const query = (searchInput?.value || "").trim().toLocaleLowerCase("ru");
    let visibleCount = 0;

    cards.forEach((card) => {
      const category = (card.dataset.category || "").toLowerCase();
      const text = (card.textContent || "").toLocaleLowerCase("ru");
      const matchesCategory = activeCategory === "all" || category === activeCategory;
      const matchesSearch = !query || text.includes(query);
      const visible = matchesCategory && matchesSearch;

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    count.textContent = query || activeCategory !== "all"
      ? `Найдено проектов: ${visibleCount}`
      : `Всего проектов: ${visibleCount}`;
  }

  searchInput?.addEventListener("input", updateProjects);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = (button.dataset.filter || "all").toLowerCase();

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      updateProjects();
    });
  });

  updateProjects();
});
