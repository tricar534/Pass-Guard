// ==========================================
// PassGuard - Password Checker
// ==========================================

// This file handles password checking,
// strength calculations, and DOM interactions.

console.log("Password Checker JavaScript connected!");

// ==========================================
// Show and hide password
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
// Helper Functions
// ==========================================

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

 // This function displays a recommendation
 function addRecommendation(message) {

     // Create a new list item (<li>)
     const item = document.createElement("li");

     // Set the text of the list item
     item.textContent = message;

     // Add the new list item to the recommendation list
     recommendationList.appendChild(item);

 }

// ==========================================
// Password requirement validation
// ==========================================

// Get each requirement from the HTML using its ID
const lengthRequirement = document.getElementById("req-length");
const uppercaseRequirement = document.getElementById("req-uppercase");
const lowercaseRequirement = document.getElementById("req-lowercase");
const numberRequirement = document.getElementById("req-number");
const specialRequirement = document.getElementById("req-special");

// Get the strength text element from HTML
const strengthText = document.getElementById("strength-text");

// Get the colored strength bar from HTML
const strengthFill = document.getElementById("strength-fill");

// Get the recommendation list from HTML
const recommendationList = document.getElementById("recommendation-list");


// Checks password requirements, calculates strength,
// updates the strength meter, and displays recommendations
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
        
        // Reset the strength label when password input is empty
        strengthText.textContent = "Strength: Not checked yet";

        // Reset the strength meter to empty
        strengthFill.style.width = "0%";
        strengthFill.style.backgroundColor = "gray";

        // Clear recommendations when password is empty
        recommendationList.innerHTML = "";

        // Display the default recommendation
        addRecommendation("Enter a password to see suggestions.");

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
    

    // ==========================================
    // Password strength calculation
    // ==========================================

    // Start with a score of zero
    let score = 0;

    // Add one point for each requirement met
    if (hasLength) { score++; }
    if (hasUppercase) { score++; }
    if (hasLowercase) { score++; }
    if (hasNumber) { score++; }
    if (hasSpecial) { score++; }

    // Determine password strength and update the meter
    if (password.length >= 12 && score === 5) {

        // Strong password - green bar at 100%
        strengthText.textContent = "Strength: Strong";
        strengthFill.style.width = "100%";
        strengthFill.style.backgroundColor = "green";
    }
    else if (hasLength && score >= 3) {

        // Medium password - orange bar at 60%
        strengthText.textContent = "Strength: Medium";
        strengthFill.style.width = "60%";
        strengthFill.style.backgroundColor = "orange";
    }
    else {

        // Weak password - red bar at 25%
        strengthText.textContent = "Strength: Weak";
        strengthFill.style.width = "25%";
        strengthFill.style.backgroundColor = "red";
    }

    // ==========================================
    // Update Password Recommendations
    // ==========================================

    // Clear old recommendations before adding new ones
    recommendationList.innerHTML = "";

    // Recommend a longer password if needed
    if (!hasLength) { addRecommendation("Use at least 8 characters."); }
    else if (password.length < 12) { addRecommendation("Try using at least 12 characters."); }

    // Check which character types are missing
    if (!hasUppercase) { addRecommendation("Add an uppercase letter."); }
    if (!hasLowercase) { addRecommendation("Add a lowercase letter."); }
    if (!hasNumber) { addRecommendation("Include a number."); }
    if (!hasSpecial) { addRecommendation("Include a special character."); }

    // Display a message if all basic requirements are met
    if (password.length >= 12 && score === 5) { 
        addRecommendation("All basic requirements met! Use a unique, unpredictable password."); 
    }

}

// ==========================================
// Event Listener
// ==========================================

// Run checkRequirements every time the user types automatically
passwordInput.addEventListener("input", checkRequirements);



// ==========================================
// Copy Password
// ==========================================

// Get the Copy Password button from HTML
const copyButton = document.getElementById("copy-password-btn");

// Listen for clicks on the Copy Password button
copyButton.addEventListener("click", function() {

    // Get the current password from the input
    const password = passwordInput.value;

    // Check if the password input is empty
    if (password === "") {
        copyButton.textContent = "Nothing to Copy";
        return;
    }

    // Copy the password to the clipboard
    navigator.clipboard.writeText(password).then(function() {

        // Update the button after copying successfully
        copyButton.textContent = "Copied!";

    }).catch(function() {

        // Display a message if copying fails
        copyButton.textContent = "Copy Failed";

    });
});

// Reset button text when the password changes
passwordInput.addEventListener("input", function() {
    copyButton.textContent = "Copy Password";
});
