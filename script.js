// Wait until the page loads
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scroll to form
    window.scrollToForm = function () {
        const form = document.getElementById("lead-form");
        form.scrollIntoView({ behavior: "smooth" });
    };

    // Form validation
    window.validateForm = function () {
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const message = document.getElementById("message");

        // Reset message
        message.textContent = "";

        if (name.value.trim() === "" || 
            email.value.trim() === "" || 
            phone.value.trim() === "") {

            message.textContent = "⚠️ All fields are required!";
            message.style.color = "red";
            return false;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            message.textContent = "⚠️ Enter a valid email address!";
            message.style.color = "red";
            return false;
        }

        // Phone validation (10 digits)
        const phonePattern = /^[0-9]{10}$/;
        if (!phonePattern.test(phone.value)) {
            message.textContent = "⚠️ Phone number must be 10 digits!";
            message.style.color = "red";
            return false;
        }

        // Success
        message.textContent = "✅ Thank you! We will contact you shortly.";
        message.style.color = "green";

        // Clear form
        document.querySelector("form").reset();

        return false; // Prevent page refresh
    };
});
