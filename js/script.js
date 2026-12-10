document.addEventListener('DOMContentLoaded', () => {
  // 1. Динамическое приветствие по времени суток
  const greetingEl = document.getElementById('greetingText');
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    greetingEl.textContent = 'Доброе утро · Добро пожаловать в портфолио';
  } else if (hour >= 12 && hour < 18) {
    greetingEl.textContent = 'Добрый день · Добро пожаловать в портфолио';
  } else if (hour >= 18 && hour < 23) {
    greetingEl.textContent = 'Добрый вечер · Добро пожаловать в портфолио';
  } else {
    greetingEl.textContent = 'Доброй ночи · Добро пожаловать в портфолио';
  }

  // 2. Часы в карточке-визитке
  const timeEl = document.getElementById('localTime');
  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    timeEl.textContent = `${hh}:${mm}`;
  }
  updateClock();
  setInterval(updateClock, 15000);

  // 3. Переключение светлой и тёмной темы
  const themeBtn = document.getElementById('themeBtn');
  const savedTheme = localStorage.getItem('portfolio_theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeBtn.textContent = 'Светлая';
  } else {
    themeBtn.textContent = 'Тёмная';
  }

  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio_theme', 'light');
      themeBtn.textContent = 'Тёмная';
    } else {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('portfolio_theme', 'dark');
      themeBtn.textContent = 'Светлая';
    }
  });

  // 4. Мобильное меню (бургер)
  const burgerBtn = document.getElementById('burgerBtn');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');

  burgerBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
    });
  });

  // 5. Подсветка активного пункта меню при прокрутке
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const targetLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (targetLink) {
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach((l) => l.classList.remove('active'));
          targetLink.classList.add('active');
        }
      }
    });
  });

  // 6. Редактирование ФИО, специальности и описания автора
  const defaultAuthor = {
    name: 'Талғат Мирас',
    role: 'wed-2-1-135 2 курс',
    about: 'Я создаю быстрые, понятные и эстетичные веб-интерфейсы, уделяя особое внимание типографике, чистоте кода и удобству пользователя.'
  };

  function getInitials(fullName) {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return fullName.slice(0, 2).toUpperCase();
  }

  function applyAuthorData(data) {
    document.getElementById('authorName').textContent = data.name;
    document.getElementById('footerName').textContent = data.name;
    document.getElementById('authorRole').textContent = data.role;
    document.getElementById('aboutLead').textContent = data.about;

    const initials = getInitials(data.name);
    document.getElementById('avatarInitials').textContent = initials;
    document.getElementById('brandLogo').textContent = initials.split('').join('.') + '.';
  }

  const savedAuthor = JSON.parse(localStorage.getItem('portfolio_author') || 'null');
  if (savedAuthor) {
    applyAuthorData(savedAuthor);
  } else {
    applyAuthorData(defaultAuthor);
  }

  const editBtn = document.getElementById('editBtn');
  const editModal = document.getElementById('editModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const editForm = document.getElementById('editForm');
  const resetDataBtn = document.getElementById('resetDataBtn');

  editBtn.addEventListener('click', () => {
    document.getElementById('inputName').value = document.getElementById('authorName').textContent;
    document.getElementById('inputRole').value = document.getElementById('authorRole').textContent;
    document.getElementById('inputAbout').value = document.getElementById('aboutLead').textContent;
    editModal.showModal();
  });

  closeModalBtn.addEventListener('click', () => editModal.close());

  editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const updated = {
      name: document.getElementById('inputName').value.trim() || defaultAuthor.name,
      role: document.getElementById('inputRole').value.trim() || defaultAuthor.role,
      about: document.getElementById('inputAbout').value.trim() || defaultAuthor.about
    };
    localStorage.setItem('portfolio_author', JSON.stringify(updated));
    applyAuthorData(updated);
    editModal.close();
  });

  resetDataBtn.addEventListener('click', () => {
    localStorage.removeItem('portfolio_author');
    applyAuthorData(defaultAuthor);
    editModal.close();
  });
});
const themeBtn = document.getElementById('themeBtn');
const html = document.documentElement;

