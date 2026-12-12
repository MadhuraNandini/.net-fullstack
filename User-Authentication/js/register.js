
const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();
    const fullName = document.getElementById("fullName").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Form validation
    if (!fullName || !username || !email || !password || !confirmPassword) {
        message.textContent = "Please fill all fields!";
        message.style.color = "red";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "Please enter a valid email!";
        message.style.color = "red";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password must contain at least 6 characters!";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match!";
        message.style.color = "red";
        return;
    }
    const existingUser = JSON.parse(localStorage.getItem("user"));

    if (existingUser && existingUser.username === username) {
        message.textContent = "Username already exists!";
        message.style.color = "red";
        return;
    }

    const user = {
        fullName: fullName,
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    message.innerHTML = "<b>Registration Successful!</b>";
    message.style.color = "green";
    setTimeout(function() {
        window.location.href = "login.html";
    }, 1000);

});
document.getElementById("username").addEventListener("keyup", function() {
    console.log("Username entered:", this.value);
});

document.getElementById("registerForm").addEventListener("mouseover", function() {
    console.log("Mouse entered registration form");
});
