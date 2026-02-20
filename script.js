/* ===== PAGE TEMPLATES ===== */
var PAGE_TEMPLATES = {
  home: function () {
    return (
      '<section class="hero">' +
      '  <div class="container hero__container">' +
      '    <div class="hero__slider" data-hero-slider>' +
      '      <button class="hero__arrow hero__arrow--prev" type="button" data-hero-prev aria-label="Previous slide">‹</button>' +
      '      <div class="hero__slides">' +
      '        <div class="hero__slide hero__slide--active"><div class="hero__placeholder hero__placeholder--1"><img src="./media/wd.png" alt="Cupcake slide 1" class="hero__placeholder-image"></div></div>' +
      '        <div class="hero__slide"><div class="hero__placeholder hero__placeholder--2"><img src="./media/ddd.png" alt="Cupcake slide 2" class="hero__placeholder-image"></div></div>' +
      '        <div class="hero__slide"><div class="hero__placeholder hero__placeholder--3"><img src="./media/wdd.png" alt="Cupcake slide 3" class="hero__placeholder-image"></div></div>' +
      '      </div>' +
      '      <button class="hero__arrow hero__arrow--next" type="button" data-hero-next aria-label="Next slide">›</button>' +
      '    </div>' +
      '  </div>' +
      '</section>' +
      '<section class="popular" aria-labelledby="popular-title">' +
      '  <div class="container">' +
      '    <h2 class="section__title" id="popular-title">Popular</h2>' +
      '    <div class="popular__wrapper">' +
      '      <button class="popular__arrow popular__arrow--prev" type="button" data-popular-prev aria-label="Scroll left">‹</button>' +
      '      <div class="popular__viewport" data-popular-viewport>' +
      '        <div class="popular__track">' +
      '          <article class="product-card" data-fade-in data-id="strawberry-dream" data-name="Strawberry Dream" data-price="4.50" data-image="./media/StrawberryDream.png"><div class="product-card__image-wrap"><img src="./media/StrawberryDream.png" alt="Strawberry Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Strawberry Dream</h3><div class="product-footer"><span class="product-card__price">$4.50</span><button class="add-to-cart" type="button">Add to Cart</button></div></div></article>' +
      '          <article class="product-card" data-fade-in data-id="chocolate-velvet" data-name="Chocolate Velvet" data-price="4.90" data-image="./media/choco.png"><div class="product-card__image-wrap"><img src="./media/choco.png" alt="Chocolate Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Chocolate Velvet</h3><div class="product-footer"><span class="product-card__price">$4.90</span><button class="add-to-cart" type="button">Add to Cart</button></div></div></article>' +
      '          <article class="product-card" data-fade-in data-id="vanilla-cloud" data-name="Vanilla Cloud" data-price="4.20" data-image="./media/VanillaCloud.png"><div class="product-card__image-wrap"><img src="./media/VanillaCloud.png" alt="Vanilla Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Vanilla Cloud</h3><div class="product-footer"><span class="product-card__price">$4.20</span><button class="add-to-cart" type="button">Add to Cart</button></div></div></article>' +
      '          <article class="product-card" data-fade-in data-id="red-velvet" data-name="Red Velvet" data-price="5.10" data-image="./media/RedVelvet.png"><div class="product-card__image-wrap"><img src="./media/RedVelvet.png" alt="Red Velvet Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Red Velvet</h3><div class="product-footer"><span class="product-card__price">$5.10</span><button class="add-to-cart" type="button">Add to Cart</button></div></div></article>' +
      '          <article class="product-card" data-fade-in data-id="blueberry-kiss" data-name="Blueberry Kiss" data-price="4.80" data-image="./media/BlueberryKiss.png"><div class="product-card__image-wrap"><img src="./media/BlueberryKiss.png" alt="Blueberry Cupcake" class="product-card__image"></div><div class="product-card__body"><h3 class="product-card__title">Blueberry Kiss</h3><div class="product-footer"><span class="product-card__price">$4.80</span><button class="add-to-cart" type="button">Add to Cart</button></div></div></article>' +
      '        </div>' +
      '      </div>' +
      '      <button class="popular__arrow popular__arrow--next" type="button" data-popular-next aria-label="Scroll right">›</button>' +
      '    </div>' +
      '  </div>' +
      '</section>' +
      '<section class="category" aria-labelledby="category-title" data-fade-in>' +
      '  <div class="container"><h2 class="section__title" id="category-title">Category</h2>' +
      '    <div class="category__grid">' +
      '      <div class="product-card" data-id="strawberry-dream" data-name="Strawberry Dream" data-price="4.50" data-image="./media/StrawberryDream.png"><div class="product-card__image-wrap"><img src="./media/StrawberryDream.png" alt="Strawberry Dream" class="product-card__image"></div><div class="product-card__body"><h3 class="product-title">Strawberry Dream</h3><p class="product-price">$4.50</p><button class="add-to-cart" type="button">Add to Cart</button></div></div>' +
      '      <div class="product-card" data-id="chocolate-velvet" data-name="Chocolate Velvet" data-price="4.90" data-image="./media/choco.png"><div class="product-card__image-wrap"><img src="./media/choco.png" alt="Chocolate Velvet" class="product-card__image"></div><div class="product-card__body"><h3 class="product-title">Chocolate Velvet</h3><p class="product-price">$4.90</p><button class="add-to-cart" type="button">Add to Cart</button></div></div>' +
      '      <div class="product-card" data-id="vanilla-cloud" data-name="Vanilla Cloud" data-price="4.20" data-image="./media/VanillaCloud.png"><div class="product-card__image-wrap"><img src="./media/VanillaCloud.png" alt="Vanilla Cloud" class="product-card__image"></div><div class="product-card__body"><h3 class="product-title">Vanilla Cloud</h3><p class="product-price">$4.20</p><button class="add-to-cart" type="button">Add to Cart</button></div></div>' +
      '      <div class="product-card" data-id="red-velvet" data-name="Red Velvet" data-price="5.10" data-image="./media/RedVelvet.png"><div class="product-card__image-wrap"><img src="./media/RedVelvet.png" alt="Red Velvet" class="product-card__image"></div><div class="product-card__body"><h3 class="product-title">Red Velvet</h3><p class="product-price">$5.10</p><button class="add-to-cart" type="button">Add to Cart</button></div></div>' +
      '    </div>' +
      '  </div>' +
      '</section>' +
      '<section class="category category--secondary" aria-labelledby="category2-title" data-fade-in>' +
      '  <div class="container"><h2 class="section__title" id="category2-title">Category 2</h2>' +
      '    <div class="category__grid">' +
      '      <div class="product-card" data-id="blueberry-kiss" data-name="Blueberry Kiss" data-price="4.80" data-image="./media/BlueberryKiss.png"><div class="product-card__image-wrap"><img src="./media/BlueberryKiss.png" alt="Blueberry Kiss" class="product-card__image"></div><div class="product-card__body"><h3 class="product-title">Blueberry Kiss</h3><p class="product-price">$4.80</p><button class="add-to-cart" type="button">Add to Cart</button></div></div>' +
      '      <div class="product-card" data-id="strawberry-dream" data-name="Strawberry Dream" data-price="4.50" data-image="./media/StrawberryDream.png"><div class="product-card__image-wrap"><img src="./media/StrawberryDream.png" alt="Strawberry Dream" class="product-card__image"></div><div class="product-card__body"><h3 class="product-title">Strawberry Dream</h3><p class="product-price">$4.50</p><button class="add-to-cart" type="button">Add to Cart</button></div></div>' +
      '      <div class="product-card" data-id="chocolate-velvet" data-name="Chocolate Velvet" data-price="4.90" data-image="./media/choco.png"><div class="product-card__image-wrap"><img src="./media/choco.png" alt="Chocolate Velvet" class="product-card__image"></div><div class="product-card__body"><h3 class="product-title">Chocolate Velvet</h3><p class="product-price">$4.90</p><button class="add-to-cart" type="button">Add to Cart</button></div></div>' +
      '      <div class="product-card" data-id="vanilla-cloud" data-name="Vanilla Cloud" data-price="4.20" data-image="./media/VanillaCloud.png"><div class="product-card__image-wrap"><img src="./media/VanillaCloud.png" alt="Vanilla Cloud" class="product-card__image"></div><div class="product-card__body"><h3 class="product-title">Vanilla Cloud</h3><p class="product-price">$4.20</p><button class="add-to-cart" type="button">Add to Cart</button></div></div>' +
      '    </div>' +
      '  </div>' +
      '</section>'
    );
  },
  about: function () {
    return (
      '<section class="about">' +
      '  <div class="container about__container">' +
      '    <header class="about__header">' +
      '      <h1 class="about__title">About us</h1>' +
      '      <p class="about__subtitle">A cozy Toronto bakery crafting small-batch cupcakes with a big heart.</p>' +
      '    </header>' +
      '    <div class="about__cards">' +
      '      <article class="about-card about-card--founder" data-fade-in>' +
      '        <div class="about-card__media">' +
      '          <img src="./media/xs.png" alt="Smiling blonde woman holding a pink cupcake gift box in a bakery kitchen" class="about-card__image">' +
      '        </div>' +
      '        <div class="about-card__content">' +
      '          <h2 class="about-card__title">About Michelle</h2>' +
      '          <p class="about-card__text">Michelle started Toronto Cupcake with a simple promise: to turn everyday moments into something a little more magical. What began as late-night baking experiments in her tiny apartment kitchen grew into a warm neighborhood bakery, where every cupcake is piped by hand, ingredients are thoughtfully sourced, and guests are treated like old friends. From signature pink gift boxes to seasonal flavors inspired by the city, each batch is a love letter to Toronto and the people who call it home.</p>' +
      '        </div>' +
      '      </article>' +
      '      <article class="about-card about-card--story" data-fade-in>' +
      '        <div class="about-card__content about-card__content--wide">' +
      '          <h2 class="about-card__title">Our bakery story</h2>' +
      '          <p class="about-card__text">Founded in 2010, Toronto Cupcake is proud to be one of Toronto\'s leading destinations for gourmet cupcakes. Our handcrafted treats are baked fresh daily using the finest ingredients and are perfect for birthdays, corporate events, weddings, or simply enjoying something sweet. We offer a wide range of classic and seasonal flavors with fast, reliable delivery across the GTA. Giving back is at the heart of what we do. We proudly support local organizations and charitable events, helping make a positive impact in our community. Let us make your next occasion unforgettable with our delicious cupcakes!</p>' +
      '          <p class="about-card__text">Whether you visit our bakery, order online, or send a surprise to someone special, our team is here to help you choose the perfect flavors, accommodate dietary preferences, and add those little touches that make an occasion truly yours.</p>' +
      '        </div>' +
      '        <div class="about-card__media about-card__media--illustration" aria-hidden="true">' +
      '          <div class="about-card__cupcake"><div class="about-card__cupcake-base"></div><div class="about-card__cupcake-frosting"></div><div class="about-card__cupcake-cherry"></div></div>' +
      '        </div>' +
      '      </article>' +
      '    </div>' +
      '  </div>' +
      '</section>'
    );
  },
  contacts: function () {
    return (
      '<section class="contacts">' +
      '  <div class="container contacts__container">' +
      '    <header class="contacts__header"><h1 class="contacts__title">Contacts</h1></header>' +
      '    <article class="contact-card" data-fade-in>' +
      '      <div class="contact-card__section">' +
      '        <h2 class="contact-card__heading">Phone</h2>' +
      '        <ul class="contact-card__list">' +
      '          <li class="contact-card__item"><span class="contact-card__label">North America:</span><a href="tel:+18773349468" class="contact-card__link">+1-877-334-9468</a></li>' +
      '          <li class="contact-card__item"><span class="contact-card__label">Outside North America:</span><a href="tel:+0016474789464" class="contact-card__link">+001-647-478-9464</a></li>' +
      '          <li class="contact-card__item"><span class="contact-card__label">Local Toronto and GTA:</span><a href="tel:+16474789464" class="contact-card__link">647-478-9464</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <hr class="contact-card__divider">' +
      '      <div class="contact-card__section">' +
      '        <h2 class="contact-card__heading">Email</h2>' +
      '        <a href="mailto:inquiry@torontocupcake.com" class="contact-card__email">inquiry@torontocupcake.com</a>' +
      '      </div>' +
      '      <hr class="contact-card__divider">' +
      '      <div class="contact-card__section">' +
      '        <h2 class="contact-card__heading">Hours of operation</h2>' +
      '        <ul class="contact-card__list contact-card__list--hours">' +
      '          <li class="contact-card__item"><span class="contact-card__label">Monday – Saturday:</span><span class="contact-card__value">7am – 10pm</span></li>' +
      '          <li class="contact-card__item"><span class="contact-card__label">Sunday:</span><span class="contact-card__value">7am – 10pm <em>(no pick-ups, deliveries for 2 dozen or more)</em></span></li>' +
      '        </ul>' +
      '      </div>' +
      '    </article>' +
      '  </div>' +
      '</section>'
    );
  }
};

