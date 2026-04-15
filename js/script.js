// Rwanda Student Book Exchange
// Simple and clear JavaScript for interactivity

const body = document.body;
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const themeToggle = document.querySelector('.theme-toggle');
const cartDrawer = document.getElementById('cartDrawer');
const cartOpenButtons = document.querySelectorAll('[data-open-cart]');
const cartCloseButton = document.querySelector('.cart-close');
const cartItemsContainer = document.querySelector('.cart-items');
const cartTotal = document.querySelector('.cart-total');
const clearCartButton = document.querySelector('.clear-cart');
const cartCountElements = document.querySelectorAll('.cart-count');
const slides = document.querySelectorAll('.slide');
const slideButtons = document.querySelectorAll('[data-slide]');
const productModal = document.getElementById('productModal');
const modalCloseButton = document.querySelector('.modal-close');
const modalTitle = document.getElementById('productModalTitle');
const modalText = document.getElementById('productModalText');

// Product text used by the details modal
const productDetails = {
  'chemistry-s4': 'A Rwanda Education Board chemistry textbook prepared for Senior 4 students.',
  'chemistry-s5': 'A Senior 5 chemistry book with lessons, examples, and practical guidance.',
  'chemistry-s6': 'A Senior 6 chemistry student book designed for advanced chemistry learning.',
  'chemistry-s123': 'A chemistry book for S1, S2, and S3 learners building a strong science foundation.',
  'physical-chem-guide': 'An advanced level chemistry guide focused on physical chemistry topics and exam preparation.',
  'calculator-fx82': 'A reliable calculator suitable for mathematics, physics, and chemistry students.'
};

// Toggle mobile navigation
if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Load saved theme
const savedTheme = localStorage.getItem('rsbe-theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-mode');
}

function updateThemeButton() {
  if (themeToggle) {
    themeToggle.textContent = body.classList.contains('dark-mode') ? 'Light Mode' : 'Dark Mode';
  }
}

updateThemeButton();

// Switch theme
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const newTheme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('rsbe-theme', newTheme);
    updateThemeButton();
  });
}

// Show current year in the footer
const yearElements = document.querySelectorAll('.year-placeholder');
yearElements.forEach((item) => {
  item.textContent = new Date().getFullYear();
});

// Dynamic greeting on the home page
const greetingElement = document.getElementById('greeting');
if (greetingElement) {
  const currentHour = new Date().getHours();
  let greeting = 'Good day, student!';

  if (currentHour < 12) {
    greeting = 'Good morning, student!';
  } else if (currentHour < 18) {
    greeting = 'Good afternoon, student!';
  } else {
    greeting = 'Good evening, student!';
  }

  greetingElement.textContent = greeting;
}

// Slider logic
let currentSlide = 0;

function showSlide(index) {
  if (!slides.length) {
    return;
  }

  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle('active', slideIndex === currentSlide);
  });
}

slideButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.dataset.slide === 'next') {
      showSlide(currentSlide + 1);
    } else {
      showSlide(currentSlide - 1);
    }
  });
});

if (slides.length) {
  setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000);
}

// Open product details modal
function openModal(productId) {
  if (!productModal || !modalTitle || !modalText) {
    return;
  }

  const titleElement = document.querySelector(`[data-product="${productId}"]`)?.closest('.product-card')?.querySelector('h3');
  modalTitle.textContent = titleElement ? titleElement.textContent : 'Product Details';
  modalText.textContent = productDetails[productId] || 'This item is available on the Rwanda Student Book Exchange marketplace.';
  productModal.classList.add('show');
  productModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  if (!productModal) {
    return;
  }

  productModal.classList.remove('show');
  productModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.product-detail').forEach((button) => {
  button.addEventListener('click', () => {
    openModal(button.dataset.product);
  });
});

if (modalCloseButton) {
  modalCloseButton.addEventListener('click', closeModal);
}

if (productModal) {
  productModal.addEventListener('click', (event) => {
    if (event.target === productModal) {
      closeModal();
    }
  });
}

