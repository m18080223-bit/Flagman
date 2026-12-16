document.addEventListener('DOMContentLoaded', () => {
    const langSwitcher = document.querySelector('.lang-switcher');
    const langBtn = document.querySelector('.lang-btn');
    const langDropdown = document.querySelector('.lang-dropdown');
  
    if (!langSwitcher || !langBtn || !langDropdown) return;
  
    // Відкриваємо або закриваємо список по кліку на кнопку UA
    langBtn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      langDropdown.classList.toggle('is-open');
    });
  
    // Клік по пункту UA або RU закриває список, але мову сторінки не міняє
    langDropdown.querySelectorAll('a, li').forEach((item) => {
      item.addEventListener('click', (event) => {
        event.preventDefault();
        langDropdown.classList.remove('is-open');
      });
    });
  
    // Клік поза меню закриває його
    document.addEventListener('click', (event) => {
      if (!langSwitcher.contains(event.target)) {
        langDropdown.classList.remove('is-open');
      }
    });
  });