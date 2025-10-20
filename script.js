console.log(" script.js loaded");

document.addEventListener("DOMContentLoaded", function() {
    const loginTab = document.getElementById("loginTab");
    const registerTab = document.getElementById("registerTab");
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (loginTab && registerTab && loginForm && signupForm) {
        loginTab.addEventListener("click", function() {
            loginTab.classList.add("active");
            registerTab.classList.remove("active");
            loginForm.classList.add("active");
            signupForm.classList.remove("active");
        });

        registerTab.addEventListener("click", function() {
            registerTab.classList.add("active");
            loginTab.classList.remove("active");
            signupForm.classList.add("active");
            loginForm.classList.remove("active");
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();

            const email = loginForm.querySelector('input[name="email"]').value;
            const password = loginForm.querySelector('input[name="password"]').value;

            if (!email || !password) {
                alert("Please fill in all login fields!");
                return;
            }

            localStorage.setItem("authenticated", "true");
            localStorage.setItem("userEmail", email);

            setTimeout(() => {
                window.location.href = "index.html";
            }, 200);
        });
    }
    if (signupForm) {
        signupForm.addEventListener("submit", function(e) {
            e.preventDefault();

            const password = signupForm.querySelector('input[name="password"]').value;
            const confirmPassword = signupForm.querySelector('input[name="confirm_password"]').value;

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            const email = signupForm.querySelector('input[name="email"]').value;

            localStorage.setItem("userEmail", email);
            localStorage.setItem("authenticated", "true");

            setTimeout(() => {
                window.location.href = "index.html";
            }, 200);
        });
    }

    if (window.location.pathname.includes("index.html")) {
        if (!localStorage.getItem("authenticated")) {
            window.location.href = "authlogin.html";
        }
    }
});

function logout() {
    localStorage.removeItem("authenticated");
    localStorage.removeItem("userEmail");
    window.location.href = "authlogin.html";
}
window.logout = logout;
