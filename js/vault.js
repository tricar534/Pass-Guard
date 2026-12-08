
 // ==========================================
 // PassGuard - Password Vault
 // ==========================================

 // This file handles adding, displaying, searching,
 // editing, and deleting demo password entries.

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

        // Highlight the card if this account is being edited
        if (account.id === editingAccountId) {
            card.classList.add("editing");
        }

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

        // Create the Show/Hide button for this password
        const showButton = document.createElement("button");
        showButton.type = "button";
        showButton.className = "btn btn-secondary";
        showButton.textContent = "Show";

        // Screen readers hear "Show GitHub password" instead of just "Show"
        showButton.setAttribute("aria-label", "Show " + account.website + " password");

        // When clicked, switch THIS password between hidden and visible
        showButton.addEventListener("click", function() {

            // If the password is hidden, show it
            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                showButton.textContent = "Hide";
                showButton.setAttribute("aria-label", "Hide " + account.website + " password");
            }
            // Otherwise, hide it again
            else {
                passwordInput.type = "password";
                showButton.textContent = "Show";
                showButton.setAttribute("aria-label", "Show " + account.website + " password");
            }
        });

        // Put the password and the Show/Hide button side by side
        const passwordRow = document.createElement("div");
        passwordRow.className = "vault-password-row";
        passwordRow.appendChild(passwordInput);
        passwordRow.appendChild(showButton);

        passwordField.appendChild(passwordLabel);
        passwordField.appendChild(passwordRow);

        // Create the Edit and Delete button container
        const actions = document.createElement("div");
        actions.className = "vault-actions";

        // Create Edit button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "btn btn-secondary";
        editButton.textContent = "Edit";

        // Screen readers hear "Edit GitHub" instead of just "Edit"
        editButton.setAttribute("aria-label", "Edit " + account.website);

        // When clicked, load THIS account into the form
        editButton.addEventListener("click", function() {
            startEditing(account.id);
        });

        // Create Delete button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "btn btn-danger";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete " + account.website);

        // When clicked, remove THIS account from the vault
        deleteButton.addEventListener("click", function() {
            deleteAccount(account.id);
        });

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
        // (different message when every account has been deleted)
        if (vaultAccounts.length === 0) {
            message.textContent = "Your vault is empty. Add an account below.";
        }
        else {
            message.textContent = "No matching accounts found.";
        }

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

// ID of the account being edited
// null means the form is adding a new account
let editingAccountId = null;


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

    // ==========================================
    // Save Edits to an Existing Account
    // ==========================================

    if (editingAccountId !== null) {

        // Find the account being edited in the array
        const account = findAccountById(editingAccountId);

        // The account may have been deleted while it was being edited
        if (account === undefined) {
            stopEditing();
            formMessage.textContent = "That account no longer exists.";
            formMessage.style.color = "red";
            return;
        }

        // Update the existing entry instead of creating a duplicate
        account.website = website;
        account.username = username;
        account.password = password;

        // Leave edit mode, clear the form, and refresh the cards
        stopEditing();

        formMessage.textContent = account.website + " account updated successfully!";
        formMessage.style.color = "green";
        return;
    }

    // ==========================================
    // Add a New Account
    // ==========================================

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

// Clear the previous messages when the user types in the form
addPasswordForm.addEventListener("input", function() {
    formMessage.textContent = "";
    vaultMessage.textContent = "";
});


// ==========================================
// Edit and Delete Vault Accounts
// ==========================================

// Get the form title, buttons, and vault message from HTML
const formTitle = document.getElementById("form-title");
const saveButton = document.getElementById("save-btn");
const cancelEditButton = document.getElementById("cancel-edit-btn");
const vaultMessage = document.getElementById("vault-message");

// Returns the account with a matching ID, or undefined if none is found
function findAccountById(id) {

    for (let account of vaultAccounts) {
        if (account.id === id) {
            return account;
        }
    }

    return undefined;
}

// Fills the form with the selected account so it can be edited
function startEditing(id) {

    const account = findAccountById(id);

    // Stop if the account could not be found
    if (account === undefined) {
        return;
    }

    // Remember which account is being edited
    editingAccountId = id;

    // Put the account's current values into the form
    websiteInput.value = account.website;
    usernameInput.value = account.username;
    newPasswordInput.value = account.password;

    // Switch the form into edit mode
    formTitle.textContent = "Edit password: " + account.website;
    saveButton.textContent = "Update Password";
    cancelEditButton.hidden = false;
    formMessage.textContent = "";
    vaultMessage.textContent = "";

    // Redraw the cards so the edited card is highlighted
    displayAccounts();

    // Scroll to the form and put the cursor in the first field
    document.getElementById("add-password").scrollIntoView({ behavior: "smooth" });
    websiteInput.focus({ preventScroll: true });
}

// Switches the form back to adding new accounts
function stopEditing() {

    editingAccountId = null;

    // Clear the form and reset the title and buttons
    addPasswordForm.reset();
    formTitle.textContent = "Add a password";
    saveButton.textContent = "Save Password";
    cancelEditButton.hidden = true;

    // Redraw the cards to remove the edit highlight
    displayAccounts();
}

// Cancel editing without saving any changes
cancelEditButton.addEventListener("click", function() {
    stopEditing();
    formMessage.textContent = "Edit canceled. No changes were saved.";
    formMessage.style.color = "";
});

// Removes only the selected account from the vault
function deleteAccount(id) {

    const account = findAccountById(id);

    // Stop if the account could not be found
    if (account === undefined) {
        return;
    }

    // Ask the user to confirm before deleting
    const confirmed = confirm("Delete the " + account.website + " account (" +
                              account.username + ")? This cannot be undone.");

    if (!confirmed) {
        return;
    }

    // Keep every account EXCEPT the one with this ID
    vaultAccounts = vaultAccounts.filter(function(item) {
        return item.id !== id;
    });

    // If the deleted account was being edited, leave edit mode
    if (editingAccountId === id) {
        stopEditing();
        formMessage.textContent = "";
    }

    // Refresh the cards (the current search is kept)
    displayAccounts();

    // Tell the user which account was deleted
    vaultMessage.textContent = account.website + " account deleted.";
    vaultMessage.style.color = "green";
}

// ==========================================
// Search Vault Accounts
// ==========================================

// Run displayAccounts whenever the user types in Search
searchInput.addEventListener("input", displayAccounts);

// Display the demo accounts when the page loads
displayAccounts();
