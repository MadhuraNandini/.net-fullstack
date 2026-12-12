
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.onchange = function() {
    console.log("Login form value changed");
};


loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (!username || !password) {
        message.textContent = "Please enter username and password!";
        message.style.color = "red";
        return;
    }

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
        storedUser &&
        storedUser.username === username &&
        storedUser.password === password
    ) {

        sessionStorage.setItem("loggedInUser", username);

        message.textContent = "Login Successful!";
        message.style.color = "green";

        window.location.href = "home.html";

    } else {

        message.textContent = "Invalid Username or Password!";
        message.style.color = "red";

    }

});

function showLoginInfo() {
    console.log("Login button clicked");
}
