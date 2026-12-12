
const welcome = document.getElementById("welcome");
const userDetails = document.getElementById("userDetails");
const logoutBtn = document.getElementById("logoutBtn");

const loggedInUser = sessionStorage.getItem("loggedInUser");

const storedUser = JSON.parse(localStorage.getItem("user"));


if (!loggedInUser || !storedUser ||
    loggedInUser !== storedUser.username) {

    window.location.replace("login.html");

} else {


    welcome.textContent = "Welcome, " + storedUser.fullName + "!";

    userDetails.innerHTML = `
        <h3>User Information</h3>
        <p><b>Username:</b> ${storedUser.username}</p>
        <p><b>Email:</b> ${storedUser.email}</p>
    `;

   
    welcome.style.color = "green";

}

logoutBtn.addEventListener("click", function() {

    sessionStorage.removeItem("loggedInUser");

    sessionStorage.clear();

    alert("Logged out successfully!");

    window.location.replace("login.html");

});

window.addEventListener("pageshow", function() {

    if (!sessionStorage.getItem("loggedInUser")) {
        window.location.replace("login.html");
    }

});
