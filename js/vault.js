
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

// This function displays all accounts in the vault
function displayAccounts() {

    // Clear existing cards before displaying accounts
    vaultList.innerHTML = "";

    // Loop through each account in the array
    for (let account of vaultAccounts) {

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
    }
}

// Display the demo accounts when the page loads
displayAccounts();
