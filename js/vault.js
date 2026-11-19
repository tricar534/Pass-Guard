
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
