"use strict";

// Product prices are stored in sen so the total uses whole-number arithmetic.
const products = {
  mouse: { name: "Wireless Mouse", price: 3900 },
  hub: { name: "USB-C Hub", price: 8900 },
  stand: { name: "Laptop Stand", price: 5900 }
};
const cart = new Map();
const cartCount = document.getElementById("cart-count");
const cartTrigger = document.getElementById("cart-trigger");
const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartTotal = document.getElementById("cart-total");
const clearCart = document.getElementById("clear-cart");
const toastMessage = document.getElementById("toast-message");
const toast = bootstrap.Toast.getOrCreateInstance(document.getElementById("cart-toast"), { delay: 2800 });

function formatPrice(sen) {
  return `RM ${(sen / 100).toFixed(2)}`;
}

// Rebuild the modal and keep the visible and accessible cart counts in sync.
function updateCart() {
  let count = 0;
  let total = 0;
  cartItems.replaceChildren();

  cart.forEach((quantity, key) => {
    const product = products[key];
    const subtotal = quantity * product.price;
    count += quantity;
    total += subtotal;

    const row = document.createElement("li");
    row.className = "list-group-item cart-line";
    const details = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = product.name;
    const quantityText = document.createElement("span");
    quantityText.className = "cart-quantity";
    quantityText.textContent = `${quantity} × ${formatPrice(product.price)}`;
    details.append(name, quantityText);

    const amount = document.createElement("span");
    amount.className = "cart-subtotal";
    amount.textContent = formatPrice(subtotal);
    row.append(details, amount);
    cartItems.append(row);
  });

  cartCount.textContent = count;
  cartTrigger.setAttribute("aria-label", `View cart, ${count} ${count === 1 ? "item" : "items"}`);
  cartTotal.textContent = formatPrice(total);
  cartEmpty.hidden = count > 0;
  cartItems.hidden = count === 0;
  clearCart.disabled = count === 0;
}

// Add one item and show the Bootstrap toast without opening the cart modal.
document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.product;
    cart.set(key, (cart.get(key) || 0) + 1);
    updateCart();
    toastMessage.textContent = `${products[key].name} was added to your cart.`;
    toast.show();
  });
});
clearCart.addEventListener("click", () => {
  cart.clear();
  updateCart();
  document.querySelector("#cart-modal .btn-close").focus();
});
updateCart();

// Update the active link as the visitor scrolls, and close the menu on mobile.
const navbar = document.getElementById("tech-nav");
const menu = document.getElementById("tech-menu");
const navLinks = Array.from(menu.querySelectorAll(".nav-link"));
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href")));

function updateNavigation() {
  let current = sections[0];
  const threshold = navbar.getBoundingClientRect().bottom + 55;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= threshold) current = section;
  });
  if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight) {
    current = sections[sections.length - 1];
  }
  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current.id}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function goToSection(hash) {
  const target = document.querySelector(hash);
  function jump() {
    if (location.hash !== hash) location.hash = hash;
    else target.scrollIntoView();
    target.focus({ preventScroll: true });
  }

  if (window.innerWidth < 992 && menu.classList.contains("show")) {
    menu.addEventListener("hidden.bs.collapse", jump, { once: true });
    bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
  } else {
    jump();
  }
}

navbar.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (window.innerWidth < 992 && menu.classList.contains("show")) {
      event.preventDefault();
      goToSection(link.hash);
    }
  });
});
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();
document.getElementById("footer-year").textContent = new Date().getFullYear();

// Keep the original contact form as a local demonstration with valid email input.
const form = document.getElementById("tech-contact");
const nameField = document.getElementById("contact-name");
const result = document.getElementById("contact-result");
nameField.addEventListener("input", () => {
  nameField.setCustomValidity(nameField.value.trim() ? "" : "Enter your name.");
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  result.hidden = true;
  nameField.setCustomValidity(nameField.value.trim() ? "" : "Enter your name.");
  form.classList.add("was-validated");
  if (!form.checkValidity()) {
    form.querySelector(":invalid").focus();
    return;
  }
  form.reset();
  form.classList.remove("was-validated");
  result.textContent = "Demo message ready. No information was sent.";
  result.hidden = false;
});
