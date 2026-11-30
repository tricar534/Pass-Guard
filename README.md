# PassGuard

PassGuard is a front-end web application for checking password strength, generating passwords, and managing demo password accounts. This project was developed for CPSC 349 using HTML, CSS, and JavaScript.

## Features

### Password Checker
- Real-time password strength checking (Weak, Medium, Strong)
- Dynamic password strength meter
- Password requirement validation
- Personalized password recommendations
- Show/Hide Password functionality
- Copy Password button

### Password Generator
- Choose a password length from 8 to 64 characters
- Include uppercase letters, lowercase letters, numbers, and/or symbols
- Every selected character type is guaranteed to appear in the password
- Uses the browser's secure random generator (`crypto.getRandomValues`)
- Validation messages for an invalid length or no character types selected
- Copy button with copied/error feedback

### Password Vault
- Display saved demo accounts dynamically
- Add new password accounts
- Form validation and success/error messages
- Search accounts by website or username
- Edit an account: the form fills with its details and saving updates the same entry (with Cancel)
- Delete an account after a confirmation prompt
- Edit and Delete also work on filtered search results

**Note:** The Password Vault currently stores demo accounts in a JavaScript array. Added accounts reset when the page is refreshed. PassGuard is a class project and should not be used to store real passwords.

## Pages

1. **Password Checker** (`index.html`)
2. **Password Generator** (`generator.html`)
3. **Password Vault** (`vault.html`)

## Technologies

- HTML
- CSS
- JavaScript
- DOM Programming

## How to Run

1. Clone or download the GitHub repository.
2. Open the PassGuard project folder in VS Code.
3. Open `index.html` in your web browser.
4. Use the navigation bar to switch between the Password Checker, Password Generator, and Password Vault.

No additional installation or server setup is required. PassGuard runs using HTML, CSS, and JavaScript directly in the browser.

## Screenshots

### Password Checker

**Strong Password**
![Strong Password](images/checkerStrong.png)

**Weak Password**  
![Weak Password](images/checkerWeak.png)

### Password Vault

**Vault Page**  
![Vault Page](images/passwordVault.png)

**Add Account**
![Add Account](images/vaultAdd.png)

**Search Accounts**
![Search Accounts](images/vaultSearch.png)

**Edit Account**
![Edit Account](images/vaultEdit.png)

**Delete Account**
![Delete Account](images/vaultDelete.png)

### Password Generator

**Generated Password**
![Password Generator](images/generatorWorking.png)

## Project Status

### Milestone #1 – HTML and CSS (Completed)

- Completed the layout for all three pages
- Added shared navigation and styling
- Added responsive design for smaller screens

### Milestone #2 – JavaScript and DOM Programming (Completed)

- Implemented interactive Password Checker functionality
- Added live password validation and strength calculations
- Added dynamic strength meter and recommendations
- Implemented Show/Hide and Copy Password
- Implemented dynamic Password Vault account display
- Added functionality to create new demo accounts
- Added form validation and feedback messages
- Implemented live Vault search functionality
- Implemented the Password Generator (length, character types, validation, secure random, Copy)
- Implemented Vault Edit and Delete, including on filtered search results

## Course

CPSC 349 – Web Front-End Application Development