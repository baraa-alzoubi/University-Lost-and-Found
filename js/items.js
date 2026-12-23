
import { auth, db } from "./firebase.js";

import {
    collection,
    getDocs,
    query,
    where,
    doc,
    updateDoc,
    deleteDoc
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const itemsContainer = document.getElementById("itemsContainer");

// Check login status
onAuthStateChanged(auth, async function(user) {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    loadItems(user);
});

// Load reports from Firestore
async function loadItems(user) {

    itemsContainer.innerHTML = "<p>Loading items...</p>";

    try {

        const reportsQuery = query(
            collection(db, "reports"),
            where("userId", "==", user.uid)
        );

        const querySnapshot = await getDocs(reportsQuery);

        itemsContainer.innerHTML = "";

        if (querySnapshot.empty) {
            itemsContainer.innerHTML = "<p>No reports found.</p>";
            return;
        }

        querySnapshot.forEach((reportDoc) => {

            const item = reportDoc.data();

            const itemCard = document.createElement("div");
            itemCard.className = "dashboard-card";

            const title = document.createElement("h2");
            title.textContent = item.name;

            itemCard.appendChild(title);

            const details = [
                ["Type", item.type],
                ["Category", item.category],
                ["Description", item.description],
                ["Location", item.location],
                ["Date", item.date],
                ["Reported by", item.userName]
            ];

            details.forEach(([label, value]) => {

                const paragraph = document.createElement("p");
                paragraph.textContent = label + ": " + (value || "");

                itemCard.appendChild(paragraph);

            });

            // EDIT BUTTON
            const editButton = document.createElement("button");

            editButton.textContent = "Edit";
            editButton.className = "auth-button";

            editButton.addEventListener("click", async function() {

                const newName = prompt(
                    "Enter the new item name:",
                    item.name
                );

                if (newName === null) return;

                if (newName.trim() === "") {
                    alert("Item name cannot be empty!");
                    return;
                }

                try {

                    await updateDoc(
                        doc(db, "reports", reportDoc.id),
                        { name: newName.trim() }
                    );

                    alert("Report updated successfully!");

                    loadItems(user);

                } catch (error) {

                    alert("Update failed: " + error.message);

                }

            });

            itemCard.appendChild(editButton);

            // DELETE BUTTON
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "auth-button";
            deleteButton.style.backgroundColor = "red";
            deleteButton.style.marginTop = "10px";

            deleteButton.addEventListener("click", async function() {

                const confirmDelete = confirm(
                    "Are you sure you want to delete this report?"
                );

                if (!confirmDelete) return;

                try {

                    await deleteDoc(
                        doc(db, "reports", reportDoc.id)
                    );

                    alert("Report deleted successfully!");

                    itemCard.remove();

                } catch (error) {

                    alert("Delete failed: " + error.message);

                }

            });

            itemCard.appendChild(deleteButton);

            itemsContainer.appendChild(itemCard);

        });

    } catch (error) {

        itemsContainer.innerHTML =
            "<p>Unable to load reports.</p>";

        console.error("Error loading reports:", error);

    }
}

