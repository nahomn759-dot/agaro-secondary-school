
/* =========================================
   AGARO SECONDARY SCHOOL
   PREMIUM ADMIN DASHBOARD JAVASCRIPT
   FAST • RESPONSIVE • OPTIMIZED
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* =========================================
       1. SIDEBAR MENU
    ========================================= */

    const sidebar = document.querySelector(".admin-sidebar");
    const menuToggle = document.querySelector(".admin-menu-toggle");

    function closeSidebar() {
        if (!sidebar || !menuToggle) return;

        sidebar.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (sidebar && menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function (event) {
            event.stopPropagation();

            const isOpen = sidebar.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        sidebar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                if (window.innerWidth <= 768) {
                    closeSidebar();
                }
            });
        });

        document.addEventListener("click", function (event) {
            if (
                window.innerWidth <= 768 &&
                sidebar.classList.contains("active") &&
                !sidebar.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeSidebar();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeSidebar();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) {
                closeSidebar();
            }
        });
    }

    /* =========================================
       2. FAST TABLE SEARCH
    ========================================= */

    const searchInputs = document.querySelectorAll(".admin-search");

    searchInputs.forEach(function (input) {
        input.addEventListener("input", function () {
            const searchTerm = input.value
                .toLowerCase()
                .trim();

            const card = input.closest(".admin-card");

            const table = card
                ? card.querySelector(".admin-table")
                : document.querySelector(".admin-table");

            if (!table) return;

            const rows = table.querySelectorAll("tbody tr");

            rows.forEach(function (row) {
                const rowText = row.textContent.toLowerCase();

                row.style.display = rowText.includes(searchTerm)
                    ? ""
                    : "none";
            });
        });
    });

    /* =========================================
       3. CONFIRM DELETE
    ========================================= */

    document.querySelectorAll("[data-confirm-delete]").forEach(function (button) {
        button.addEventListener("click", function (event) {
            const confirmed = window.confirm(
                "Are you sure you want to delete this record?"
            );

            if (!confirmed) {
                event.preventDefault();
                event.stopPropagation();
            }
        });
    });

    /* =========================================
       4. CONFIRM LOGOUT
    ========================================= */

    document.querySelectorAll("[data-confirm-logout]").forEach(function (button) {
        button.addEventListener("click", function (event) {
            const confirmed = window.confirm(
                "Are you sure you want to sign out?"
            );

            if (!confirmed) {
                event.preventDefault();
                event.stopPropagation();
            }
        });
    });

    /* =========================================
       5. AUTOMATIC CURRENT YEAR
    ========================================= */

    const currentYear = new Date().getFullYear();

    document.querySelectorAll(".current-year").forEach(function (element) {
        element.textContent = currentYear;
    });

    /* =========================================
       6. TABLE ROW HIGHLIGHT
    ========================================= */

    document.querySelectorAll(".admin-table tbody tr").forEach(function (row) {
        row.addEventListener("click", function (event) {
            const target = event.target;

            if (
                target.closest("button") ||
                target.closest("a") ||
                target.closest("input") ||
                target.closest("select") ||
                target.closest("textarea")
            ) {
                return;
            }

            row.classList.toggle("selected");
        });
    });

    /* =========================================
       7. FORM VALIDATION
    ========================================= */

    document.querySelectorAll(".admin-form").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                form.reportValidity();
            }
        });
    });

    /* =========================================
       8. PREMIUM NOTIFICATION SYSTEM
    ========================================= */

    let notificationTimer = null;

    window.showAdminNotification = function (
        message,
        type = "success"
    ) {
        const oldNotification = document.querySelector(
            ".admin-live-notification"
        );

        if (oldNotification) {
            oldNotification.remove();
        }

        if (notificationTimer) {
            clearTimeout(notificationTimer);
        }

        const notification = document.createElement("div");

        notification.className =
            "admin-alert admin-alert-" + type +
            " admin-live-notification";

        notification.textContent = message;

        notification.setAttribute("role", "status");
        notification.setAttribute("aria-live", "polite");

        Object.assign(notification.style, {
            position: "fixed",
            top: "20px",
            right: "20px",
            zIndex: "99999",
            maxWidth: "90%",
            padding: "15px 22px",
            borderRadius: "12px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            fontSize: "14px",
            fontWeight: "600",
            opacity: "0",
            transform: "translateY(-10px)",
            transition: "opacity 0.25s ease, transform 0.25s ease"
        });

        document.body.appendChild(notification);

        requestAnimationFrame(function () {
            notification.style.opacity = "1";
            notification.style.transform = "translateY(0)";
        });

        notificationTimer = setTimeout(function () {
            notification.style.opacity = "0";
            notification.style.transform = "translateY(-10px)";

            setTimeout(function () {
                notification.remove();
            }, 250);
        }, 3500);
    };

    /* =========================================
       9. GLOBAL ERROR HANDLING
    ========================================= */

    window.addEventListener("error", function (event) {
        console.error(
            "Admin Dashboard Error:",
            event.message
        );
    });

    /* =========================================
       10. INITIALIZATION
    ========================================= */

    console.log(
        "Agaro Secondary School Admin Dashboard initialized."
    );

});
