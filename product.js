
/* =========================================
   FARMCONNECT - COMPLETE PRODUCT JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // SELECT ELEMENTS
    // =====================================

    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortFilter = document.getElementById("sortFilter");
    const productGrid = document.getElementById("productGrid");
    const emptyMessage = document.getElementById("emptyMessage");
    const cartCount = document.getElementById("cartCount");
    const cartButton = document.querySelector(".cart-btn");

    const productCards = Array.from(
        productGrid.querySelectorAll(".product-card")
    );

    // =====================================
    // CART DATA
    // =====================================

    const cartItems = {};

    // Save original product order
    const originalOrder = [...productCards];

    // =====================================
    // NOTIFICATION
    // =====================================

    const toast = document.createElement("div");

    toast.className = "product-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");

    document.body.appendChild(toast);

    let toastTimer;

    function showToast(message) {

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

    }

    // =====================================
    // TEXT NORMALIZATION
    // =====================================

    function normalizeText(text) {

        return text.toLowerCase().trim();

    }

    // =====================================
    // PRODUCT SEARCH AND FILTER
    // =====================================

    function filterProducts() {

        const searchValue = normalizeText(searchInput.value);

        const selectedCategory =
            normalizeText(categoryFilter.value);

        let visibleProducts = 0;

        productCards.forEach(card => {

            const productName = normalizeText(
                card.querySelector("h3").textContent
            );

            const productCategory = normalizeText(
                card.dataset.category
            );

            const productText = normalizeText(
                card.textContent
            );

            // SEARCH PRODUCT
            const matchesSearch =
                productName.includes(searchValue) ||
                productCategory.includes(searchValue) ||
                productText.includes(searchValue);

            // FILTER CATEGORY OR PRODUCT
            const matchesCategory =
                selectedCategory === "all" ||
                productName.includes(
                    selectedCategory.replaceAll("_", " ")
                ) ||
                productCategory === selectedCategory;

            const shouldShow =
                matchesSearch && matchesCategory;

            card.style.display = shouldShow ? "" : "none";

            if (shouldShow) {

                visibleProducts++;

            }

        });

        // SHOW EMPTY MESSAGE
        emptyMessage.hidden = visibleProducts !== 0;

        // SORT PRODUCTS
        sortProducts();

        // UPDATE RESULT COUNT
        updateResultCount(visibleProducts);

    }

    // =====================================
    // SORT PRODUCTS
    // =====================================

    function sortProducts() {

        const sortValue = sortFilter.value;

        let cards = [...productCards];

        if (sortValue === "low") {

            cards.sort((a, b) => {

                return Number(a.dataset.price) -
                    Number(b.dataset.price);

            });

        } else if (sortValue === "high") {

            cards.sort((a, b) => {

                return Number(b.dataset.price) -
                    Number(a.dataset.price);

            });

        } else {

            cards = [...originalOrder];

        }

        cards.forEach(card => {

            productGrid.appendChild(card);

        });

    }

    // =====================================
    // RESULT COUNT
    // =====================================

    function updateResultCount(count) {

        let resultDisplay =
            document.getElementById("resultCount");

        if (!resultDisplay) {

            resultDisplay = document.createElement("p");

            resultDisplay.id = "resultCount";

            resultDisplay.className = "result-count";

            productGrid.before(resultDisplay);

        }

        resultDisplay.textContent =
            count + (count === 1
                ? " product found"
                : " products found");

    }

    // =====================================
    // SEARCH EVENTS
    // =====================================

    searchInput.addEventListener("input", filterProducts);

    categoryFilter.addEventListener("change", filterProducts);

    sortFilter.addEventListener("change", filterProducts);

    // CLEAR SEARCH USING ESCAPE
    searchInput.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            searchInput.value = "";

            categoryFilter.value = "all";

            filterProducts();

        }

    });

    // =====================================
    // ADD PRODUCT TO CART
    // =====================================

    document.querySelectorAll(".add-btn").forEach(button => {

        button.addEventListener("click", function () {

            const card = button.closest(".product-card");

            // GET PRODUCT NAME
            const productName =
                card.querySelector("h3").textContent.trim();

            // GET PRODUCT PRICE
            const price = Number(card.dataset.price);

            // CREATE CART ITEM IF NOT EXISTS
            if (!cartItems[productName]) {

                cartItems[productName] = {

                    quantity: 0,

                    price: price

                };

            }

            // INCREASE KG
            cartItems[productName].quantity++;

            // CALCULATE PRODUCT TOTAL
            const quantity =
                cartItems[productName].quantity;

            const productTotal =
                quantity * price;

            // CREATE QUANTITY DISPLAY
            let quantityDisplay =
                card.querySelector(".cart-quantity");

            if (!quantityDisplay) {

                quantityDisplay =
                    document.createElement("span");

                quantityDisplay.className =
                    "cart-quantity";

                button.before(quantityDisplay);

            }

            // SHOW KG AND AMOUNT
            quantityDisplay.textContent =
                quantity + " kg | " +
                productTotal + " ETB";

            // CALCULATE TOTAL CART
            updateCart();

            // BUTTON ANIMATION
            button.classList.add("added");

            button.textContent = "✓";

            // NOTIFICATION
            showToast(
                productName + " - " +
                quantity + " kg - " +
                productTotal + " ETB"
            );

            setTimeout(() => {

                button.classList.remove("added");

                button.textContent = "+";

            }, 700);

        });

    });

    // =====================================
    // UPDATE CART TOTAL
    // =====================================

    function updateCart() {

        let totalKg = 0;

        let totalMoney = 0;

        Object.values(cartItems).forEach(item => {

            totalKg += item.quantity;

            totalMoney +=
                item.quantity * item.price;

        });

        // UPDATE CART BADGE
        cartCount.textContent = totalKg;

        return {

            totalKg: totalKg,

            totalMoney: totalMoney

        };

    }

    // =====================================
    // CART BUTTON
    // =====================================

    if (cartButton) {

        cartButton.addEventListener("click", function () {

            const totals = updateCart();

            if (totals.totalKg === 0) {

                showToast("Your cart is empty.");

            } else {

                showToast(
                    "Cart: " +
                    totals.totalKg + " kg | " +
                    totals.totalMoney + " ETB"
                );

            }

        });

    }

    // =====================================
    // INITIALIZATION
    // =====================================

    filterProducts();

});
