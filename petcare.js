
const cats = [
    {
        id: 1,
        name: "Luna",
        breed: "Persian",
        age: "4 months",
        gender: "Female",
        personality: "calm",
        tag: "Gentle Companion",
        price: 45000,
        image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=85",
        description: "A gentle and affectionate companion who enjoys a peaceful environment."
    },
    {
        id: 2,
        name: "Milo",
        breed: "British Shorthair",
        age: "5 months",
        gender: "Male",
        personality: "friendly",
        tag: "Family Friendly",
        price: 55000,
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=85",
        description: "A relaxed, friendly cat who enjoys attention and comfortable spaces."
    },
    {
        id: 3,
        name: "Bella",
        breed: "Ragdoll",
        age: "3 months",
        gender: "Female",
        personality: "friendly",
        tag: "Sweet Nature",
        price: 65000,
        image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=85",
        description: "A sweet-natured companion who loves gentle interaction and company."
    },
    {
        id: 4,
        name: "Oliver",
        breed: "Maine Coon",
        age: "6 months",
        gender: "Male",
        personality: "playful",
        tag: "Playful Friend",
        price: 70000,
        image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=85",
        description: "An energetic and curious cat who loves toys and exploring."
    },
    {
        id: 5,
        name: "Cleo",
        breed: "Siamese",
        age: "4 months",
        gender: "Female",
        personality: "playful",
        tag: "Curious Explorer",
        price: 50000,
        image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=800&q=85",
        description: "An intelligent and curious cat who enjoys interaction and playtime."
    },
    {
        id: 6,
        name: "Leo",
        breed: "Domestic Shorthair",
        age: "5 months",
        gender: "Male",
        personality: "calm",
        tag: "Easygoing Friend",
        price: 30000,
        image: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=85",
        description: "A relaxed companion who appreciates a quiet, caring home."
    }
];

// These are demonstration listings. Replace them with verified,
// available cats and accurate health, age and vaccination information.
let cart = [];
let activeFilter = "all";

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartEmpty = document.getElementById("cartEmpty");
const cartTotal = document.getElementById("cartTotal");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutButton = document.getElementById("checkoutButton");
const checkoutModal = document.getElementById("checkoutModal");
const successModal = document.getElementById("successModal");
const checkoutForm = document.getElementById("checkoutForm");
const toast = document.getElementById("toast");