/* ===== CART STATE & HELPERS ===== */
var CART_STORAGE_KEY = 'tc_cart';
var cart = [];

function loadCart() {
  try {
    var saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) {
      cart = [];
      return;
    }
    var parsed = JSON.parse(saved);
    cart = Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    cart = [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (e) {
    // ignore quota errors
  }
}

function findCartItemIndex(id) {
  return cart.findIndex(function (item) { return item.id === id; });
}

function getCartTotals() {
  return cart.reduce(function (acc, item) {
    acc.count += item.quantity;
    acc.total += item.price * item.quantity;
    return acc;
  }, { count: 0, total: 0 });
}

function bumpProductAnimation(card) {
  if (!card) return;
  card.classList.remove('product-card--bump');
  // force reflow to restart animation
  void card.offsetWidth;
  card.classList.add('product-card--bump');
  setTimeout(function () {
    card.classList.remove('product-card--bump');
  }, 220);
}

function getProductFromCard(card) {
  if (!card) return null;
  var id = card.getAttribute('data-id');
  var name = card.getAttribute('data-name');
  var priceAttr = card.getAttribute('data-price');
  var image = card.getAttribute('data-image') || (card.querySelector('img') ? card.querySelector('img').getAttribute('src') : '');

  if (!id || !name || !priceAttr) return null;

  var price = parseFloat(priceAttr);
  if (isNaN(price)) return null;

  return {
    id: String(id),
    name: name,
    price: price,
    image: image || '',
    quantity: 1
  };
}

function updateCartUI() {
  var modal = document.querySelector('[data-cart-modal]');
  if (!modal) return;

  var itemsList = modal.querySelector('[data-cart-items]');
  var totalEl = modal.querySelector('[data-cart-total]');
  var countEl = document.querySelector('[data-cart-count]');

  if (!itemsList) return;

  itemsList.innerHTML = '';

  cart.forEach(function (item) {
    var li = document.createElement('li');
    li.className = 'cart-modal__item';
    li.setAttribute('data-cart-item-id', item.id);

    li.innerHTML =
      '<img src="' + (item.image || '') + '" alt="' + item.name + '" class="cart-modal__item-image">' +
      '<div class="cart-modal__item-info">' +
      '  <h3 class="cart-modal__item-name">' + item.name + '</h3>' +
      '  <div class="cart-modal__item-meta">' +
      '    <span class="cart-modal__item-price">$' + item.price.toFixed(2) + '</span>' +
      '    <div class="cart-modal__quantity">' +
      '      <button class="cart-modal__quantity-btn" type="button" data-cart-decrease>-</button>' +
      '      <span class="cart-modal__quantity-value">' + item.quantity + '</span>' +
      '      <button class="cart-modal__quantity-btn" type="button" data-cart-increase>+</button>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<button class="cart-modal__remove" type="button" data-cart-remove>Remove</button>';

    itemsList.appendChild(li);
  });

  var totals = getCartTotals();

  if (totalEl) {
    totalEl.textContent = '$' + totals.total.toFixed(2);
  }

  if (countEl) {
    countEl.textContent = totals.count;
  }
}

function addToCart(product, cardElement) {
  if (!product) return;

  var index = findCartItemIndex(product.id);
  if (index > -1) {
    cart[index].quantity += product.quantity || 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: product.quantity || 1
    });
  }

  saveCart();
  updateCartUI();
  if (cardElement) bumpProductAnimation(cardElement);
}

