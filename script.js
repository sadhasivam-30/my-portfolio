

// ===== Email Popup =====

let emailCloseTimer = null;

function showEmail() {

    const panel = document.getElementById("email-panel");
    const copyButton = document.getElementById("copy-button");

    // Cancel any previous closing timer
    clearTimeout(emailCloseTimer);

    // Toggle the email panel
    const isOpen = panel.style.display === "flex";

    panel.style.display = isOpen ? "none" : "flex";

    // Reset button text when opening
    if (!isOpen) {
        copyButton.textContent = "Copy";
    }

}


// ===== Copy Email =====

async function copyEmail() {

    const email = document.getElementById("email-address").textContent.trim();
    const panel = document.getElementById("email-panel");
    const copyButton = document.getElementById("copy-button");

    clearTimeout(emailCloseTimer);

    try {

        await navigator.clipboard.writeText(email);

        copyButton.textContent = "✓ Copied!";

        emailCloseTimer = setTimeout(() => {

            panel.style.display = "none";
            copyButton.textContent = "Copy";

        }, 2000);

    } catch (error) {

        copyButton.textContent = "Failed";

    }

}

// ===== Automatic Copyright Year =====

document.getElementById("current-year").textContent =
    new Date().getFullYear();
document.getElementById("tech-year").textContent =
    new Date().getFullYear();

function toggleMenu() {

    const menu = document.getElementById("nav-menu");
    const button = document.querySelector(".menu-toggle");

    menu.classList.toggle("active");

    button.setAttribute(
        "aria-expanded",
        menu.classList.contains("active")
    );

}

// Close mobile menu after selecting a navigation link

document.querySelectorAll("#nav-menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        const menu = document.getElementById("nav-menu");
        const button = document.querySelector(".menu-toggle");

        menu.classList.remove("active");
        button.setAttribute("aria-expanded", "false");

    });

});

// ===== Name Typing Animation =====

const nameText = "SADHASIVAM S";
const nameElement = document.getElementById("typed-name");

let nameIndex = 0;

nameElement.textContent = "";

function typeName() {

    if (nameIndex < nameText.length) {

        nameElement.textContent += nameText.charAt(nameIndex);

        nameIndex++;

        setTimeout(typeName, 100);

    }

}

typeName();

// ===== Project Details Popup =====

let lastFocusedProject = null;

function openProject(project) {

    const modal = document.getElementById("project-modal");
    const closeButton = modal.querySelector(".modal-close");

    // Remember the project card that opened the popup
    lastFocusedProject = document.activeElement;

    const allDetails = document.querySelectorAll(".project-details");

    // Hide all project details first
    allDetails.forEach(function(detail) {
        detail.classList.remove("active");
    });

    // Show the selected project
    document.getElementById(project + "-details")
        .classList.add("active");

    // Open popup
    modal.classList.add("active");

    // Prevent background scrolling
    document.body.style.overflow = "hidden";

    // Move keyboard focus to the close button
    closeButton.focus();
}

// Close popup

function closeProject() {

    const modal = document.getElementById("project-modal");

    if (!modal.classList.contains("active")) {
        return;
    }

    modal.classList.remove("active");

    document.body.style.overflow = "auto";

    // Return focus to the project card
    if (lastFocusedProject) {
        lastFocusedProject.focus();
    }
}

// Close popup when clicking outside the content

document.getElementById("project-modal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeProject();
        }

    });


// Close popup using Escape key

document.addEventListener("keydown", function(event) {

    const modal = document.getElementById("project-modal");

    if (event.key === "Escape" && modal.classList.contains("active")) {
        closeProject();
    }

});

// ===== Scroll Reveal Animation =====

const revealElements = document.querySelectorAll(
    ".section-label, .about h2, .about p, .about-tags, .skill-card, .project-card, .contact-description, .contact-card"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});


// ===== Active Navigation Highlight =====

const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #contact"
);

const navLinks = document.querySelectorAll(".navbar nav a");

const sectionObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            navLinks.forEach(function(link) {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                '.navbar nav a[href="#' + entry.target.id + '"]'
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    threshold: 0.35
});

sections.forEach(function(section) {
    sectionObserver.observe(section);
});