
import { auth, db } from "./firebase.js";

import {
    addDoc,
    collection,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Get the report form
const reportForm = document.getElementById("reportForm");

// Listen for form submission
reportForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const itemType = document.getElementById("itemType").value;
    const itemName = document.getElementById("itemName").value.trim();
    const itemCategory = document.getElementById("itemCategory").value.trim();
    const itemDescription = document.getElementById("itemDescription").value.trim();
    const itemLocation = document.getElementById("itemLocation").value.trim();
    const itemDate = document.getElementById("itemDate").value;

    const message = document.getElementById("reportMessage");

    const user = auth.currentUser;

    if (!user) {
        message.textContent = "Please login first!";
        message.style.color = "red";
        return;
    }

    try {

        await addDoc(collection(db, "reports"), {
            userId: user.uid,
            userName: user.displayName || user.email,
            type: itemType,
            name: itemName,
            category: itemCategory,
            description: itemDescription,
            location: itemLocation,
            date: itemDate,
            createdAt: serverTimestamp()
        });

        message.textContent = "Report submitted successfully!";
        message.style.color = "green";

        reportForm.reset();

    } catch (error) {

        message.textContent = "Error: " + error.message;
        message.style.color = "red";

        console.error(error);
    }
});