function removeFromCart(id) {
  var index = findCartItemIndex(id);
  if (index === -1) return;
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function changeCartQuantity(id, delta) {
  var index = findCartItemIndex(id);
  if (index === -1) return;
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  updateCartUI();
}

/* ===== HASH ROUTING & PAGE SWAPPING ===== */
(function initRouter() {
  var root = document.querySelector('[data-page-root]');
  if (!root) return;

  function getPageFromHash() {
    var hash = (window.location.hash || '#home').slice(1).toLowerCase();
    return hash === 'home' || hash === 'menu' ? 'home' : (hash === 'about' ? 'about' : hash === 'contacts' ? 'contacts' : 'home');
  }

  function renderPage(pageId) {
    var template = PAGE_TEMPLATES[pageId];
    if (!template) template = PAGE_TEMPLATES.home;

    root.classList.add('is-transitioning');
    setTimeout(function () {
      root.innerHTML = template();
      root.classList.remove('is-transitioning');
      document.title = (pageId === 'home' ? 'Toronto Cupcake — Handcrafted Gourmet Cupcakes' : pageId === 'about' ? 'About Us — Toronto Cupcake' : 'Contacts — Toronto Cupcake');
      updateActiveNav(pageId);
      initPageFeatures();
    }, 150);
  }

  function updateActiveNav(pageId) {
    var links = document.querySelectorAll('[data-nav-link]');
    links.forEach(function (link) {
      var href = (link.getAttribute('href') || '').slice(1).toLowerCase();
      var isActive = (href === 'home' || href === 'menu') && pageId === 'home' || href === pageId;
      link.classList.toggle('nav__link--active', isActive);
    });
  }

  function handleNavClick(e) {
    var link = e.target.closest('[data-nav-link]');
    if (!link) return;
    var href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      var pageId = href.slice(1).toLowerCase();
      pageId = pageId === 'menu' ? 'home' : pageId || 'home';
      if (pageId === 'home') window.location.hash = 'home';
      else window.location.hash = pageId;
      renderPage(pageId);
    }
  }

  function onHashChange() {
    renderPage(getPageFromHash());
  }

  document.addEventListener('click', handleNavClick);
  window.addEventListener('hashchange', onHashChange);

  onHashChange();
})();

