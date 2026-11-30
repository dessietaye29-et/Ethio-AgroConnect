
$(document).ready(function () {

    // ==========================================
    // SELECT ELEMENTS
    // ==========================================

    const form = $("#registerForm");

    const firstName = $("#firstName");
    const lastName = $("#lastName");
    const email = $("#email");
    const phone = $("#phone");
    const accountType = $("#accountType");
    const farmName = $("#farmName");
    const farmFields = $("#farmFields");
    const password = $("#password");
    const confirmPassword = $("#confirmPassword");
    const terms = $("#terms");
    const message = $("#message");
    const registerButton = $(".register-btn");


    // ==========================================
    // HELPER: FIELD ERROR
    // ==========================================

    function showError(input, text) {

        const group = input.closest(".form-group");

        group.find(".validation-error").remove();

        input.removeClass("input-success")
            .addClass("input-error")
            .attr("aria-invalid", "true");

        group.append(
            $("<small>")
                .addClass("validation-error")
                .text(text)
        );
    }


    // ==========================================
    // HELPER: FIELD SUCCESS
    // ==========================================

    function showSuccess(input) {

        const group = input.closest(".form-group");

        group.find(".validation-error").remove();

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
    // NAME VALIDATION
    // ==========================================

    function validateName(input, fieldName) {

        const value = input.val().trim();

        // Unicode letters, spaces, apostrophes and hyphens
        const namePattern =
            /^[\p{L}]+(?:[ '\u2019-][\p{L}]+)*$/u;

        if (value === "") {

            showError(input, fieldName + " is required.");
            return false;

        }

        if (value.length < 2) {

            showError(input, fieldName + " must contain at least 2 characters.");
            return false;

        }

        if (value.length > 50) {

            showError(input, fieldName + " is too long.");
            return false;

        }

        if (!namePattern.test(value)) {

            showError(
                input,
                fieldName + " must contain letters only, with spaces or hyphens allowed."
            );

            return false;

        }

        showSuccess(input);
        return true;
    }


    // ==========================================
    // EMAIL VALIDATION
    // ==========================================

    function validateEmail() {

        const value = email.val().trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (value === "") {

            showError(email, "Email address is required.");
            return false;

        }

        if (!emailPattern.test(value)) {

            showError(email, "Enter a valid email address.");
            return false;

        }

        if (value.length > 254) {

            showError(email, "Email address is too long.");
            return false;

        }

        showSuccess(email);
        return true;
    }


    // ==========================================
    // PHONE VALIDATION
    // ==========================================

    function validatePhone() {

        let value = phone.val().trim();

        // Remove spaces, parentheses and hyphens
        value = value.replace(/[\s()-]/g, "");

        // Convert Ethiopian 09 / 07 to international format
        if (/^0[79]\d{8}$/.test(value)) {

            value = "+251" + value.substring(1);

        }

        // Convert 251 without plus sign
        if (/^251[79]\d{8}$/.test(value)) {

            value = "+" + value;

        }

        // Ethiopia mobile number validation
        const phonePattern =
            /^\+251[79]\d{8}$/;

        if (value === "") {

            showError(phone, "Phone number is required.");
            return false;

        }

        if (!phonePattern.test(value)) {

            showError(
                phone,
                "Enter a valid Ethiopian mobile number (09 or 07, or +251)."
            );

            return false;

        }

        // Display normalized phone number
        phone.val(value);

        showSuccess(phone);
        return true;
    }


    // ==========================================
    // ACCOUNT TYPE
    // ==========================================

    function validateAccountType() {

        const value = accountType.val();

        if (value !== "customer" && value !== "farmer") {

            showError(accountType, "Please select an account type.");
            return false;

        }

        showSuccess(accountType);
        return true;
    }


    // ==========================================
    // FARM NAME VALIDATION
    // ==========================================

    function validateFarmName() {

        // Farm name is required only for farmer accounts
        if (accountType.val() !== "farmer") {

            clearField(farmName);
            return true;

        }

        const value = farmName.val().trim();

        if (value === "") {

            showError(farmName, "Farm name is required.");
            return false;

        }

        if (value.length < 2) {

            showError(farmName, "Farm name must contain at least 2 characters.");
            return false;

        }

        if (value.length > 100) {

            showError(farmName, "Farm name is too long.");
            return false;

        }

        showSuccess(farmName);
        return true;
    }


    // ==========================================
    // PASSWORD VALIDATION
    // ==========================================

    function validatePassword() {

        const value = password.val();

        if (value === "") {

            showError(password, "Password is required.");
            return false;

        }

        if (value.length < 8) {

            showError(password, "Password must contain at least 8 characters.");
            return false;

        }

        if (value.length > 128) {

            showError(password, "Password is too long.");
            return false;

        }

        showSuccess(password);
        return true;
    }


    // ==========================================
    // CONFIRM PASSWORD
    // ==========================================

    function validateConfirmPassword() {

        const value = confirmPassword.val();

        if (value === "") {

            showError(confirmPassword, "Please confirm your password.");
            return false;

        }

        if (value !== password.val()) {

            showError(confirmPassword, "Passwords do not match.");
            return false;

        }

        showSuccess(confirmPassword);
        return true;
    }


    // ==========================================
    // TERMS VALIDATION
    // ==========================================

    function validateTerms() {

        $(".terms-error").remove();

        if (!terms.is(":checked")) {

            terms.attr("aria-invalid", "true");

            $(".terms").append(
                $("<small>")
                    .addClass("validation-error terms-error")
                    .text("You must agree to the Terms and Privacy Policy.")
            );

            return false;

        }

        terms.removeAttr("aria-invalid");
        return true;
    }


    // ==========================================
    // FARMER / CUSTOMER SELECTION
    // ==========================================

    accountType.on("change", function () {

        clearMessage();

        validateAccountType();

        if ($(this).val() === "farmer") {

            farmFields.addClass("active");

            farmName.prop("required", true);

        } else {

            farmFields.removeClass("active");

            farmName.prop("required", false);

            clearField(farmName);

        }

    });


    // ==========================================
    // LIVE NAME VALIDATION
    // ==========================================

    firstName.on("input blur", function () {

        clearMessage();
        validateName(firstName, "First name");

    });


    lastName.on("input blur", function () {

        clearMessage();
        validateName(lastName, "Last name");

    });


    // ==========================================
    // LIVE EMAIL VALIDATION
    // ==========================================

    email.on("input blur", function () {

        clearMessage();
        validateEmail();

    });


    // ==========================================
    // LIVE PHONE VALIDATION
    // ==========================================

    phone.on("input blur", function () {

        clearMessage();
        validatePhone();

    });


    // ==========================================
    // LIVE FARM NAME VALIDATION
    // ==========================================

    farmName.on("input blur", function () {

        clearMessage();
        validateFarmName();

    });


    // ==========================================
    // LIVE PASSWORD VALIDATION
    // ==========================================

    password.on("input blur", function () {

        clearMessage();
        validatePassword();

        // Recheck confirmation when password changes
        if (confirmPassword.val() !== "") {

            validateConfirmPassword();

        }

    });


    // ==========================================
    // LIVE CONFIRM PASSWORD
    // ==========================================

    confirmPassword.on("input blur", function () {

        clearMessage();
        validateConfirmPassword();

    });


    // ==========================================
    // TERMS CHANGE
    // ==========================================

    terms.on("change", function () {

        clearMessage();
        $(".terms-error").remove();

        if ($(this).is(":checked")) {

            $(this).removeAttr("aria-invalid");

        }

    });


    // ==========================================
    // SHOW / HIDE PASSWORD
    // ==========================================

    $(".toggle-password").on("click", function () {

        const targetId = $(this).data("target");

        const input = $("#" + targetId);

        const isHidden = input.attr("type") === "password";

        if (isHidden) {

            input.attr("type", "text");

            $(this).html(
                '<i class="fa-solid fa-eye-slash"></i>'
            );

            $(this).attr("aria-label", "Hide password");

        } else {

            input.attr("type", "password");

            $(this).html(
                '<i class="fa-solid fa-eye"></i>'
            );

            $(this).attr("aria-label", "Show password");

        }

    });


    // ==========================================
    // REGISTER FORM
    // ==========================================

    form.on("submit", function (event) {

        event.preventDefault();

        clearMessage();

        // Validate every field
        const validFirstName =
            validateName(firstName, "First name");

        const validLastName =
            validateName(lastName, "Last name");

        const validEmail =
            validateEmail();

        const validPhone =
            validatePhone();

        const validAccountType =
            validateAccountType();

        const validFarmName =
            validateFarmName();

        const validPassword =
            validatePassword();

        const validConfirmPassword =
            validateConfirmPassword();

        const validTerms =
            validateTerms();


        // Check all validations
        const isValid =
            validFirstName &&
            validLastName &&
            validEmail &&
            validPhone &&
            validAccountType &&
            validFarmName &&
            validPassword &&
            validConfirmPassword &&
            validTerms;


        // Stop if invalid
        if (!isValid) {

            showMessage(
                "Please correct the errors in the form.",
                "error"
            );

            // Focus first invalid field
            const firstInvalid =
                form.find(".input-error").first();

            if (firstInvalid.length) {

                firstInvalid.trigger("focus");

            } else if (!terms.is(":checked")) {

                terms.trigger("focus");

            }

            return;

        }


        // ==========================================
        // LOADING STATE
        // ==========================================

        registerButton.prop("disabled", true);

        registerButton.html(
            '<span>Creating account...</span>' +
            '<i class="fa-solid fa-spinner fa-spin"></i>'
        );


        // DEMO ONLY: No backend registration occurs.
        setTimeout(function () {

            registerButton.prop("disabled", false);

            registerButton.html(
                '<span>Create My Account</span>' +
                '<i class="fa-solid fa-arrow-right"></i>'
            );

            showMessage(
                "All fields validated successfully! Backend registration is not connected.",
                "success"
            );

        }, 800);

    });


    // ==========================================
    // RESET MESSAGE WHEN FOCUSING INPUT
    // ==========================================

    $("input, select").on("focus", function () {

        clearMessage();

    });


});
