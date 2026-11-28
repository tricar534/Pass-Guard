// ==========================================
// PassGuard - Password Generator
// ==========================================

// This file reads the generator options, builds a random
// password from the selected character groups, and copies it.

console.log("Password Generator JavaScript connected!");


// ==========================================
// Character Groups
// ==========================================

// Each group holds the characters that can be used
const UPPERCASE_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE_LETTERS = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*";

// Allowed password lengths (same as the min and max in the HTML)
const MIN_LENGTH = 8;
const MAX_LENGTH = 64;


// ==========================================
// Get Elements from HTML
// ==========================================

// Output box, Copy button, and feedback message
const generatedPassword = document.getElementById("generated-password");
const copyButton = document.getElementById("copy-btn");
const generatorMessage = document.getElementById("generator-message");

// Options form, length field, and Generate button
const generatorForm = document.getElementById("generator-form");
const lengthInput = document.getElementById("password-length");
const generateButton = document.getElementById("generate-btn");

// The four character-type checkboxes
const uppercaseCheckbox = document.getElementById("include-uppercase");
const lowercaseCheckbox = document.getElementById("include-lowercase");
const numbersCheckbox = document.getElementById("include-numbers");
const symbolsCheckbox = document.getElementById("include-symbols");


// ==========================================
// Helper Functions
// ==========================================

// Shows a message under the password box
// Red for errors, green for success
function showMessage(text, isError) {

    generatorMessage.textContent = text;

    if (isError) {
        generatorMessage.style.color = "red";
    }
    else {
        generatorMessage.style.color = "green";
    }
}

// Returns a secure random whole number from 0 up to (but not including) max.
// crypto.getRandomValues() uses the browser's secure random generator,
// which is safer for passwords than Math.random().
function getRandomIndex(max) {

    const randomValues = new Uint32Array(1);

    // Largest multiple of max that fits in a 32-bit number.
    // Numbers at or above this limit are thrown away and picked again,
    // so every index has exactly the same chance of being chosen.
    const limit = Math.floor(4294967296 / max) * max;

    do {
        crypto.getRandomValues(randomValues);
    } while (randomValues[0] >= limit);

    return randomValues[0] % max;
}

// Returns one random character from a string of characters
function getRandomCharacter(characters) {
    return characters[getRandomIndex(characters.length)];
}

// Shuffles an array in place (Fisher-Yates shuffle)
// so the guaranteed characters are not always at the start
function shuffleArray(array) {

    for (let i = array.length - 1; i > 0; i--) {

        // Pick a random position from 0 to i
        const j = getRandomIndex(i + 1);

        // Swap the two items
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
}


// ==========================================
// Generate Password
// ==========================================

// Reads the options, validates them, and displays a new password
function generatePassword() {

    // Read the selected length as a number
    const length = Number(lengthInput.value);

    // ==========================================
    // Validate the Length
    // ==========================================

    // Must be a whole number from 8 through 64
    if (lengthInput.value.trim() === "" || !Number.isInteger(length) ||
        length < MIN_LENGTH || length > MAX_LENGTH) {

        generatedPassword.value = "";
        showMessage("Please choose a whole number from " + MIN_LENGTH +
                    " to " + MAX_LENGTH + " for the length.", true);
        return;
    }

    // ==========================================
    // Build the Selected Character Groups
    // ==========================================

    // Array of the groups the user checked
    let selectedGroups = [];

    if (uppercaseCheckbox.checked) { selectedGroups.push(UPPERCASE_LETTERS); }
    if (lowercaseCheckbox.checked) { selectedGroups.push(LOWERCASE_LETTERS); }
    if (numbersCheckbox.checked) { selectedGroups.push(NUMBERS); }
    if (symbolsCheckbox.checked) { selectedGroups.push(SYMBOLS); }

    // At least one character type must be selected
    if (selectedGroups.length === 0) {
        generatedPassword.value = "";
        showMessage("Please select at least one character type.", true);
        return;
    }

    // Combine every selected group into one string of allowed characters
    const allAllowedCharacters = selectedGroups.join("");

    // ==========================================
    // Create the Password
    // ==========================================

    let passwordCharacters = [];

    // First, add one character from EACH selected group
    // so no checked character type is left out
    for (let group of selectedGroups) {
        passwordCharacters.push(getRandomCharacter(group));
    }

    // Fill the rest of the length with any allowed character
    while (passwordCharacters.length < length) {
        passwordCharacters.push(getRandomCharacter(allAllowedCharacters));
    }

    // Mix up the order, then join the array into one string
    shuffleArray(passwordCharacters);
    const newPassword = passwordCharacters.join("");

    // Display the new password
    generatedPassword.value = newPassword;
    copyButton.textContent = "Copy";
    showMessage("New " + length + "-character password generated.", false);
}


// ==========================================
// Copy Password
// ==========================================

copyButton.addEventListener("click", function() {

    const password = generatedPassword.value;

    // Nothing to copy if the box is empty
    if (password === "") {
        showMessage("Nothing to copy. Generate a password first.", true);
        return;
    }

    // Copy the password to the clipboard
    navigator.clipboard.writeText(password).then(function() {

        copyButton.textContent = "Copied!";
        showMessage("Password copied to the clipboard.", false);

    }).catch(function() {

        // If copying is blocked, select the text so the user can copy it by hand
        generatedPassword.select();
        copyButton.textContent = "Copy";
        showMessage("Copy failed. The password is selected, so press Ctrl+C (or Cmd+C) to copy it.", true);

    });
});


// ==========================================
// Event Listeners
// ==========================================

// Generate a password when the button is clicked
generateButton.addEventListener("click", generatePassword);

// Pressing Enter in the length field would normally submit the form
// and reload the page, so generate a password instead
generatorForm.addEventListener("submit", function(event) {
    event.preventDefault();
    generatePassword();
});

// Save the instructions from the HTML so they can be shown again
const defaultHint = generatorMessage.textContent.trim();

// Show a password right away when the page loads,
// then put the instructions back under the password box
generatePassword();
generatorMessage.textContent = defaultHint;
generatorMessage.style.color = "";
