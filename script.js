// =================================
// PAWAN INDRACHAPA PORTFOLIO
// ACCESSIBLE, DEFENSIVE INTERACTIONS
// =================================

"use strict";

const body = document.body;

// THEME SWITCHER
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle ? themeToggle.querySelector("iconify-icon") : null;
const themeStorageKey = "pawan-portfolio-theme";

function readSavedTheme() {
    try {
        return localStorage.getItem(themeStorageKey);
    } catch (error) {
        return null;
    }
}

function saveTheme(theme) {
    try {
        localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
        // The theme still works for the current page if storage is unavailable.
    }
}

const savedTheme = readSavedTheme();
const prefersLight = window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches;

if (savedTheme === "light" || savedTheme === "dark") {
    body.classList.toggle("light", savedTheme === "light");
} else {
    body.classList.toggle("light", Boolean(prefersLight));
}

function updateThemeIcon() {
    if (!themeIcon) return;

    themeIcon.setAttribute(
        "icon",
        body.classList.contains("light")
            ? "solar:moon-bold"
            : "solar:sun-bold"
    );
}

updateThemeIcon();

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        body.classList.toggle("light");
        saveTheme(body.classList.contains("light") ? "light" : "dark");
        updateThemeIcon();
    });
}

// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuIcon = menuToggle ? menuToggle.querySelector("iconify-icon") : null;

function closeMenu() {
    if (!navLinks || !menuToggle) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");

    if (menuIcon) {
        menuIcon.setAttribute("icon", "solar:hamburger-menu-bold");
    }
}

if (menuToggle && navLinks) {
    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));

        if (menuIcon) {
            menuIcon.setAttribute(
                "icon",
                isOpen ? "solar:close-circle-bold" : "solar:hamburger-menu-bold"
            );
        }
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });
}

// CURRENT YEAR
const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}

// SCROLL REVEAL
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
}

// ACTIVE NAVIGATION
const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window && sections.length && navigationLinks.length) {
    const sectionObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    navigationLinks.forEach(function (link) {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === "#" + entry.target.id
                        );
                    });
                }
            });
        },
        { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });
}

// 3D PROFILE CARD EFFECT
const profileCard = document.getElementById("profile3D");
const supports3D = window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (profileCard && supports3D) {
    profileCard.addEventListener("mousemove", function (event) {
        const rect = profileCard.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        profileCard.style.animation = "none";
        profileCard.style.transform =
            "rotateY(" + (-x * 24) + "deg) rotateX(" + (y * 20) +
            "deg) translateZ(25px)";
    });

    profileCard.addEventListener("mouseleave", function () {
        profileCard.style.transform = "rotateY(-13deg) rotateX(7deg)";
        profileCard.style.animation = "cardFloat 6s ease-in-out infinite";
    });
}

// PROJECT CARD 3D EFFECT
if (supports3D) {
    document.querySelectorAll(".project-card").forEach(function (card) {
        card.addEventListener("mousemove", function (event) {
            const rect = card.getBoundingClientRect();
            if (!rect.width || !rect.height) return;

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            card.style.transform =
                "perspective(900px) rotateY(" + (x * 8) +
                "deg) rotateX(" + (-y * 8) + "deg) translateY(-8px)";
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "";
        });
    });
}

// CONTACT FORM
// This static portfolio opens the visitor's email app; it does not send mail
// through a server. A backend service is required for in-page email delivery.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const subject = String(formData.get("subject") || "").trim() ||
            "Portfolio enquiry";
        const message = String(formData.get("message") || "").trim();

        const emailBody = [
            "Name: " + name,
            "Email: " + email,
            "",
            message
        ].join("\n");

        if (formStatus) {
            formStatus.textContent =
                "Opening your email app. Please press Send there to deliver your message.";
        }

        window.location.href =
            "mailto:pawanindrachapa01@gmail.com?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(emailBody);
    });
}
