var searchInput = document.getElementById("search");
var searchForm = document.querySelector("header form");
var productCards = document.querySelectorAll(".product_card");

var noResultsMsg = document.createElement("p");
noResultsMsg.innerText = "No matching products found.";
noResultsMsg.style.display = "none";
noResultsMsg.style.textAlign = "center";
noResultsMsg.style.fontSize = "18px";
noResultsMsg.style.fontWeight = "bold";
noResultsMsg.style.margin = "20px 0";
noResultsMsg.style.color = "#2b1640";

var productGrid = document.querySelector(".product_grid");
if (productGrid) {
    productGrid.after(noResultsMsg);
}

function filterProducts() {
    if (!searchInput) {
        return;
    }

    var query = searchInput.value.toLowerCase().trim();
    var visibleCount = 0;

    for (var i = 0; i < productCards.length; i++) {
        var titleEl = productCards[i].querySelector("h3");
        var titleText = titleEl ? titleEl.innerText.toLowerCase() : "";

        if (query === "" || titleText.indexOf(query) !== -1) {
            productCards[i].style.display = "";
            visibleCount++;
        } else {
            productCards[i].style.display = "none";
        }
    }

    if (visibleCount === 0) {
        noResultsMsg.style.display = "block";
    } else {
        noResultsMsg.style.display = "none";
    }
}

if (searchInput) {
    searchInput.removeAttribute("required");
    searchInput.addEventListener("input", filterProducts);
}

if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        filterProducts();
    });
}

var toastEl = document.createElement("div");
toastEl.style.position = "fixed";
toastEl.style.bottom = "20px";
toastEl.style.right = "20px";
toastEl.style.backgroundColor = "#7546a8";
toastEl.style.color = "#ffffff";
toastEl.style.padding = "12px 16px";
toastEl.style.borderRadius = "8px";
toastEl.style.fontWeight = "bold";
toastEl.style.display = "none";
toastEl.style.transition = "opacity 0.25s ease";
document.body.appendChild(toastEl);

var toastTimer;
function showToast(msg) {
    toastEl.innerText = msg;
    toastEl.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toastEl.style.display = "none";
    }, 2000);
}

for (var j = 0; j < productCards.length; j++) {
    (function (card) {
        var btn = card.querySelector("button");
        if (btn) {
            btn.addEventListener("click", function () {
                var nameEl = card.querySelector("h3");
                var itemName = nameEl ? nameEl.innerText : "Item";
                showToast('Added "' + itemName + '" to cart');
            });
        }
    })(productCards[j]);
}
