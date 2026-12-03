function getSavedList(key) {
    var raw = localStorage.getItem(key);
    if (!raw) {
        return [];
    }
    var parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
        return parsed;
    }
    return [];
}

function getCurrentUser() {
    var rawUser = localStorage.getItem("localVibeUser");
    if (!rawUser) {
        return null;
    }
    return JSON.parse(rawUser);
}

// Sign up form
var signupForm = document.getElementById("signup-form");
if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var name = document.getElementById("signup-name").value.trim();
        var email = document.getElementById("signup-email").value.trim().toLowerCase();
        var password = document.getElementById("signup-password").value;
        var confirmPassword = document.getElementById("signup-confirm").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        var accounts = getSavedList("localVibeAccounts");
        var alreadyExists = false;

        for (var i = 0; i < accounts.length; i++) {
            if (accounts[i].email === email) {
                alreadyExists = true;
                break;
            }
        }

        if (alreadyExists) {
            alert("This email is already registered. Please sign in.");
            return;
        }

        accounts.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("localVibeAccounts", JSON.stringify(accounts));
        alert("Account created. Please sign in.");
        window.location.href = "signin.html";
    });
}

// Login form
var loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var email = document.getElementById("userId").value.trim().toLowerCase();
        var password = document.getElementById("password").value;
        var accounts = getSavedList("localVibeAccounts");
        var matchedUser = null;

        for (var i = 0; i < accounts.length; i++) {
            if (accounts[i].email === email && accounts[i].password === password) {
                matchedUser = accounts[i];
                break;
            }
        }

        if (!matchedUser) {
            alert("Incorrect email or password. Please register first.");
            return;
        }

        localStorage.setItem("localVibeUser", JSON.stringify(matchedUser));
        alert("Welcome, " + matchedUser.name + "!");
        window.location.href = "profile.html";
    });
}

// Profile page display (no forced redirect)
var sideName = document.getElementById("sideName");
if (sideName) {
    var user = getCurrentUser();

    if (user) {
        var displayName = user.name || "Customer";
        var displayEmail = user.email || "Not provided";

        document.getElementById("sideName").innerText = displayName;
        document.getElementById("sideEmail").innerText = displayEmail;
        document.getElementById("avatar").innerText = displayName.charAt(0).toUpperCase();
        document.getElementById("fullName").innerText = displayName;
        document.getElementById("email").innerText = displayEmail;
    }

    var cart = getSavedList("cart");
    var totalCartQty = 0;
    for (var j = 0; j < cart.length; j++) {
        totalCartQty = totalCartQty + (cart[j].quantity || 1);
    }
    document.getElementById("cartCount").innerText = totalCartQty;

    var orders = getSavedList("localVibeOrders");
    if (orders.length > 0) {
        document.getElementById("orderCount").innerText = orders.length;
        var recentBox = document.getElementById("recentOrders");
        var recentHtml = "";

        for (var k = orders.length - 1; k >= 0 && k >= orders.length - 3; k--) {
            recentHtml += '<p class="muted">Order #' + (orders[k].id || "LV1001") + " - " + (orders[k].status || "Placed") + "</p>";
        }
        recentBox.innerHTML = recentHtml;
    }

    var logoutBtn = document.getElementById("logout");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem("localVibeUser");
        });
    }
}
