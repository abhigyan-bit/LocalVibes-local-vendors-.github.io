const CART_KEY = "cart";

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateHeaderCartCount(cart);
}

function parsePrice(priceText) {
  const numeric = priceText.replace(/[^0-9.]/g, "");
  return Number(numeric) || 0;
}

function updateHeaderCartCount(cart = getCart()) {
  const countEl = document.getElementById("cart-count");
  if (!countEl) return;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countEl.textContent = totalItems;
}

document.querySelectorAll(".product_card button").forEach((button, index) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product_card");
    const name = card.querySelector("h3")?.textContent.trim() || "Product";
    const priceText = card.querySelector(".price")?.textContent.trim() || "INR 0";
    const price = parsePrice(priceText);
    const image = card.querySelector("img")?.getAttribute("src") || "";

    const id = `card-${index}-${name.toLowerCase().replace(/\s+/g, "-")}`;

    const cart = getCart();
    const existingItem = cart.find((item) => item.id === id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ id, name, price, image, quantity: 1 });
    }

    saveCart(cart);
    button.textContent = "Added!";
    setTimeout(() => {
      button.textContent = "Add to Cart";
    }, 800);
  });
});

updateHeaderCartCount();
window.addEventListener("storage", () => updateHeaderCartCount());
