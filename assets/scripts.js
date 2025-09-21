// ------------------- Global Utility -------------------
document.addEventListener("DOMContentLoaded", () => {
    console.log("Cyberverse loaded 🚀");
});

// ------------------- Login Form -------------------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (email === "" || password === "") {
            alert("⚠️ Please fill in all fields.");
            return;
        }

        // Dummy check - backend se link hone ke baad yahan API call hogi
        if (localStorage.getItem("userEmail") === email &&
            localStorage.getItem("userPassword") === password) {
            alert("✅ Login successful!");
            window.location.href = "labs.html"; // Login ke baad labs page pe redirect
        } else {
            alert("❌ Invalid credentials. Try again or Register.");
        }
    });
}

// ------------------- Register Form -------------------
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const password = document.getElementById("regPassword").value.trim();

        if (username === "" || email === "" || password === "") {
            alert("⚠️ Please fill in all fields.");
            return;
        }

        // Save in LocalStorage (Dummy simulation of DB)
        localStorage.setItem("username", username);
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);

        alert("✅ Registration successful! You can now login.");
        window.location.href = "login.html";
    });
}

// ------------------- Labs Page -------------------
const labItems = document.querySelectorAll(".lab-item");
if (labItems) {
    labItems.forEach((lab) => {
        lab.addEventListener("click", () => {
            alert(`🚀 You opened ${lab.textContent.trim()}`);
        });
    });
}