const money = (amount) =>
    new Intl.NumberFormat("en-PK", {
        style: "currency",
        currency: "PKR",
        maximumFractionDigits: 0
    }).format(amount);

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function renderCats() {
    const searchTerm = document.getElementById("searchInput").value
        .trim()
        .toLowerCase();

    const filteredCats = cats.filter((cat) => {
        const matchesFilter =
            activeFilter === "all" || cat.personality === activeFilter;

        const matchesSearch =
            `${cat.name} ${cat.breed} ${cat.personality}`
                .toLowerCase()
                .includes(searchTerm);

        return matchesFilter && matchesSearch;
    });

    productGrid.innerHTML = filteredCats.map((cat) => `
        <article class="product-card">
            <div class="product-image-wrap">
                <img
                    class="product-image"
                    src="${cat.image}"
                    alt="${cat.name}, ${cat.breed} cat"
                    loading="lazy"
                >
                <span class="product-tag">${cat.tag}</span>
            </div>

            <div class="product-info">
                <div class="product-topline">
                    <h3>${cat.name}</h3>
                    <span class="product-age">${cat.age}</span>
                </div>

                <p class="product-description">${cat.description}</p>

                <div class="product-meta">
                    <span>${cat.breed}</span>
                    <span>${cat.gender}</span>
                </div>

                <div class="product-bottom">
                    <span class="product-price">${money(cat.price)}</span>
                    <button
                        class="add-cart-btn"
                        data-add="${cat.id}"
                        type="button"
                    >
                        + Add to Cart
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    document.getElementById("emptyMessage").hidden = filteredCats.length !== 0;
}

function addToCart(catId) {
    const cat = cats.find((item) => item.id === catId);

    if (!cat) return;

    // Each listing represents one individual cat, so it can only
    // be added once to the cart.
    if (cart.some((item) => item.id === catId)) {
        showToast("This cat is already in your cart.");
        return;
    }

    cart.push(cat);
    renderCart();
    showToast(`${cat.name} added to your cart.`);
}

function removeFromCart(catId) {
    cart = cart.filter((item) => item.id !== catId);
    renderCart();
    showToast("Item removed from your cart.");
}

function getCartTotal() {
    return cart.reduce((total, item) => total + item.price, 0);
}

function renderCart() {
    cartCount.textContent = cart.length;
    cartTotal.textContent = money(getCartTotal());
    checkoutTotal.textContent = money(getCartTotal());

    cartEmpty.style.display = cart.length ? "none" : "flex";
    cartItems.innerHTML = cart.map((cat) => `
        <div class="cart-item">
            <img src="${cat.image}" alt="${cat.name}">
            <div>
                <h3>${cat.name}</h3>
                <p>${money(cat.price)}</p>
            </div>
            <button
                class="remove-item"
                data-remove="${cat.id}"
                type="button"
            >
                Remove
            </button>
        </div>
    `).join("");

    checkoutButton.disabled = cart.length === 0;
}

function openCart() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("show");
    cartDrawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
}

function closeCart() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("show");
    cartDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
}

function openCheckout() {
    if (cart.length === 0) {
        showToast("Please add a cat to your cart first.");
        return;
    }

    closeCart();
    checkoutTotal.textContent = money(getCartTotal());
    checkoutModal.classList.add("show");
    document.body.classList.add("no-scroll");
}

function closeCheckout() {
    checkoutModal.classList.remove("show");
    document.body.classList.remove("no-scroll");
}

function closeSuccess() {
    successModal.classList.remove("show");
    document.body.classList.remove("no-scroll");
}

function updatePaymentNote() {
    const method = document.getElementById("paymentMethod").value;
    const note = document.getElementById("paymentNote");

    if (method === "Cash on Delivery") {
        note.textContent =
            "Cash on Delivery selected. Payment would be collected upon delivery after the order is verified.";
    } else if (method === "Bank Transfer") {
        note.textContent =
            "Bank Transfer selected. In a live store, verified bank account details and payment confirmation instructions must be provided by the business.";
    } else {
        note.textContent = "Select a payment method to view its instructions.";
    }
}

function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        showToast("Your cart is empty.");
        closeCheckout();
        return;
    }

    if (!checkoutForm.reportValidity()) return;

    const formData = new FormData(checkoutForm);
    const customerName = formData.get("customerName").trim();
    const paymentMethod = formData.get("payment");
    const orderNumber = "PC-" + Date.now().toString().slice(-8);
    const total = getCartTotal();

    // Demo only: this creates an on-screen confirmation.
    // A real store needs a secure backend to save and process orders.
    document.getElementById("successMessage").textContent =
        `Thank you, ${customerName}! Your order request has been received. Payment method: ${paymentMethod}. Your order total is ${money(total)}. The PetCare team would contact you to confirm availability and delivery details.`;

    document.getElementById("orderReference").textContent =
        `Order Reference: ${orderNumber}`;

    cart = [];
    renderCart();
    checkoutForm.reset();
    updatePaymentNote();
    closeCheckout();

    successModal.classList.add("show");
    document.body.classList.add("no-scroll");
}

// Product actions
productGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(Number(button.dataset.add));
});

// Cart actions
cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-remove]");
    if (button) removeFromCart(Number(button.dataset.remove));
});

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
checkoutButton.addEventListener("click", openCheckout);

document.getElementById("closeCheckout").addEventListener("click", closeCheckout);
document.getElementById("paymentMethod").addEventListener("change", updatePaymentNote);
checkoutForm.addEventListener("submit", placeOrder);

document.getElementById("finishOrder").addEventListener("click", () => {
    closeSuccess();
    document.getElementById("cats").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("searchInput").addEventListener("input", renderCats);

// Category filters
document.getElementById("filterButtons").addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    activeFilter = button.dataset.filter;

    document.querySelectorAll(".filter-btn").forEach((filterButton) => {
        filterButton.classList.toggle("active", filterButton === button);
    });

    renderCats();
});

// Mobile navigation
document.getElementById("menuToggle").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("open");
    });
});

// Close modals when clicking outside their content
checkoutModal.addEventListener("click", (event) => {
    if (event.target === checkoutModal) closeCheckout();
});

successModal.addEventListener("click", (event) => {
    if (event.target === successModal) closeSuccess();
});

// Escape key closes open panels
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeCart();
        closeCheckout();
        closeSuccess();
    }
});

document.getElementById("year").textContent = new Date().getFullYear();

renderCats();
renderCart();
updatePaymentNote();
