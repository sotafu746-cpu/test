// Сохранение состояния чек-листа в localStorage
(function () {
  const boxes = document.querySelectorAll('.checklist input[type="checkbox"]');
  const STORAGE_KEY = 'neyroguide-checklist';

  // Восстановление отмеченных пунктов
  let saved = [];
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (e) {
    saved = [];
  }

  boxes.forEach((box, i) => {
    if (saved.includes(i)) box.checked = true;

    box.addEventListener('change', () => {
      const state = [];
      boxes.forEach((b, idx) => {
        if (b.checked) state.push(idx);
      });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        /* localStorage может быть недоступен */
      }
    });
  });
})();

// Плавная прокрутка к якорям с учётом «липкого» хедера
(function () {
  const header = document.querySelector('header');
  const headerHeight = header ? header.offsetHeight : 0;

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId === '#' || targetId.length < 2) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();