
/* =================================================
   AGARO SECONDARY SCHOOL
   OPTIMIZED PREMIUM JAVASCRIPT
   DAILY THEMES + ANIMATIONS + WEBSITE FEATURES
================================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* =========================================
       1. DAILY DESIGN ROTATION
       ETHIOPIA TIMEZONE
    ========================================= */

    const dailyThemes = [
        "emerald-luxury",
        "royal-burgundy",
        "arctic-blue",
        "midnight-gold",
        "modern-glass",
        "swiss-minimalist",
        "imperial-academic",
        "futuristic-neon",
        "ivory-editorial",
        "royal-navy",
        "aurora-gradient",
        "obsidian-luxury",
        "scandinavian-modern",
        "crimson-excellence",
        "oceanic-blue",
        "emerald-glass",
        "3d-interactive",
        "contemporary-magazine",
        "platinum-premium",
        "ultra-luxury-signature"
    ];

    function applyDailyTheme() {
        const dateParts = new Intl.DateTimeFormat("en", {
            timeZone: "Africa/Addis_Ababa",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).formatToParts(new Date());

        const year = Number(
            dateParts.find(part => part.type === "year").value
        );

        const month = Number(
            dateParts.find(part => part.type === "month").value
        );

        const day = Number(
            dateParts.find(part => part.type === "day").value
        );

        const currentDay = Math.floor(
            Date.UTC(year, month - 1, day) / 86400000
        );

        const themeIndex =
            ((currentDay % dailyThemes.length) + dailyThemes.length)
            % dailyThemes.length;

        const selectedTheme = dailyThemes[themeIndex];

        document.body.setAttribute(
            "data-theme",
            selectedTheme
        );

        console.log(
            "Today's Agaro School Theme:",
            selectedTheme
        );
    }

    applyDailyTheme();


    /* =========================================
       2. PAGE LOADER
    ========================================= */

    const pageLoader = document.getElementById("pageLoader");

    let loaderHidden = false;

    function hideLoader() {
        if (!pageLoader || loaderHidden) return;

        loaderHidden = true;

        pageLoader.classList.add("hidden");

        setTimeout(function () {
            pageLoader.style.display = "none";
        }, 650);
    }

    window.addEventListener("load", hideLoader, {
        once: true
    });

    if (document.readyState === "complete") {
        hideLoader();
    }

    setTimeout(hideLoader, 3000);


    /* =========================================
       3. MOBILE NAVIGATION
    ========================================= */

    const menuToggle = document.getElementById("menuToggle");

    const mainNav = document.getElementById("mainNav");

    const navLinks = document.querySelectorAll(".nav-link");

    function closeMenu() {
        if (!menuToggle || !mainNav) return;

        mainNav.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );
    }

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {

            const isOpen =
                !mainNav.classList.contains("active");

            mainNav.classList.toggle(
                "active",
                isOpen
            );

            menuToggle.classList.toggle(
                "active",
                isOpen
            );

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation"
                    : "Open navigation"
            );

        });

        navLinks.forEach(function (link) {

            link.addEventListener(
                "click",
                closeMenu
            );

        });

        document.addEventListener("click", function (event) {

            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        });

    }


    /* =========================================
       4. HEADER SCROLL EFFECT
    ========================================= */

    const siteHeader =
        document.getElementById("siteHeader");

    let scrollScheduled = false;

    function updateHeader() {

        if (!siteHeader || scrollScheduled) return;

        scrollScheduled = true;

        window.requestAnimationFrame(function () {

            siteHeader.classList.toggle(
                "scrolled",
                window.scrollY > 40
            );

            scrollScheduled = false;

        });

    }

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

    updateHeader();


    /* =========================================
       5. SCROLL REVEAL ANIMATION
    ========================================= */

    const revealElements =
        document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(
                function (entries, observer) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "visible"
                            );

                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -35px 0px"
                }
            );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }


    /* =========================================
       6. GALLERY LIGHTBOX
    ========================================= */

    const galleryItems =
        document.querySelectorAll(".gallery-item");

    const lightbox =
        document.getElementById("lightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxClose =
        document.getElementById("lightboxClose");

    const lightboxPrev =
        document.getElementById("lightboxPrev");

    const lightboxNext =
        document.getElementById("lightboxNext");

    let currentImageIndex = 0;

    let touchStartX = 0;

    const galleryImages = Array.from(galleryItems)
        .map(function (item) {
            return item.querySelector("img");
        })
        .filter(Boolean);


    function showGalleryImage(index) {

        if (
            !galleryImages.length ||
            !lightboxImage
        ) {
            return;
        }

        currentImageIndex =
            (index + galleryImages.length)
            % galleryImages.length;

        const selectedImage =
            galleryImages[currentImageIndex];

        lightboxImage.src =
            selectedImage.src;

        lightboxImage.alt =
            selectedImage.alt ||
            "School gallery image";

    }


    function openLightbox(index) {

        if (!lightbox) return;

        showGalleryImage(index);

        lightbox.classList.add("active");

        lightbox.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow = "hidden";

        if (lightboxClose) {
            lightboxClose.focus();
        }

    }


    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("active");

        lightbox.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow = "";

    }


    function previousImage() {

        showGalleryImage(
            currentImageIndex - 1
        );

    }


    function nextImage() {

        showGalleryImage(
            currentImageIndex + 1
        );

    }


    galleryItems.forEach(function (item, index) {

        item.addEventListener("click", function () {

            openLightbox(index);

        });

    });


    if (lightboxClose) {

        lightboxClose.addEventListener(
            "click",
            closeLightbox
        );

    }


    if (lightboxPrev) {

        lightboxPrev.addEventListener(
            "click",
            previousImage
        );

    }


    if (lightboxNext) {

        lightboxNext.addEventListener(
            "click",
            nextImage
        );

    }


    if (lightbox) {

        lightbox.addEventListener(
            "click",
            function (event) {

                if (event.target === lightbox) {
                    closeLightbox();
                }

            }
        );


        lightbox.addEventListener(
            "touchstart",
            function (event) {

                touchStartX =
                    event.changedTouches[0].screenX;

            },
            { passive: true }
        );


        lightbox.addEventListener(
            "touchend",
            function (event) {

                const touchEndX =
                    event.changedTouches[0].screenX;

                const difference =
                    touchEndX - touchStartX;

                if (Math.abs(difference) > 55) {

                    if (difference > 0) {
                        previousImage();
                    } else {
                        nextImage();
                    }

                }

            },
            { passive: true }
        );

    }


    document.addEventListener(
        "keydown",
        function (event) {

            if (
                !lightbox ||
                !lightbox.classList.contains("active")
            ) {
                return;
            }

            if (event.key === "Escape") {
                closeLightbox();
            }

            if (event.key === "ArrowLeft") {
                previousImage();
            }

            if (event.key === "ArrowRight") {
                nextImage();
            }

        }
    );


    /* =========================================
       7. CONTACT FORM
    ========================================= */

    const contactForm =
        document.getElementById("contactForm");

    const formStatus =
        document.getElementById("formStatus");

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                if (!contactForm.checkValidity()) {

                    contactForm.reportValidity();

                    return;

                }

                if (formStatus) {

                    formStatus.textContent =
                        "Thank you. Your message has been entered, but this form is not connected to the school's email system yet.";

                }

                contactForm.reset();

            }
        );

    }


    /* =========================================
       8. AUTOMATIC FOOTER YEAR
    ========================================= */

    const yearElement =
        document.getElementById("year");

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    /* =========================================
       9. INTERNAL NAVIGATION
    ========================================= */

    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                const targetId =
                    link.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }

                let target;

                try {
                    target =
                        document.querySelector(targetId);
                } catch (error) {
                    return;
                }

                if (target) {

                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }

            }
        );

    });


    /* =========================================
       10. IMAGE ERROR CHECK
    ========================================= */

    document.querySelectorAll("img").forEach(
        function (image) {

            image.addEventListener(
                "error",
                function () {

                    console.warn(
                        "Image could not load:",
                        image.src
                    );

                }
            );

        }
    );


    /* =========================================
       11. TYPEWRITER ANIMATION
    ========================================= */

    const typewriterElement =
        document.querySelector(".typewriter-text");

    if (typewriterElement) {

        const words = [
            "Potential.",
            "Knowledge.",
            "Excellence.",
            "Success."
        ];

        let wordIndex = 0;

        let charIndex =
            words[0].length;

        let deleting = true;


        function typeWriter() {

            const currentWord =
                words[wordIndex];

            charIndex +=
                deleting ? -1 : 1;

            typewriterElement.textContent =
                currentWord.substring(
                    0,
                    charIndex
                );

            let delay =
                deleting ? 55 : 100;


            if (
                deleting &&
                charIndex === 0
            ) {

                deleting = false;

                wordIndex =
                    (wordIndex + 1)
                    % words.length;

                delay = 350;

            } else if (
                !deleting &&
                charIndex ===
                words[wordIndex].length
            ) {

                deleting = true;

                delay = 1500;

            }

            setTimeout(
                typeWriter,
                delay
            );

        }

        setTimeout(
            typeWriter,
            1800
        );

    }


    /* =========================================
       12. HERO INITIALIZATION
    ========================================= */

    const hero =
        document.querySelector(".hero");

    if (hero) {

        hero.classList.add(
            "hero-ready"
        );

    }


    /* =========================================
       13. WEBSITE INITIALIZED
    ========================================= */

    console.log(
        "AGARO SECONDARY SCHOOL WEBSITE INITIALIZED"
    );

});
