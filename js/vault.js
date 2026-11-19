
 // ==========================================
 // PassGuard - Password Vault
 // ==========================================

 // This file handles adding, displaying,
 // and searching demo password entries.

 console.log("Password Vault JavaScript connected!");


 // ==========================================
 // Demo Vault Accounts
 // ==========================================

 // Create an array to hold our account objects
 let vaultAccounts = [
     {
         id: 1,
         website: "GitHub",
         username: "alex.rivera",
         password: "samplepassword1"
     },
     {
         id: 2,
         website: "Canvas",
         username: "arivera@university.edu",
         password: "samplepassword2"
     },
     {
         id: 3,
         website: "Spotify",
         username: "alexr.music@gmail.com",
         password: "samplepassword3"
     }
 ];

 // Display the number of demo accounts in the console
 console.log("Vault accounts:", vaultAccounts.length);

// ==========================================
// Display Vault Accounts
// ==========================================

// Get the vault list container from HTML
const vaultList = document.getElementById("vault-list");

// Get the search input from HTML
const searchInput = document.getElementById("vault-search");

// This function displays all accounts in the vault

function displayAccounts() {

    // Clear existing cards before displaying accounts
    vaultList.innerHTML = "";

    // Get the current search text
    // Convert to lowercase so searching is not case-sensitive
    const searchText = searchInput.value.toLowerCase().trim();

    // Count how many accounts match the search
    let matchCount = 0;

    // Loop through each account in the array
    for (let account of vaultAccounts) {

        // Convert the account information to lowercase
        const websiteName = account.website.toLowerCase();
        const usernameName = account.username.toLowerCase();

        // Skip accounts that do not match the search
        if (!websiteName.includes(searchText) && !usernameName.includes(searchText)) {
            continue;
        }

        // This account matches the search
        matchCount++;

        // Create a card for the account
        const card = document.createElement("article");
        card.className = "vault-card";

        // Create the card header
        const header = document.createElement("div");
        header.className = "vault-card-header";

        // Display the website name
        const website = document.createElement("h3");
        website.textContent = account.website;

        // Display a label for demo accounts
        const meta = document.createElement("span");
        meta.className = "vault-meta";
        meta.textContent = "Demo account";

        header.appendChild(website);
        header.appendChild(meta);

        // Create the username section
        const usernameField = document.createElement("p");
        usernameField.className = "vault-field";

        const usernameLabel = document.createElement("span");
        usernameLabel.textContent = "Username";

        usernameField.appendChild(usernameLabel);
        usernameField.appendChild(
            document.createTextNode(account.username)
        );

        // Create the password section
        const passwordField = document.createElement("div");
        passwordField.className = "vault-field";

        const passwordLabel = document.createElement("label");
        passwordLabel.textContent = "Password";
        passwordLabel.htmlFor = "pw-" + account.id;

        // Display the password in a hidden, read-only input
        const passwordInput = document.createElement("input");
        passwordInput.type = "password";
        passwordInput.id = "pw-" + account.id;
        passwordInput.value = account.password;
        passwordInput.readOnly = true;

        passwordField.appendChild(passwordLabel);
        passwordField.appendChild(passwordInput);

        // Create the Edit and Delete button container
        const actions = document.createElement("div");
        actions.className = "vault-actions";

        // Create Edit button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "btn btn-secondary";
        editButton.textContent = "Edit";

        // Create Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn btn-danger";
        deleteButton.textContent = "Delete";

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        // Put all the sections inside the card
        card.appendChild(header);
        card.appendChild(usernameField);
        card.appendChild(passwordField);
        card.appendChild(actions);

        // Add the completed card to the webpage
        vaultList.appendChild(card);

    } // End of for loop

    // Show a message if no accounts match the search
    if (matchCount === 0) {

        // Create a paragraph for the message
        const message = document.createElement("p");

        // Set the message text
        message.textContent = "No matching accounts found.";

        // Display the message on the webpage
        vaultList.appendChild(message);
    }

} // End of displayAccounts function



// ==========================================
// Add New Vault Account
// ==========================================

// Get the Add Password form from HTML
const addPasswordForm = document.getElementById("add-password-form");

// Get the three input fields from HTML
const websiteInput = document.getElementById("new-website");
const usernameInput = document.getElementById("new-username");
const newPasswordInput = document.getElementById("new-password");

// Get the form message element from HTML
const formMessage = document.getElementById("form-message");

// Start new account IDs at 4 because demo accounts use 1, 2, and 3
let nextAccountId = 4;


// Listen for the form being submitted
addPasswordForm.addEventListener("submit", function(event) {

    // Prevent the browser from refreshing the page
    event.preventDefault();

    // Get the information entered by the user
    const website = websiteInput.value.trim();
    const username = usernameInput.value.trim();
    const password = newPasswordInput.value;

    // ==========================================
    // Form Validation
    // ==========================================

    // Check if the website field is empty
    if (website === "") {
        formMessage.textContent = "Please enter a website.";
        formMessage.style.color = "red";
        return;
    }

    // Check if the username field is empty
    if (username === "") {
        formMessage.textContent = "Please enter a username or email.";
        formMessage.style.color = "red";
        return;
    }

    // Check if the password field is empty or only spaces
    if (password.trim() === "") {
        formMessage.textContent = "Please enter a password.";
        formMessage.style.color = "red";
        return;
    }

    // Create a new account object
    const newAccount = {
        id: nextAccountId,
        website: website,
        username: username,
        password: password
    };

    // Add the new account to our vault array
    vaultAccounts.push(newAccount);

    // Increase the ID for the next account
    nextAccountId++;

    // Refresh the displayed account cards
    displayAccounts();

    // Clear the form after saving
    addPasswordForm.reset();

    // Tell the user the demo account was added successfully
    formMessage.textContent = "Demo account added successfully!";
    formMessage.style.color = "green";
});

// Clear the previous message when the user types in the form
addPasswordForm.addEventListener("input", function() {
    formMessage.textContent = "";
});

// ==========================================
// Search Vault Accounts
// ==========================================

// Run displayAccounts whenever the user types in Search
searchInput.addEventListener("input", displayAccounts);

// Display the demo accounts when the page loads
displayAccounts();
