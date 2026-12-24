
import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// Check if user is logged in
onAuthStateChanged(auth, function(user) {

    if (user) {

        // Display user's name
        const userName = document.getElementById("userName");

        userName.textContent = "Welcome, " +
            (user.displayName || user.email) + "!";

    } else {

        // If no user is logged in, go to Login
        window.location.href = "login.html";

    }

});

// Logout
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async function(event) {

    event.preventDefault();

    try {

        await signOut(auth);

        window.location.href = "login.html";

    } catch (error) {

        alert("Logout failed: " + error.message);

    }

});
// Dashboard Navigation

document.getElementById("lostItemsBtn").addEventListener("click", function() {
    window.location.href = "items.html";
});

document.getElementById("foundItemsBtn").addEventListener("click", function() {
    window.location.href = "items.html";
});

document.getElementById("reportItemBtn").addEventListener("click", function() {
    window.location.href = "report.html";
});