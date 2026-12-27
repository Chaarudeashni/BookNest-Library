
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("show");

        const isExpanded = navLinks.classList.contains("show");
        menuToggle.setAttribute("aria-expanded", isExpanded);
        menuToggle.textContent = isExpanded ? "✕" : "☰";
    });

    // Close menu after clicking a link
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// Contact Form Validation

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (!name || !email || !subject || !message) {
            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";
            return;
        }

        if (message.length < 10) {
            formMessage.textContent =
                "Message must contain at least 10 characters.";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent =
            "Thank you, " + name + "! Your form passed validation.";
        formMessage.style.color = "green";

        contactForm.reset();

    });

}

// FAQ Accordion

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");
    const icon = question.querySelector("span");

    question.addEventListener("click", function () {

        const isActive = item.classList.contains("active");

        // Close all FAQ items
        faqItems.forEach(function (faq) {
            faq.classList.remove("active");
            faq.querySelector(".faq-question").setAttribute(
                "aria-expanded", "false"
            );
            faq.querySelector(".faq-question span").textContent = "+";
        });

        // Open selected FAQ item
        if (!isActive) {
            item.classList.add("active");
            question.setAttribute("aria-expanded", "true");
            icon.textContent = "−";
        }

    });

    question.setAttribute("aria-expanded", "false");

});
