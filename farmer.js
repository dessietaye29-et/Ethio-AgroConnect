
/* =========================================================
   AGROCONNECT - MODERN INTERACTIVE JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* ===============================
       SELECT ELEMENTS
    =============================== */

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");

    const searchInput = document.querySelector(".search-input input");
    const locationInput = document.querySelector(".location-input input");
    const searchBtn = document.querySelector(".search-btn");

    const productCards = [...document.querySelectorAll(".product-card")];
    const categoryCards = document.querySelectorAll(".category-card");
    const favoriteButtons = document.querySelectorAll(".favorite");

    /* ===============================
       GLOBAL STATE
    =============================== */

    let selectedCategory = "";
    let searchTerm = "";
    let locationTerm = "";

    /* ===============================
       MOBILE NAVIGATION
    =============================== */

    if (menuBtn && navLinks) {

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.addEventListener("click", () => {

            const isOpen = navLinks.classList.toggle("show");

            menuBtn.setAttribute("aria-expanded", isOpen);

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.className = isOpen
                    ? "fa-solid fa-xmark"
                    : "fa-solid fa-bars";
            }

        });

        // Close menu when clicking a navigation link
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("show");
                menuBtn.setAttribute("aria-expanded", "false");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.className = "fa-solid fa-bars";
                }

            });

        });

        // Close menu outside navigation
        document.addEventListener("click", event => {

            if (
                !navLinks.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {

                navLinks.classList.remove("show");
                menuBtn.setAttribute("aria-expanded", "false");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.className = "fa-solid fa-bars";
                }

            }

        });

    }


    /* ===============================
       FAVORITES - LOCAL STORAGE
    =============================== */

    const STORAGE_KEY = "agroconnect_favorites";

    function getFavorites() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            return Array.isArray(saved) ? saved : [];

        } catch {

            return [];

        }

    }

    let favorites = getFavorites();

    function getProductName(button) {

        return button.closest(".product-card")
            ?.querySelector("h3")?.textContent.trim() || "";

    }

    function updateFavoriteButton(button, isFavorite) {

        const icon = button.querySelector("i");

        button.classList.toggle("liked", isFavorite);

        button.setAttribute("aria-pressed", isFavorite);

        button.setAttribute(
            "aria-label",
            isFavorite ? "Remove from favorites" : "Add to favorites"
        );

        if (icon) {

            icon.classList.toggle("fa-solid", isFavorite);
            icon.classList.toggle("fa-regular", !isFavorite);

        }

    }

    function saveFavorites() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(favorites)
            );

        } catch {

            showMessage("Unable to save favorites in this browser.");

        }

    }

    favoriteButtons.forEach(button => {

        const productName = getProductName(button);

        updateFavoriteButton(
            button,
            favorites.includes(productName)
        );

        button.addEventListener("click", () => {

            const name = getProductName(button);

            if (!name) return;

            if (favorites.includes(name)) {

                favorites = favorites.filter(item => item !== name);

                updateFavoriteButton(button, false);

                showMessage(`${name} removed from favorites`);

            } else {

                favorites.push(name);

                updateFavoriteButton(button, true);

                showMessage(`${name} added to favorites`);

            }

            saveFavorites();

        });

    });


    /* ===============================
       SMART PRODUCT SEARCH
    =============================== */

    function getProductData(card) {

        return {

            name: card.querySelector("h3")?.textContent || "",

            category:
                card.querySelector(".product-category")
                    ?.textContent || "",

            farmer:
                card.querySelector(".farmer-name")
                    ?.textContent || "",

            location:
                card.querySelector(".product-location")
                    ?.textContent || ""

        };

    }

    function filterProducts() {

        let visibleCount = 0;

        productCards.forEach(card => {

            const product = getProductData(card);

            const searchableText = [

                product.name,
                product.category,
                product.farmer,
                product.location

            ].join(" ").toLowerCase();

            const matchesSearch =
                searchableText.includes(searchTerm);

            const matchesLocation =
                product.location.toLowerCase()
                    .includes(locationTerm);

            const matchesCategory =
                !selectedCategory ||
                product.category.toLowerCase()
                    .includes(selectedCategory);

            const isVisible =
                matchesSearch &&
                matchesLocation &&
                matchesCategory;

            card.style.display = isVisible ? "" : "none";

            if (isVisible) visibleCount++;

        });

        updateEmptyState(visibleCount);

    }

    function runSearch() {

        searchTerm = searchInput?.value.trim().toLowerCase() || "";

        locationTerm =
            locationInput?.value.trim().toLowerCase() || "";

        filterProducts();

        if (searchTerm || locationTerm || selectedCategory) {

            document.querySelector(".products-section")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }

    }

    if (searchBtn) {

        searchBtn.addEventListener("click", runSearch);

    }

    // Search while typing
    searchInput?.addEventListener("input", runSearch);

    locationInput?.addEventListener("input", runSearch);

    // Enter key
    [searchInput, locationInput].forEach(input => {

        input?.addEventListener("keydown", event => {

            if (event.key === "Enter") {

                event.preventDefault();

                runSearch();

            }

        });

    });


    /* ===============================
       CATEGORY FILTERING
    =============================== */

    categoryCards.forEach(categoryCard => {

        categoryCard.addEventListener("click", event => {

            event.preventDefault();

            selectedCategory =
                categoryCard.querySelector("h3")
                    ?.textContent.trim().toLowerCase() || "";

            // Reset search
            if (searchInput) searchInput.value = "";
            if (locationInput) locationInput.value = "";

            searchTerm = "";
            locationTerm = "";

            filterProducts();

            document.querySelector(".products-section")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            showMessage(
                `Showing ${categoryCard.querySelector("h3")?.textContent || "products"}`
            );

        });

    });


    /* ===============================
       CLEAR FILTERS
    =============================== */

    function clearFilters() {

        selectedCategory = "";
        searchTerm = "";
        locationTerm = "";

        if (searchInput) searchInput.value = "";
        if (locationInput) locationInput.value = "";

        filterProducts();

    }


    /* ===============================
       EMPTY SEARCH RESULTS
    =============================== */

    function updateEmptyState(count) {

        let emptyMessage =
            document.querySelector(".empty-results");

        if (!emptyMessage) {

            emptyMessage = document.createElement("div");

            emptyMessage.className = "empty-results";

            emptyMessage.innerHTML = `
                <div class="empty-icon">
                    <i class="fa-solid fa-magnifying-glass"></i>
                </div>

                <h3>No Products Found</h3>

                <p>
                    Try another product name, category or location.
                </p>

                <button type="button" class="clear-filter-btn">
                    <i class="fa-solid fa-rotate-left"></i>
                    Clear Filters
                </button>
            `;

            document.querySelector(".product-grid")
                ?.after(emptyMessage);

            emptyMessage.querySelector(".clear-filter-btn")
                ?.addEventListener("click", () => {

                    clearFilters();

                    showMessage("Filters cleared");

                });

        }

        emptyMessage.style.display =
            count === 0 ? "block" : "none";

    }


    /* ===============================
       TOAST NOTIFICATION
    =============================== */

    let toast;

    function showMessage(message) {

        if (!toast) {

            toast = document.createElement("div");

            toast.className = "agro-toast";

            toast.setAttribute("role", "status");

            document.body.appendChild(toast);

        }

        toast.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <span></span>
        `;

        toast.querySelector("span").textContent = message;

        toast.classList.add("show");

        clearTimeout(showMessage.timeout);

        showMessage.timeout = setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

    }


    /* ===============================
       SCROLL REVEAL ANIMATION
    =============================== */

    const revealElements = document.querySelectorAll(
        ".category-card, .product-card, .benefit-card, .section-heading"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("revealed");

        });

    }


    /* ===============================
       HERO IMAGE ERROR HANDLING
    =============================== */

    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {

            image.classList.add("image-error");

        });

    });


    /* ===============================
       BACK TO TOP BUTTON
    =============================== */

    const backToTop = document.createElement("button");

    backToTop.className = "back-to-top";

    backToTop.type = "button";

    backToTop.innerHTML =
        '<i class="fa-solid fa-arrow-up"></i>';

    backToTop.setAttribute("aria-label", "Back to top");

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", () => {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 400
        );

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* ===============================
       INITIALIZATION
    =============================== */

    filterProducts();

    console.log("AgroConnect JavaScript initialized successfully.");

});
