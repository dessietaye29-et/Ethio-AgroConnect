$(document).ready(function () {

    // Select elements
    const menuBtn = $(".menu-btn");
    const navLinks = $(".nav-links");

    // Function to close menu
    function closeMenu() {
        navLinks.removeClass("show");
        menuBtn.attr("aria-expanded", "false");
        menuBtn.html('<i class="fa-solid fa-bars"></i>');
    }

    // Function to open menu
    function openMenu() {
        navLinks.addClass("show");
        menuBtn.attr("aria-expanded", "true");
        menuBtn.html('<i class="fa-solid fa-xmark"></i>');
    }

    // Toggle navigation
    menuBtn.on("click", function (e) {

        e.stopPropagation();

        if (navLinks.hasClass("show")) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    // Close menu when clicking navigation links
    navLinks.find("a").on("click", function () {
        closeMenu();
    });

    // Close menu when clicking outside
    $(document).on("click", function (e) {

        if (
            !navLinks.is(e.target) &&
            navLinks.has(e.target).length === 0 &&
            !menuBtn.is(e.target) &&
            menuBtn.has(e.target).length === 0
        ) {
            closeMenu();
        }

    });

    // Close menu when pressing Escape
    $(document).on("keydown", function (e) {

        if (e.key === "Escape") {
            closeMenu();
        }

    });

    // Reset navigation when resizing to desktop
    $(window).on("resize", function () {

        if ($(window).width() > 700) {
            closeMenu();
        }

    });

});