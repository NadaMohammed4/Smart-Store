function register() {

    let fullname = document.getElementsByName("fullname")[0].value;
    let email = document.getElementsByName("email1")[0].value;
    let password = document.getElementsByName("password1")[0].value;
    let confirm = document.getElementsByName("Confirmpassword1")[0].value;

    if (fullname === "" || email === "" || password === "" || confirm === "") {
        alert("Please fill all fields");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match");
        return;
    }

    let users = localStorage.getItem("users");
    if (users == null) {
        users = [];
    } else {
        users = JSON.parse(users);
    }

    for (let i = 0; i < users.length; i++) {
        if (users[i].email == email) {
            alert("The email already exists");
            return;
        }
    }

    let newUser = {
        username: fullname,
        email: email,
        password: password
    };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered Successfully");
    window.location.href = "login.html";
}
/*============================================================================ */
function login() {

    let email = document.getElementsByName("email2")[0].value;
    let password = document.getElementsByName("password2")[0].value;
    let users = localStorage.getItem("users");
    if (users == null) {
        alert("No users found");
        return;
    }
    users = JSON.parse(users);
    for (let i = 0; i < users.length; i++) {
        if (users[i].email == email && users[i].password == password) {
            alert("Login Successful ");
           localStorage.setItem("currentUser", users[i].username);

            window.location.href = "home.html";
            return;
        }
    }
    alert("Email or Password is wrong ");
}
/*============================================================================ */
function updateStatus() {

    let currentUser = localStorage.getItem("currentUser");

    let loginLink = document.getElementById("loginLink");
    let signupLink = document.getElementById("signupLink");
    let logoutLink = document.getElementById("logoutLink");

    if (currentUser) {

        loginLink.style.display = "none";
        signupLink.style.display = "none";
        logoutLink.style.display = "block";

    } else {

        loginLink.style.display = "block";
        signupLink.style.display = "block";
        logoutLink.style.display = "none";
    }
}
/*============================================================================= */
window.onload = function () {
    updateStatus();
};
/*============================================================================ */

function logout() {

    localStorage.removeItem("currentUser");

    // updateStatus();
    //OR//
    window.location.href = "home.html";
}
/*==============================================================================*/
function resetPassword() {

    let email = document.getElementsByName("email3")[0].value;
    let newPassword = document.getElementsByName("newpassword")[0].value;
    let confirm = document.getElementsByName("confirmpassword2")[0].value;

    if (email === "" || newPassword === "" || confirm === "") {
        alert("Please fill all fields");
        return;
    }

    if (newPassword !== confirm) {
        alert("Passwords do not match");
        return;
    }

    let users = localStorage.getItem("users");

    if (users == null) {
        alert("No users found");
        return;
    }

    users = JSON.parse(users)||[];

    for (let i = 0; i < users.length; i++) {

        if (users[i].email == email) {

            users[i].password = newPassword;

            localStorage.setItem("users", JSON.stringify(users));

            alert("Password reset successfully");

            window.location.href = "login.html";

            return;
        }
    }

    alert("Email not found");
}
/*============================================================================= */
let menuIcon = document.querySelector(".menu-icon");
let navLinks = document.querySelector(".nav-links");

menuIcon.addEventListener("click", function () {

    if (navLinks.style.display === "flex") {
        navLinks.style.display = "none";
    } else {
        navLinks.style.display = "flex";
    }

});