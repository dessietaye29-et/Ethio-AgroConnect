
$(document).ready(function () {

    /* =========================
       MOBILE NAVIGATION
    ========================= */

    const menuBtn = $(".menu-btn");
    const navLinks = $(".nav-links");

    function openMenu() {
        navLinks.addClass("show");
        menuBtn.attr("aria-expanded", "true");
        menuBtn.html('<i class="fa-solid fa-xmark"></i>');
    }

    function closeMenu() {
        navLinks.removeClass("show");
        menuBtn.attr("aria-expanded", "false");
        menuBtn.html('<i class="fa-solid fa-bars"></i>');
    }

    menuBtn.on("click", function (e) {
        e.stopPropagation();

        navLinks.hasClass("show") ? closeMenu() : openMenu();
    });

    navLinks.find("a").on("click", closeMenu);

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

    $(document).on("keydown", function (e) {
        if (e.key === "Escape") closeMenu();
    });

    $(window).on("resize", function () {
        if ($(window).width() > 700) closeMenu();
    });


    /* =========================
       SCROLL REVEAL
    ========================= */

    function revealElements() {

        $(".reveal").each(function () {

            if (this.getBoundingClientRect().top < $(window).height() - 80) {
                $(this).addClass("show");
            }

        });

    }

    revealElements();

    $(window).on("scroll", revealElements);


    /* =========================
       CONTACT FORM VALIDATION
    ========================= */

    const form = $("#contactForm");
    const firstName = $("#firstName");
    const lastName = $("#lastName");
    const email = $("#email");
    const subject = $("#subject");
    const message = $("#message");
    const privacy = $("#privacy");
    const formMessage = $("#formMessage");
    const submitBtn = $(".submit-btn");

    // Create error messages automatically
    function createError(input) {

        let error = input.parent().find(".validation-error");

        if (error.length === 0) {

            error = $('<small class="validation-error"></small>');

            input.parent().append(error);
        }

        return error;
    }

    // Show error
    function showError(input, text) {

        const error = createError(input);

        error.text(text);

        input.addClass("input-error");
        input.removeClass("input-success");

        input.attr("aria-invalid", "true");

    }

    // Show success
    function showSuccess(input) {

        const error = createError(input);

        error.text("");

        input.removeClass("input-error");
        input.addClass("input-success");

        input.attr("aria-invalid", "false");

    }

    // Name validation
    function validateName(input, fieldName) {

        const value = input.val().trim();

        // Unicode letters support names from different languages
        const namePattern = /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u;

        if (value === "") {

            showError(input, fieldName + " is required.");
            return false;

        }

        if (value.length < 2) {

            showError(input, fieldName + " must contain at least 2 characters.");
            return false;

        }

        if (value.length > 50) {

            showError(input, fieldName + " must not exceed 50 characters.");
            return false;

        }

        if (!namePattern.test(value)) {

            showError(input, "Use letters only. Spaces, hyphens and apostrophes are allowed.");
            return false;

        }

        showSuccess(input);
        return true;

    }


    // Email validation
    function validateEmail() {

        const value = email.val().trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value === "") {

            showError(email, "Email address is required.");
            return false;

        }

        if (!emailPattern.test(value)) {

            showError(email, "Enter a valid email address, such as name@example.com.");
            return false;

        }

        if (value.length > 254) {

            showError(email, "Email address is too long.");
            return false;

        }

        showSuccess(email);
        return true;

    }


    // Subject validation
    function validateSubject() {

        if (subject.val() === "") {

            showError(subject, "Please select a subject.");
            return false;

        }

        showSuccess(subject);
        return true;

    }


    // Message validation
    function validateMessage() {

        const value = message.val().trim();

        if (value === "") {

            showError(message, "Message is required.");
            return false;

        }

        if (value.length < 10) {

            showError(message, "Your message must contain at least 10 characters.");
            return false;

        }

        if (value.length > 1000) {

            showError(message, "Your message must not exceed 1000 characters.");
            return false;

        }

        showSuccess(message);
        return true;

    }


    // Privacy checkbox validation
    function validatePrivacy() {

        const privacyError = privacy.closest(".checkbox-group")
            .find(".validation-error");

        if (!privacy.is(":checked")) {

            if (privacyError.length === 0) {

                privacy.closest(".checkbox-group")
                    .append('<small class="validation-error"></small>');

            }

            privacy.closest(".checkbox-group")
                .find(".validation-error")
                .text("You must agree before submitting.");

            privacy.attr("aria-invalid", "true");

            return false;

        }

        privacy.closest(".checkbox-group")
            .find(".validation-error")
            .text("");

        privacy.attr("aria-invalid", "false");

        return true;

    }


    /* =========================
       LIVE VALIDATION
    ========================= */

    firstName.on("input blur", function () {
        validateName(firstName, "First name");
    });

    lastName.on("input blur", function () {
        validateName(lastName, "Last name");
    });

    email.on("input blur", validateEmail);

    subject.on("change blur", validateSubject);

    message.on("input blur", validateMessage);

    privacy.on("change", validatePrivacy);


    /* =========================
       FORM SUBMISSION
    ========================= */

    form.on("submit", function (e) {

        e.preventDefault();

        const validFirstName = validateName(firstName, "First name");
        const validLastName = validateName(lastName, "Last name");
        const validEmail = validateEmail();
        const validSubject = validateSubject();
        const validMessage = validateMessage();
        const validPrivacy = validatePrivacy();

        const isValid =
            validFirstName &&
            validLastName &&
            validEmail &&
            validSubject &&
            validMessage &&
            validPrivacy;

        if (!isValid) {

            formMessage
                .text("Please correct the highlighted fields before submitting.")
                .removeClass("success")
                .addClass("error");

            // Focus the first invalid field
            form.find(".input-error").first().trigger("focus");

            return;

        }

        // Demonstration submission
        submitBtn.prop("disabled", true);

        submitBtn.html(
            '<i class="fa-solid fa-spinner fa-spin"></i> Processing...'
        );

        formMessage.removeClass("success error").text("");

        setTimeout(function () {

            formMessage
                .text("Your information has been validated successfully! This demo does not send messages yet.")
                .removeClass("error")
                .addClass("success");

            form[0].reset();

            // Reset validation styles
            form.find(".input-success, .input-error")
                .removeClass("input-success input-error");

            form.find(".validation-error").text("");

            form.find("[aria-invalid]")
                .attr("aria-invalid", "false");

            submitBtn.prop("disabled", false);

            submitBtn.html(
                '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>'
            );

        }, 1000);

    });


    /* =========================
       NAVBAR SCROLL EFFECT
    ========================= */

    $(window).on("scroll", function () {

        $(".navbar").toggleClass("scrolled", $(window).scrollTop() > 30);

    });


    /* =========================
       BACK TO TOP
    ========================= */

    const backToTop = $(
        '<button class="back-to-top" aria-label="Back to top"><i class="fa-solid fa-arrow-up"></i></button>'
    );

    $("body").append(backToTop);

    $(window).on("scroll", function () {

        backToTop.toggleClass("visible", $(window).scrollTop() > 500);

    });

    backToTop.on("click", function () {

        $("html, body").animate({ scrollTop: 0 }, 700);

    });


    /* =========================
       FOOTER YEAR
    ========================= */

    $(".footer-bottom p").html(
        "&copy; " + new Date().getFullYear() +
        " AgroConnect. All rights reserved."
    );


});