/* ===== INIT PAGE-SPECIFIC FEATURES (slider, carousel, fade-in) ===== */
function initPageFeatures() {
  initHeroSlider();
  initPopularCarousel();
  initScrollFadeIn();
  initAddToCartButtons();
}

function initHeroSlider() {
  var slider = document.querySelector('[data-hero-slider]');
  if (!slider) return;

  var slides = Array.from(slider.querySelectorAll('.hero__slide'));
  var prevBtn = slider.querySelector('[data-hero-prev]');
  var nextBtn = slider.querySelector('[data-hero-next]');

  if (!slides.length || !prevBtn || !nextBtn) return;

  var currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('hero__slide--active', i === currentIndex);
    });
  }

  prevBtn.onclick = function () { showSlide(currentIndex - 1); };
  nextBtn.onclick = function () { showSlide(currentIndex + 1); };
}

function initPopularCarousel() {
  var viewport = document.querySelector('[data-popular-viewport]');
  var track = viewport ? viewport.querySelector('.popular__track') : null;
  var prevBtn = document.querySelector('[data-popular-prev]');
  var nextBtn = document.querySelector('[data-popular-next]');

  if (!viewport || !track || !prevBtn || !nextBtn) return;

  function getScrollAmount() {
    var firstCard = track.querySelector('.product-card');
    if (!firstCard) return 300;
    var style = getComputedStyle(track);
    var gap = parseFloat(style.gap) || 20;
    return firstCard.offsetWidth + gap;
  }

  prevBtn.onclick = function () { track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' }); };
  nextBtn.onclick = function () { track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' }); };
}

function initScrollFadeIn() {
  var elements = document.querySelectorAll('[data-fade-in]');
  if (!elements.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
      });
    },
    { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.1 }
  );

  elements.forEach(function (el) { observer.observe(el); });
}

