// ================= REGISTER =================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const college = document.getElementById("college").value.trim();
        const branch = document.getElementById("branch").value.trim();
        const skills = document.getElementById("skills").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        const student = {
            name: name,
            email: email,
            college: college,
            branch: branch,
            skills: skills,
            password: password
        };

        localStorage.setItem("student", JSON.stringify(student));

        alert("Registration Successful!");

        window.location.href = "login.html";

    });

}


// ================= LOGIN =================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const student = JSON.parse(localStorage.getItem("student"));

        if (student == null) {

            alert("Please Register First!");

            window.location.href = "register.html";

            return;
        }

        if (email === student.email && password === student.password) {

            alert("Login Successful!");

            localStorage.setItem("loggedIn", "true");

            window.location.href = "dashboard.html";

        }

        else {

            alert("Invalid Email or Password!");

        }

    });

}