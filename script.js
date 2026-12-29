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
  document.addEventListener("DOMContentLoaded", () => {
    const slider = document.querySelector("[data-hero-slider]");
    if (!slider) return;
  
    const track = slider.querySelector(".hero-slides");
    const slides = Array.from(slider.querySelectorAll(".hero-slide"));
    const dots = Array.from(slider.querySelectorAll(".hero-dot"));
    const prevBtn = slider.querySelector(".hero-prev");
    const nextBtn = slider.querySelector(".hero-next");
  
    if (!track || slides.length === 0) return;
  
    const total = slides.length;
    let currentIndex = 0;
    let autoplayId = null;
  
    function renderSlide(index) {
      currentIndex = ((index % total) + total) % total;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
  
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === currentIndex);
      });
    }
  
    function startAutoplay() {
      stopAutoplay();
      autoplayId = window.setInterval(() => {
        renderSlide(currentIndex + 1);
      }, 5000);
    }
  
    function stopAutoplay() {
      if (autoplayId !== null) {
        window.clearInterval(autoplayId);
        autoplayId = null;
      }
    }
  
    prevBtn?.addEventListener("click", () => {
      renderSlide(currentIndex - 1);
      startAutoplay();
    });
  
    nextBtn?.addEventListener("click", () => {
      renderSlide(currentIndex + 1);
      startAutoplay();
    });
  
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        const targetIndex = Number(dot.dataset.slide);
        renderSlide(Number.isNaN(targetIndex) ? i : targetIndex);
        startAutoplay();
      });
    });
  
    slider.addEventListener("mouseenter", stopAutoplay);
    slider.addEventListener("mouseleave", startAutoplay);
  
    renderSlide(0);
    startAutoplay();
  });