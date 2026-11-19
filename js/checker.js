 // ==========================================
 // Show and hide password input
 // ==========================================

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

 // ==========================================
 // Password requirement validation
 // ==========================================

 // Get each requirement from the HTML using its ID
 const lengthRequirement = document.getElementById("req-length");
 const uppercaseRequirement = document.getElementById("req-uppercase");
 const lowercaseRequirement = document.getElementById("req-lowercase");
 const numberRequirement = document.getElementById("req-number");
 const specialRequirement = document.getElementById("req-special");


 // This function changes the requirement's text color
 // Green means the requirement passed, red means it failed
 function updateRequirement(requirement, passed) {

     if (passed) {
         requirement.style.color = "green";
     }
     else {
         requirement.style.color = "red";
     }

 }


 // This function checks the password against all 5 requirements
 function checkRequirements() {

     // Get the current password typed by the user
     const password = passwordInput.value;

     // If the input is empty, reset the colors
     if (password === "") {
         lengthRequirement.style.color = "";
         uppercaseRequirement.style.color = "";
         lowercaseRequirement.style.color = "";
         numberRequirement.style.color = "";
         specialRequirement.style.color = "";
         return;
     }

     // Check the password length and character types
     const hasLength = password.length >= 8;
     const hasUppercase = /[A-Z]/.test(password);
     const hasLowercase = /[a-z]/.test(password);
     const hasNumber = /[0-9]/.test(password);
     const hasSpecial = /[^A-Za-z0-9\s]/.test(password);

     // Update the colors of the HTML requirements
     updateRequirement(lengthRequirement, hasLength);
     updateRequirement(uppercaseRequirement, hasUppercase);
     updateRequirement(lowercaseRequirement, hasLowercase);
     updateRequirement(numberRequirement, hasNumber);
     updateRequirement(specialRequirement, hasSpecial);

 }

 // Run checkRequirements every time the user types
 passwordInput.addEventListener("input", checkRequirements);


// PassGuard - Password Checker
// This file handles the interactive features
// of the password checker page.

// Test that the JavaScript file is connected to HTML
console.log("Password Checker JavaScript connected!");