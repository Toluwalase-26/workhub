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

            localStorage.setItem("authenticated", "true");
            window.location.href = "index.html";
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

            localStorage.setItem("authenticated", "true");
            window.location.href = "index.html";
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
    window.location.href = "authlogin.html";
}