// Cart helpers
function getCart() {
  return JSON.parse(localStorage.getItem('rsbe-cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('rsbe-cart', JSON.stringify(cart));
}

function formatRwf(value) {
  return `RWF ${Number(value).toLocaleString()}`;
}

function updateCartUI() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  cartCountElements.forEach((item) => {
    item.textContent = cart.length;
  });

  if (cartTotal) {
    cartTotal.textContent = formatRwf(total);
  }

  if (!cartItemsContainer) {
    return;
  }

  if (!cart.length) {
    cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty. Add books from the shop page.</p>';
    return;
  }

  cartItemsContainer.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>${formatRwf(item.price)}</p>
      </div>
      <button type="button" data-remove-index="${index}">Remove</button>
    </div>
  `).join('');

  cartItemsContainer.querySelectorAll('[data-remove-index]').forEach((button) => {
    button.addEventListener('click', () => {
      removeFromCart(Number(button.dataset.removeIndex));
    });
  });
}

function addToCart(item) {
  const cart = getCart();
  cart.push(item);
  saveCart(cart);
  updateCartUI();
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  updateCartUI();
}

function clearCart() {
  saveCart([]);
  updateCartUI();
}

function openCart() {
  if (!cartDrawer) {
    return;
  }

  cartDrawer.classList.add('show');
  cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  if (!cartDrawer) {
    return;
  }

  cartDrawer.classList.remove('show');
  cartDrawer.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.add-cart').forEach((button) => {
  button.addEventListener('click', () => {
    addToCart({
      id: button.dataset.id,
      name: button.dataset.name,
      price: button.dataset.price
    });

    openCart();
  });
});

cartOpenButtons.forEach((button) => {
  button.addEventListener('click', openCart);
});

if (cartCloseButton) {
  cartCloseButton.addEventListener('click', closeCart);
}

if (clearCartButton) {
  clearCartButton.addEventListener('click', clearCart);
}

if (cartDrawer) {
  cartDrawer.addEventListener('click', (event) => {
    if (event.target === cartDrawer) {
      closeCart();
    }
  });
}

updateCartUI();

// Close popup areas with Escape key
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
    closeCart();
  }
});

// Simple email check
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Reusable form validation
function validateForm(fields, feedbackElement) {
  let hasError = false;

  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    const errorElement = input.parentElement.querySelector('.error-message') || input.nextElementSibling;

    if (errorElement) {
      errorElement.textContent = '';
    }

    const value = input.value.trim();

    if (!value) {
      if (errorElement) {
        errorElement.textContent = field.requiredMessage;
      }
      hasError = true;
      return;
    }

    if (field.validate && !field.validate(value)) {
      if (errorElement) {
        errorElement.textContent = field.validateMessage;
      }
      hasError = true;
    }
  });

  if (hasError) {
    feedbackElement.textContent = 'Please correct the highlighted fields and try again.';
    feedbackElement.className = 'form-feedback error';
    return false;
  }

  feedbackElement.className = 'form-feedback success';
  return true;
}

// Contact form validation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const feedback = document.getElementById('contactFeedback');
    const isValid = validateForm([
      {
        id: 'contact-name',
        requiredMessage: 'Please enter your full name.'
      },
      {
        id: 'contact-email',
        requiredMessage: 'Please enter your email address.',
        validate: validateEmail,
        validateMessage: 'Please enter a valid email address.'
      },
      {
        id: 'contact-subject',
        requiredMessage: 'Please enter a subject.'
      },
      {
        id: 'contact-message',
        requiredMessage: 'Please enter your message.'
      }
    ], feedback);

    if (isValid) {
      feedback.textContent = 'Your message was validated successfully. In a real website, it would now be sent.';
      contactForm.reset();
    }
  });
}

// Sell form validation
const sellForm = document.getElementById('sellForm');
if (sellForm) {
  sellForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const feedback = document.getElementById('sellFeedback');
    const isValid = validateForm([
      {
        id: 'seller-name',
        requiredMessage: 'Please enter your full name.'
      },
      {
        id: 'seller-email',
        requiredMessage: 'Please enter your email address.',
        validate: validateEmail,
        validateMessage: 'Please enter a valid email address.'
      },
      {
        id: 'book-title',
        requiredMessage: 'Please enter the book title.'
      },
      {
        id: 'price',
        requiredMessage: 'Please enter the price.',
        validate: (value) => Number(value) >= 1000,
        validateMessage: 'Price must be at least RWF 1,000.'
      },
      {
        id: 'condition',
        requiredMessage: 'Please select the condition.'
      },
      {
        id: 'category',
        requiredMessage: 'Please select a category.'
      },
      {
        id: 'description',
        requiredMessage: 'Please enter a short description.'
      }
    ], feedback);

    if (isValid) {
      feedback.textContent = 'Listing submitted successfully. In a real marketplace, the book would be reviewed and published.';
      sellForm.reset();
    }
  });
}
