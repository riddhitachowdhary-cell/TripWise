
let token = localStorage.getItem("tripwise_token");


let loginBtn = document.getElementById("loginBtn");
let registerBtn = document.getElementById("registerBtn");
let profileBtn = document.getElementById("profileBtn");
let logoutBtn = document.getElementById("logoutBtn");
let welcomeUser = document.getElementById("welcomeUser");

if (token) {

    try {

        let payload = JSON.parse(atob(token.split(".")[1]));

        if (welcomeUser) {
            welcomeUser.innerHTML = "👋 Welcome, " + payload.name;
            welcomeUser.style.display = "inline";
        }

        if (loginBtn) loginBtn.style.display = "none";
        if (registerBtn) registerBtn.style.display = "none";
        if (profileBtn) profileBtn.style.display = "inline-block";
        if (logoutBtn) logoutBtn.style.display = "inline-block";

    }

    catch (err) {

        console.log(err);

    }

}
else {

    if (loginBtn) loginBtn.style.display = "inline-block";
    if (registerBtn) registerBtn.style.display = "inline-block";
    if (profileBtn) profileBtn.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "none";

}

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        localStorage.removeItem("tripwise_token");

        alert("Logged Out Successfully");

        window.location.replace("login.html");

    });

}