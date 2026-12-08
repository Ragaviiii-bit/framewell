// ===== Shared (develop): product list and cart =====
const products = [
  { id: 1, name: "Misty Pine Forest", price: 32, category: "nature", img: "https://picsum.photos/seed/fw-forest/500/625" },
  { id: 2, name: "Night Over the City", price: 38, category: "city", img: "https://picsum.photos/seed/fw-city/500/625" },
  { id: 3, name: "Desert Lines", price: 29, category: "abstract", img: "https://picsum.photos/seed/fw-desert/500/625" },
  { id: 4, name: "Quiet Lake Morning", price: 34, category: "nature", img: "https://picsum.photos/seed/fw-lake/500/625" },
];

let cart = [];

// ===== Header (Member 1) =====

// ===== MEMBER 1: HEADER FUNCTIONALITY =====

// CART ITEM COUNT
function updateCartCount() {

    const countElement = document.getElementById("cartCount");

    if (!countElement) return;

    const totalItems = cart.reduce((total, item) => {
        return total + (item.quantity || 1);
    }, 0);

    countElement.textContent = totalItems;
}

// Make function available to other members
window.updateCartCount = updateCartCount;


// PRODUCT SEARCH
const searchInput = document.getElementById("searchInput");

function applyProductSearch() {

    const searchText = searchInput.value.toLowerCase().trim();

    const productCards = document.querySelectorAll(
        "#productGrid .product-card"
    );

    productCards.forEach(card => {

        const productName = card.textContent.toLowerCase();

        if (productName.includes(searchText)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });
}

if (searchInput) {

    searchInput.addEventListener("input", applyProductSearch);

}

// Reapply search when Member 2 renders or filters products
const productGrid = document.getElementById("productGrid");

if (productGrid) {

    const observer = new MutationObserver(() => {
        applyProductSearch();
    });

    observer.observe(productGrid, {
        childList: true,
        subtree: true
    });

}

// Initial cart count
updateCartCount();

// TODO: show the number of items in the cart on the Cart button
// TODO: filter products when typing in the search box

// ===== Products (Member 2) =====
// TODO: show a card for each product in #productGrid
// TODO: "Add to cart" adds the product to `cart`

// ===== Cart (Member 3) =====
// TODO: open / close the cart drawer
// TODO: list cart items with + / − buttons and show the subtotal

/* ===== MEMBER 2: PRODUCT DISPLAY ===== */

const productGrid = document.getElementById("productGrid");

let selectedCategory = "all";

function displayProducts() {

    productGrid.innerHTML = "";

    const filteredProducts = products.filter(product => {

        return selectedCategory === "all" ||
               product.category === selectedCategory;

    });

    filteredProducts.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <div class="product-rating">
                    ★ 4.8
                </div>

                <div class="product-bottom">

                    <span class="product-price">
                        $${product.price.toFixed(2)}
                    </span>

                    <button class="add-cart">
                        Add to cart
                    </button>

                </div>

            </div>
        `;

        card.querySelector(".add-cart")
            .addEventListener("click", () => {

                const existingItem = cart.find(
                    item => item.id === product.id
                );

                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({
                        ...product,
                        quantity: 1
                    });
                }

                if (window.updateCartCount) {
                    window.updateCartCount();
                }

            });

        productGrid.appendChild(card);

    });

}

// CATEGORY FILTER

document.querySelectorAll(".categoryBtn")
    .forEach(button => {

        button.addEventListener("click", () => {

            selectedCategory = button.dataset.category;

            document.querySelectorAll(".categoryBtn")
                .forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            displayProducts();

        });

    });

// DISPLAY PRODUCTS INITIALLY

displayProducts();