// 1. Проверяем, была ли тема сохранена ранее при перезагрузке страницы
if (localStorage.getItem('theme') === 'dark') {
  html.setAttribute('data-theme', 'dark');
  themeBtn.textContent = 'Светлая';
} else {
  themeBtn.textContent = 'Тёмная';
}

// 2. Переключаем тему при клике на кнопку
themeBtn.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';

  if (isDark) {
    html.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
    themeBtn.textContent = 'Тёмная';
  } else {
    html.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    themeBtn.textContent = 'Светлая';
  }
});
(() => {
  const searchInput = document.getElementById("taskSearch");
  const countEl = document.getElementById("taskSearchCount");
  const emptyMsg = document.getElementById("emptyTasksMsg");
  const sections = Array.from(document.querySelectorAll("section.section[id]"));
  const tasks = Array.from(document.querySelectorAll("details.task-item"));

  if (!searchInput || !tasks.length) return;

  // Запоминаем исходное состояние (открыт/закрыт) каждого <details> до поиска
  const initialOpenState = new Map(tasks.map((task) => [task, task.open]));

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase().trim();
    let matchedCount = 0;

    tasks.forEach((task) => {
      const text = task.textContent.toLowerCase();
      const isMatch = !query || text.includes(query);

      task.style.display = isMatch ? "" : "none";

      if (query) {
        // При активном поиске раскрываем совпавшие задания, чтобы сразу видеть ответ
        task.open = isMatch;
      } else {
        // При очистке поля возвращаем исходное состояние
        task.open = initialOpenState.get(task) || false;
      }

      if (isMatch) matchedCount++;
    });

    // Скрываем пустые тематические разделы, если в них нет подходящих заданий
    sections.forEach((section) => {
      const visibleInSection = Array.from(
        section.querySelectorAll("details.task-item")
      ).some((item) => item.style.display !== "none");

      section.style.display = visibleInSection ? "" : "none";
    });

    if (countEl) {
      countEl.textContent = query ? `Найдено: ${matchedCount}` : "";
    }

    if (emptyMsg) {
      emptyMsg.style.display = query && matchedCount === 0 ? "block" : "none";
    }
  });
})();
(() => {
  const searchInput = document.getElementById("taskSearch");
  const filterContainer = document.getElementById("taskSectionFilters");
  const countEl = document.getElementById("taskSearchCount");
  const emptyMsg = document.getElementById("emptyTasksMsg");
  const sections = Array.from(document.querySelectorAll("section.section[id]"));
  const tasks = Array.from(document.querySelectorAll("details.task-item"));

  if (!tasks.length) return;

  const initialOpenState = new Map(tasks.map((task) => [task, task.open]));
  let activeSection = "all";

  function updateTasks() {
    const query = (searchInput ? searchInput.value : "").toLowerCase().trim();
    let matchedCount = 0;

    sections.forEach((section) => {
      const sectionMatchesFilter =
        activeSection === "all" || section.id === activeSection;

      if (!sectionMatchesFilter) {
        section.style.display = "none";
        return;
      }

      let visibleInSection = 0;
      const sectionTasks = Array.from(section.querySelectorAll("details.task-item"));

      sectionTasks.forEach((task) => {
        const text = task.textContent.toLowerCase();
        const isMatch = !query || text.includes(query);

        task.style.display = isMatch ? "" : "none";

        if (query) {
          task.open = isMatch;
        } else {
          task.open = initialOpenState.get(task) || false;
        }

        if (isMatch) {
          visibleInSection++;
          matchedCount++;
        }
      });

      section.style.display = visibleInSection > 0 ? "" : "none";
    });

    if (countEl) {
      countEl.textContent =
        query || activeSection !== "all" ? `Найдено: ${matchedCount}` : "";
    }

    if (emptyMsg) {
      emptyMsg.style.display = matchedCount === 0 ? "block" : "none";
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", updateTasks);
  }

  if (filterContainer) {
    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;

      activeSection = btn.dataset.section || "all";

      filterContainer.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.toggle("active", b === btn);
      });

      updateTasks();
    });
  }
})();