function initAddToCartButtons() {
  var cards = document.querySelectorAll('.product-card');
  if (!cards.length) return;

  cards.forEach(function (card) {
    var button = card.querySelector('.add-to-cart');
    if (!button) return;

    // Avoid duplicate listeners on re-render
    button.addEventListener('click', function () {
      var product = getProductFromCard(card);
      if (!product) return;
      addToCart(product, card);
    });
  });
}

/* ===== CART MODAL ===== */
(function initCartModal() {
  var cartButton = document.querySelector('.header__cart');
  var modal = document.querySelector('[data-cart-modal]');

  if (!cartButton || !modal) return;

  var overlay = modal.querySelector('[data-cart-overlay]');
  var closeBtn = modal.querySelector('[data-cart-close]');
  var itemsList = modal.querySelector('[data-cart-items]');

  loadCart();
  updateCartUI();

  function openModal() {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  cartButton.addEventListener('click', function () {
    if (modal.classList.contains('is-open')) closeModal();
    else openModal();
  });

  if (overlay) {
    overlay.addEventListener('click', closeModal);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (itemsList) {
    itemsList.addEventListener('click', function (e) {
      var itemEl = e.target.closest('.cart-modal__item');
      if (!itemEl) return;
      var id = itemEl.getAttribute('data-cart-item-id');
      if (!id) return;

      if (e.target.closest('[data-cart-remove]')) {
        removeFromCart(id);
        return;
      }

      if (e.target.closest('[data-cart-increase]')) {
        changeCartQuantity(id, 1);
        return;
      }

      if (e.target.closest('[data-cart-decrease]')) {
        changeCartQuantity(id, -1);
        return;
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  updateCartUI();
})();

/* ===== MOBILE MENU TOGGLE ===== */
(function initMobileMenu() {
  var burger = document.querySelector('[data-burger]');
  var nav = document.querySelector('[data-nav]');
  var body = document.body;

  if (!burger || !nav) return;

  function closeMenu() {
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    body.style.overflow = '';
  }

  burger.addEventListener('click', function () {
    if (nav.classList.contains('is-open')) closeMenu();
    else {
      burger.setAttribute('aria-expanded', 'true');
      nav.classList.add('is-open');
      body.style.overflow = 'hidden';
    }
  });

  nav.addEventListener('click', function (e) {
    if (e.target.closest('.nav__link') && window.matchMedia('(max-width: 768px)').matches) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) closeMenu();
  });

  window.addEventListener('resize', function () {
    if (window.matchMedia('(min-width: 769px)').matches) closeMenu();
  });
})();

/* ===== FOCUS ENHANCEMENTS (event delegation for dynamic content) ===== */
(function initFocusEnhancements() {
  var selector = '.footer__button, .header__cart, .nav__link, .footer__social-link, .hero__arrow, .popular__arrow, [data-nav-link]';

  document.addEventListener('focusin', function (e) {
    if (e.target.matches && e.target.matches(selector)) {
      e.target.style.outline = '2px solid #D4A5A5';
      e.target.style.outlineOffset = '2px';
    }
  });

  document.addEventListener('focusout', function (e) {
    if (e.target.matches && e.target.matches(selector)) {
      e.target.style.outline = '';
      e.target.style.outlineOffset = '';
    }
  });
})();
