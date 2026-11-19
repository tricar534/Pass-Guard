// Get the password input from HTML
const passwordInput = document.getElementById("password");

// Get the Show Password checkbox from HTML
const showPassword = document.getElementById("show-password");

// Listen for changes to the checkbox
showPassword.addEventListener("change", function() {

    // If the checkbox is checked, show the password
    if (showPassword.checked) {
        passwordInput.type = "text";
    }
    // Otherwise, hide the password
    else {
        passwordInput.type = "password";
    }

});


// PassGuard - Password Checker
// This file handles the interactive features
// of the password checker page.

// Test that the JavaScript file is connected to HTML
console.log("Password Checker JavaScript connected!");