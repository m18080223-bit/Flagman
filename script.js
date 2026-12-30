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
  const BASKET_KEY = "flagman_basket_v1";

function getBasket() {
  try {
    return JSON.parse(localStorage.getItem(BASKET_KEY)) || [];
  } catch {
    return [];
  }
}

function saveBasket(items) {
  localStorage.setItem(BASKET_KEY, JSON.stringify(items));
  updateCartBadge(items);
}

function updateCartBadge(items = getBasket()) {
  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);
  const cartLink = document.querySelector(".header-cart-link", ".header-cart-link");
  if (!cartLink) return;

  let badge = cartLink.querySelector(".cart-count-badge");
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "cart-count-badge";
    cartLink.appendChild(badge); 
  }
  badge.textContent = totalQty;
  badge.hidden = totalQty === 0;
}

function addToBasket(product) {
  const items = getBasket();
  const existing = items.find((item) => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    items.push({ ...product, qty: 1 });
  }
  saveBasket(items);
}

// Слухаємо клік по будь-якій "тєлєжці" на сторінці
document.addEventListener("click", (e) => {
  const btn = e.target.closest(
    ".product-cart-btn, .discount-cart-btn, .hit-cart-btn, .picked-cart-btn"
  );
  if (!btn) return;

  e.preventDefault();
  e.stopPropagation();

  const card = btn.closest("article");
  const titleEl = card?.querySelector(
    ".product-title, .discount-title-link, .hit-title-link, .picked-title-link"
  );
  const priceEl = card?.querySelector(
    ".product-price, .discount-price, .hit-price, .picked-price"
  );
  const imgEl = card?.querySelector("img");
  const title = btn.dataset.title || titleEl?.textContent?.trim() || "Товар";
  const priceText = btn.dataset.price || priceEl?.textContent || "0";
  const price = Number(priceText.replace(/\s+/g, "").replace(/[^\d.]/g, "")) || 0;
  const img = btn.dataset.img || imgEl?.getAttribute("src") || "";
  const id = btn.dataset.id || `${title}-${price}`;

  addToBasket({ id, title, price, img });

  // Коротке зелене підсвічування, що товар додано
  btn.classList.add("is-added");
  setTimeout(() => btn.classList.remove("is-added"), 500);
  
});
