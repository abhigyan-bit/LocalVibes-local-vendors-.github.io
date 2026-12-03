var CART_KEY = "cart";

function getCart() {
    var saved = localStorage.getItem(CART_KEY);
    if (saved) {
        return JSON.parse(saved);
    }
    return [];
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateHeaderCartCount(cart);
}

function parsePrice(priceText) {
    var cleanText = priceText.replace("INR", "").replace("₹", "").trim();
    var num = parseFloat(cleanText);
    if (isNaN(num)) {
        return 0;
    }
    return num;
}

function updateHeaderCartCount(cart) {
    if (!cart) {
        cart = getCart();
    }
    var countEl = document.getElementById("cart-count");
    if (!countEl) {
        return;
    }

    var totalItems = 0;
    for (var i = 0; i < cart.length; i++) {
        totalItems = totalItems + cart[i].quantity;
    }
    countEl.innerText = totalItems;
}

var addButtons = document.querySelectorAll(".product_card button");

for (var i = 0; i < addButtons.length; i++) {
    (function (button, index) {
        button.addEventListener("click", function () {
            var card = button.parentElement;
            var nameEl = card.querySelector("h3");
            var priceEl = card.querySelector(".price");
            var imgEl = card.querySelector("img");

            var name = nameEl ? nameEl.innerText.trim() : "Product";
            var priceText = priceEl ? priceEl.innerText.trim() : "INR 0";
            var price = parsePrice(priceText);
            var image = imgEl ? imgEl.getAttribute("src") : "";
            var id = "product-" + index + "-" + name.toLowerCase();

            var cart = getCart();
            var found = false;

            for (var k = 0; k < cart.length; k++) {
                if (cart[k].id === id) {
                    cart[k].quantity = cart[k].quantity + 1;
                    found = true;
                    break;
                }
            }

            if (!found) {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });
            }

            saveCart(cart);
            button.innerText = "Added!";
            setTimeout(function () {
                button.innerText = "Add to Cart";
            }, 800);
        });
    })(addButtons[i], i);
}

updateHeaderCartCount();
