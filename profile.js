// Read saved data safely so an old or incomplete entry cannot break sign in.
function getSavedList(key) {
    try {
        const saved = JSON.parse(localStorage.getItem(key));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function getSessionUser() {
    try {
        return JSON.parse(sessionStorage.getItem("localVibeUser"));
    } catch (error) {
        return null;
    }
}

const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("loginForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const password = document.getElementById("signup-password").value;
        const confirmPassword = document.getElementById("signup-confirm").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        const account = {
            name: document.getElementById("signup-name").value.trim(),
            email: document.getElementById("signup-email").value.trim().toLowerCase(),
            password: password
        };

        const accounts = getSavedList("localVibeAccounts");
        const exists = accounts.some(function(user) {
            return user.email && user.email.trim().toLowerCase() === account.email;
        });

        if (exists) {
            alert("This email is already registered. Please sign in.");
            return;
        }

        accounts.push(account);
        localStorage.setItem("localVibeAccounts", JSON.stringify(accounts));

        alert("Account created. Please sign in.");
        window.location.href = "signin.html";
    });
}

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("userId").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const accounts = getSavedList("localVibeAccounts");

        const user = accounts.find(function(account) {
            return account.email &&
                account.email.trim().toLowerCase() === email &&
                account.password === password;
        });

        if (!user) {
            alert("Incorrect email or password. Please register first.");
            return;
        }

        // Save the signed-in customer before opening the profile page.
        sessionStorage.setItem("localVibeUser", JSON.stringify(user));
        window.location.assign("profile.html");
    });
}

// Customer profile page
const profilePage = document.getElementById("sideName");

if (profilePage) {
    const user = getSessionUser();

    if (!user) {
        window.location.replace("signin.html");
    } else {
        const setText = function(id, value) {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        };

        setText("sideName", user.name || "Customer");
        setText("sideEmail", user.email || "");
        setText("avatar", (user.name || "U").charAt(0).toUpperCase());
        setText("fullName", user.name || "Not provided");
        setText("email", user.email || "Not provided");
        setText("phone", user.phone || "Not provided");
        setText("address", user.address || "Not provided");

        const cart = getSavedList("cart");
        const orders = getSavedList("localVibeOrders");

        setText("cartCount", cart.length);
        setText("orderCount", orders.length);

        const recentOrders = document.getElementById("recentOrders");

        if (recentOrders && orders.length > 0) {
            recentOrders.innerHTML = "";

            orders.slice(-3).reverse().forEach(function(order) {
                const orderLine = document.createElement("p");
                orderLine.className = "muted";
                orderLine.textContent = "Order #" + (order.id || "") + " - " + (order.status || "Placed");
                recentOrders.appendChild(orderLine);
            });
        }

        const logout = document.getElementById("logout");
        if (logout) {
            logout.addEventListener("click", function() {
                sessionStorage.removeItem("localVibeUser");
            });
        }
    }
}

// Vendor sign-up
const vendorSignupForm = document.getElementById("vendorSignupForm");

if (vendorSignupForm) {
    vendorSignupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const vendor = {
            storeName: document.getElementById("storeName").value.trim(),
            name: document.getElementById("vendorName").value.trim(),
            email: document.getElementById("newVendorEmail").value.trim().toLowerCase(),
            phone: document.getElementById("vendorPhone").value.trim(),
            location: document.getElementById("vendorLocation").value.trim(),
            password: document.getElementById("newVendorPassword").value
        };

        const vendors = getSavedList("localVibeVendors");
        const alreadyRegistered = vendors.some(function(item) {
            return item.email && item.email.trim().toLowerCase() === vendor.email;
        });

        if (alreadyRegistered) {
            alert("This email is already registered. Please sign in.");
            window.location.href = "vendor_signin.html";
            return;
        }

        vendors.push(vendor);
        localStorage.setItem("localVibeVendors", JSON.stringify(vendors));
        sessionStorage.setItem("localVibeVendor", JSON.stringify(vendor));
        window.location.href = "vendorsdashboard.html";
    });
}

// Vendor sign-in
const vendorLoginForm = document.getElementById("vendorLoginForm");

if (vendorLoginForm) {
    vendorLoginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("vendorEmail").value.trim().toLowerCase();
        const password = document.getElementById("vendorPassword").value;
        const vendors = getSavedList("localVibeVendors");

        const vendor = vendors.find(function(item) {
            return item.email &&
                item.email.trim().toLowerCase() === email &&
                item.password === password;
        });

        if (!vendor) {
            alert("Vendor account not found or password is incorrect. Please sign up first.");
            return;
        }

        sessionStorage.setItem("localVibeVendor", JSON.stringify(vendor));
        window.location.href = "vendorsdashboard.html";
    });
}

// Protect the vendor dashboard and show the signed-in vendor's details.
const vendorDashboard = document.getElementById("vendorDashboard");

if (vendorDashboard) {
    let activeVendor = null;

    try {
        activeVendor = JSON.parse(sessionStorage.getItem("localVibeVendor"));
    } catch (error) {
        activeVendor = null;
    }

    if (!activeVendor) {
        window.location.replace("vendor_signin.html");
    } else {
        const setText = function(id, value) {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value || "";
            }
        };

        setText("vendorWelcome", "Welcome, " + (activeVendor.name || "Vendor") + "!");
        setText("vendorStoreName", activeVendor.storeName);
        setText("vendorOwnerName", activeVendor.name);
        setText("vendorEmailDetail", activeVendor.email);
        setText("vendorPhoneDetail", activeVendor.phone);
        setText("vendorLocationDetail", activeVendor.location);

        const vendorLogout = document.getElementById("vendorLogout");
        if (vendorLogout) {
            vendorLogout.addEventListener("click", function() {
                sessionStorage.removeItem("localVibeVendor");
                window.location.href = "index.html";
            });
        }
    }
}
