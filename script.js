const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    // Stop page from refreshing
    event.preventDefault();

    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;

    // Error elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const phoneError = document.getElementById("phoneError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");
    const termsError = document.getElementById("termsError");
    const successMessage = document.getElementById("successMessage");

    // Clear old errors
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
    termsError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name validation
    if (name === "") {
        nameError.textContent = "Name is required";
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Email is required";
        isValid = false;
    } 
    else if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email";
        isValid = false;
    }

    // Phone validation
    const phonePattern = /^[0-9]{10}$/;

    if (phone === "") {
        phoneError.textContent = "Phone number is required";
        isValid = false;
    } 
    else if (!phonePattern.test(phone)) {
        phoneError.textContent = "Enter a valid 10-digit phone number";
        isValid = false;
    }

    // Password validation
    if (password === "") {
        passwordError.textContent = "Password is required";
        isValid = false;
    } 
    else if (password.length < 8) {
        passwordError.textContent =
            "Password must contain at least 8 characters";
        isValid = false;
    }

    // Confirm password
    if (confirmPassword === "") {
        confirmPasswordError.textContent =
            "Please confirm your password";
        isValid = false;
    } 
    else if (password !== confirmPassword) {
        confirmPasswordError.textContent =
            "Passwords do not match";
        isValid = false;
    }

    // Terms
    if (!terms) {
        termsError.textContent =
            "You must accept the Terms & Conditions";
        isValid = false;
    }

    // Final result
    if (isValid) {

        successMessage.textContent =
            "Registration successful!";

        // Reset form
        form.reset();
    }

});