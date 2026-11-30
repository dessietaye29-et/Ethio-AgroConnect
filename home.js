
$(document).ready(function () {

    /* ==================================================
       1. SELECT ELEMENTS
    ================================================== */

    const $menuBtn = $("#menuBtn");
    const $menuIcon = $("#menuIcon");
    const $navLinks = $("#navLinks");

    const $searchInput = $("#searchInput");
    const $categorySelect = $("#categorySelect");
    const $searchBtn = $("#searchBtn");
    const $searchStatus = $("#searchStatus");

    const $productCards = $(".product-card");
    const $categoryCards = $(".category-card");
    const $resultCount = $("#resultCount");

    let searchTimer;


    /* ==================================================
       2. MOBILE NAVIGATION
    ================================================== */

    $menuBtn.on("click", function () {

        $navLinks.toggleClass("active");

        const isOpen = $navLinks.hasClass("active");

        $menuBtn.attr("aria-expanded", isOpen);

        $menuIcon.text(isOpen ? "✕" : "☰");

        $menuBtn.attr(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // Close menu after clicking a navigation link

    $navLinks.find("a").on("click", function () {

        $navLinks.removeClass("active");

        $menuBtn.attr("aria-expanded", "false");

        $menuIcon.text("☰");

    });


    // Close menu when clicking outside

    $(document).on("click", function (event) {

        if (
            !$(event.target).closest(".navbar").length &&
            $navLinks.hasClass("active")
        ) {

            $navLinks.removeClass("active");

            $menuBtn.attr("aria-expanded", "false");

            $menuIcon.text("☰");

        }

    });


    /* ==================================================
       3. PRODUCT SEARCH
    ================================================== */

    function normalizeText(text) {

        return text
            .toLowerCase()
            .trim()
            .replace(/[_-]/g, " ")
            .replace(/\s+/g, " ");

    }


    function searchProducts() {

        const searchTerm = normalizeText($searchInput.val());

        const selectedCategory = normalizeText(
            $categorySelect.val()
        );

        let visibleCount = 0;


        $productCards.each(function () {

            const $card = $(this);

            const productName = normalizeText(
                $card.find(".product-info h3").text()
            );

            const productCategory = normalizeText(
                $card.find(".product-category").text()
            );

            const productDescription = normalizeText(
                $card.find(".product-info p").text()
            );


            // Search product name, category and description

            const matchesSearch =
                searchTerm === "" ||
                productName.includes(searchTerm) ||
                productCategory.includes(searchTerm) ||
                productDescription.includes(searchTerm);


            // Category selection

            const matchesCategory =
                selectedCategory === "" ||
                productCategory.includes(selectedCategory) ||
                productName.includes(selectedCategory);


            // Show or hide products

            if (matchesSearch && matchesCategory) {

                visibleCount++;

                $card.stop(true, true).show();

                $card.removeClass("search-hidden");

                $card.css({
                    opacity: 0,
                    transform: "translateY(20px)"
                });

                $card.animate(
                    { opacity: 1 },
                    250
                );

                $card.css("transform", "translateY(0)");

            } else {

                $card.hide();

                $card.addClass("search-hidden");

            }

        });


        // Update result count

        $resultCount.text(
            visibleCount + " product" +
            (visibleCount !== 1 ? "s" : "") +
            " found"
        );


        // Search status message

        if (visibleCount === 0) {

            $searchStatus
                .text("No products found. Try another search.")
                .addClass("search-error");

        } else {

            $searchStatus
                .text(visibleCount + " matching products available.")
                .removeClass("search-error");

        }


        // Scroll smoothly to product section when searching

        if (searchTerm !== "" || selectedCategory !== "") {

            $("html, body").animate(
                {
                    scrollTop: $(".products-section").offset().top - 90
                },
                500
            );

        }

    }


    /* ==================================================
       4. SEARCH BUTTON
    ================================================== */

    $searchBtn.on("click", function () {

        searchProducts();

        // Button animation

        $(this).stop().animate(
            { opacity: 0.7 },
            100
        ).animate(
            { opacity: 1 },
            150
        );

    });


    /* ==================================================
       5. SEARCH USING ENTER
    ================================================== */

    $searchInput.on("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            searchProducts();

        }

    });


    /* ==================================================
       6. LIVE SEARCH
    ================================================== */

    $searchInput.on("input", function () {

        clearTimeout(searchTimer);

        searchTimer = setTimeout(function () {

            searchProducts();

        }, 300);

    });


    /* ==================================================
       7. CATEGORY FILTER
    ================================================== */

    $categorySelect.on("change", function () {

        searchProducts();

    });


    /* ==================================================
       8. CATEGORY CARDS
    ================================================== */

    $categoryCards.on("click", function () {

        const categoryName = normalizeText(
            $(this).find("h3").text()
        );

        $searchInput.val("");

        $categorySelect.val("");

        $productCards.each(function () {

            const $card = $(this);

            const productCategory = normalizeText(
                $card.find(".product-category").text()
            );

            if (productCategory.includes(categoryName)) {

                $card.show();

            } else {

                $card.hide();

            }

        });

        $resultCount.text(
            "Showing " + categoryName + " products"
        );

    });


    /* ==================================================
       9. SCROLL REVEAL ANIMATION
    ================================================== */

    function revealElements() {

        $(".category-card, .how-card, .product-card").each(function () {

            const elementTop = $(this).offset().top;

            const windowBottom =
                $(window).scrollTop() + $(window).height();

            if (elementTop < windowBottom - 50) {

                $(this).addClass("revealed");

            }

        });

    }


    $(window).on("scroll", revealElements);

    revealElements();


    /* ==================================================
       10. ACTIVE NAVIGATION
    ================================================== */

    const currentPage = window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    $(".nav-links a").each(function () {

        const linkPage = $(this).attr("href")
            .split("/")
            .pop()
            .toLowerCase();

        if (linkPage === currentPage) {

            $(".nav-links a").removeClass("active");

            $(this).addClass("active");

        }

    });


    /* ==================================================
       11. BACK TO TOP BUTTON
    ================================================== */

    const $backToTop = $("<button>", {

        id: "backToTop",

        text: "↑",

        type: "button",

        "aria-label": "Back to top"

    });


    $("body").append($backToTop);


    $(window).on("scroll", function () {

        if ($(window).scrollTop() > 400) {

            $backToTop.fadeIn(300);

        } else {

            $backToTop.fadeOut(300);

        }

    });


    $backToTop.on("click", function () {

        $("html, body").animate(
            {
                scrollTop: 0
            },
            700
        );

    });


    /* ==================================================
       12. INITIALIZATION
    ================================================== */

    $backToTop.hide();

    $resultCount.text(
        $productCards.length + " featured products"
    );

    console.log("AgriConnect homepage initialized successfully.");

});
