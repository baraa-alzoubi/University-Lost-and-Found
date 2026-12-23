
import { auth } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// SIGN UP
const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("signupMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match!";
            message.style.color = "red";
            return;
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(userCredential.user, {
                displayName: name
            });

            message.textContent = "Login successful!";
message.style.color = "green";



            signupForm.reset();

        } catch (error) {
            message.textContent = error.message;
            message.style.color = "red";
        }
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        try {
            await signInWithEmailAndPassword(auth, email, password);

            message.textContent = "Login successful!";
            message.style.color = "green";
window.location.href = "dashboard.html";
        } catch (error) {
            message.textContent = error.message;
            message.style.color = "red";
        }
    });
}
