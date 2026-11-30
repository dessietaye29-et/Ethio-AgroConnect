
$(document).ready(function () {

    // ==========================================
    // SELECT ELEMENTS
    // ==========================================

    const loginForm = $("#loginForm");
    const emailInput = $("#email");
    const passwordInput = $("#password");
    const togglePassword = $("#togglePassword");
    const forgotPassword = $("#forgotPassword");
    const message = $("#message");
    const loginButton = $(".login-btn");


    // ==========================================
    // HELPER: SHOW FIELD ERROR
    // ==========================================

    function showError(input, text) {

        const parent = input.closest(".form-group");

        parent.find(".validation-error").remove();

        input.addClass("input-error")
            .removeClass("input-success")
            .attr("aria-invalid", "true");

        parent.append(
            $("<small>")
                .addClass("validation-error")
                .text(text)
        );
    }


    // ==========================================
    // HELPER: SHOW FIELD SUCCESS
    // ==========================================

    function showSuccess(input) {

        const parent = input.closest(".form-group");

        parent.find(".validation-error").remove();

        input.removeClass("input-error")
            .addClass("input-success")
            .attr("aria-invalid", "false");
    }


    // ==========================================
    // HELPER: CLEAR FIELD
    // ==========================================

    function clearField(input) {

        input.removeClass("input-error input-success")
            .removeAttr("aria-invalid");

        input.closest(".form-group")
            .find(".validation-error")
            .remove();
    }


    // ==========================================
    // HELPER: MESSAGE
    // ==========================================

    function showMessage(text, type) {

        message
            .removeClass("error success info")
            .addClass(type)
            .text(text)
            .hide()
            .fadeIn(300);
    }


    function clearMessage() {

        message
            .removeClass("error success info")
            .text("");
    }


    // ==========================================
    // EMAIL VALIDATION
    // ==========================================

    function validateEmail() {

        const email = emailInput.val().trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {

            showError(emailInput, "Email is required.");
            return false;

        }

        if (!emailPattern.test(email)) {

            showError(emailInput, "Enter a valid email address.");
            return false;

        }

        if (email.length > 254) {

            showError(emailInput, "Email address is too long.");
            return false;

        }

        showSuccess(emailInput);
        return true;
    }


    // ==========================================
    // PASSWORD VALIDATION
    // ==========================================

    function validatePassword() {

        const password = passwordInput.val();

        if (password.trim() === "") {

            showError(passwordInput, "Password is required.");
            return false;

        }

        if (password.length < 8) {

            showError(
                passwordInput,
                "Password must contain at least 8 characters."
            );

            return false;

        }

        showSuccess(passwordInput);
        return true;
    }


    // ==========================================
    // LIVE EMAIL VALIDATION
    // ==========================================

    emailInput.on("input blur", function () {

        clearMessage();
        validateEmail();

    });


    // ==========================================
    // LIVE PASSWORD VALIDATION
    // ==========================================

    passwordInput.on("input blur", function () {

        clearMessage();
        validatePassword();

    });


    // ==========================================
    // SHOW / HIDE PASSWORD
    // ==========================================

    togglePassword.on("click", function () {

        const isHidden = passwordInput.attr("type") === "password";

        if (isHidden) {

            passwordInput.attr("type", "text");

            togglePassword.html(
                '<i class="fa-solid fa-eye-slash"></i>'
            );

            togglePassword.attr("aria-label", "Hide password");

        } else {

            passwordInput.attr("type", "password");

            togglePassword.html(
                '<i class="fa-solid fa-eye"></i>'
            );

            togglePassword.attr("aria-label", "Show password");

        }

    });


    // ==========================================
    // LOGIN FORM SUBMISSION
    // ==========================================

    loginForm.on("submit", function (event) {

        event.preventDefault();

        clearMessage();

        const emailValid = validateEmail();
        const passwordValid = validatePassword();

        // Stop if validation fails
        if (!emailValid || !passwordValid) {

            showMessage(
                "Please correct the errors before signing in.",
                "error"
            );

            if (!emailValid) {
                emailInput.trigger("focus");
            } else {
                passwordInput.trigger("focus");
            }

            return;

        }


        // ==========================================
        // LOADING STATE
        // ==========================================

        loginButton.prop("disabled", true);

        loginButton.html(
            '<span>Signing in...</span>' +
            '<i class="fa-solid fa-spinner fa-spin"></i>'
        );


        // DEMO ONLY: No server authentication is performed.
        setTimeout(function () {

            loginButton.prop("disabled", false);

            loginButton.html(
                '<span>Sign In</span>' +
                '<i class="fa-solid fa-arrow-right"></i>'
            );

            showMessage(
                "Validation successful! Connect a backend to authenticate your account.",
                "success"
            );

        }, 800);

    });


    // ==========================================
    // FORGOT PASSWORD
    // ==========================================

    forgotPassword.on("click", function (event) {

        event.preventDefault();

        clearMessage();

        const email = emailInput.val().trim();

        if (email === "") {

            showError(
                emailInput,
                "Enter your email address to request password recovery."
            );

            showMessage(
                "Please enter your email address first.",
                "info"
            );

            emailInput.trigger("focus");

            return;

        }

        if (!validateEmail()) {

            showMessage(
                "Please enter a valid email address.",
                "error"
            );

            emailInput.trigger("focus");

            return;

        }

        showMessage(
            "Email validated. Password recovery requires a connected backend.",
            "info"
        );

    });


    // ==========================================
    // REMEMBER ME
    // ==========================================

    $("#rememberMe").on("change", function () {

        if ($(this).is(":checked")) {

            showMessage(
                "Remember me selected. A backend is needed to securely manage sessions.",
                "info"
            );

        } else {

            clearMessage();

        }

    });


    // ==========================================
    // CLEAR MESSAGE WHEN CLICKING INPUTS
    // ==========================================

    $("input").on("focus", function () {

        clearMessage();

    });


});
