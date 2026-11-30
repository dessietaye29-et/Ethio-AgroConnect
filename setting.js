$(document).ready(function () {

    // ==============================
    // 1. THEME MANAGEMENT
    // ==============================

    function applyTheme(theme) {

        if (theme === "dark") {
            $("body").addClass("dark-theme");
            $("#themeIcon").text("☀️");
            $("#themeText").text("Light");
        } else {
            $("body").removeClass("dark-theme");
            $("#themeIcon").text("🌙");
            $("#themeText").text("Dark");
        }

        localStorage.setItem("agroTheme", theme);
    }

    // Load saved theme
    let savedTheme = localStorage.getItem("agroTheme") || "light";

    applyTheme(savedTheme);

    // Toggle theme
    $("#themeToggle").on("click", function () {

        let currentTheme = $("body").hasClass("dark-theme")
            ? "dark"
            : "light";

        let newTheme = currentTheme === "light"
            ? "dark"
            : "light";

        applyTheme(newTheme);
    });


    // ==============================
    // 2. LANGUAGE MANAGEMENT
    // ==============================

    function applyLanguage(language) {

        $("[data-en][data-am]").each(function () {

            let text = $(this).attr("data-" + language);

            if (text !== undefined) {
                $(this).text(text);
            }
        });

        // Save language
        localStorage.setItem("agroLanguage", language);

        // Update selector
        $("#languageSwitcher").val(language);

        // Update document language
        $("html").attr("lang", language);
    }

    // Load saved language
    let savedLanguage = localStorage.getItem("agroLanguage") || "en";

    applyLanguage(savedLanguage);

    // Change language
    $("#languageSwitcher").on("change", function () {

        let selectedLanguage = $(this).val();

        applyLanguage(selectedLanguage);
    });

});