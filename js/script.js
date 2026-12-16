const toggleButton = document.querySelector("#toggleIntro");
const intro = document.querySelector("#intro");

if (toggleButton && intro) {
    toggleButton.addEventListener("click", function () {
        intro.hidden = !intro.hidden;
    });
}

const contactForm = document.querySelector("#contactForm");
const feedback = document.querySelector("#formFeedback");

if (contactForm && feedback) {
    const fields = contactForm.querySelectorAll("input, textarea");

    // Use the message on the page for validation feedback.
    contactForm.noValidate = true;

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const errors = [];
    let firstInvalidField = null;

    for (const field of fields) {
        if (field.value.trim() === "") {
            errors.push(`Please fill in the ${field.name} field.`);
            firstInvalidField ??= field;
        } else if (field.validity.typeMismatch) {
            errors.push("Please enter a valid email address.");
            firstInvalidField ??= field;
        }
    }

    if (firstInvalidField) {
        feedback.textContent = errors.join(" ");
        firstInvalidField.focus();
        return;
    }

    feedback.textContent = "All fields are filled in correctly.";
});
}