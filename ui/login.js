const API_URL = "https://tripwise-backend-pcg0.onrender.com";

let loginForm = document.querySelector("#loginForm");

loginForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    let email = document.querySelector("#email").value;
    let password = document.querySelector("#password").value;

    try {

        let response = await fetch(`${API_URL}/login`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        let data = await response.json();

        alert(data.message);

        if (data.tripwise_token) {

            localStorage.setItem("tripwise_token", data.tripwise_token);

            let payload = JSON.parse(
                atob(data.tripwise_token.split(".")[1])
            );

            if (payload.role === "admin") {

                window.location.href = "admin-dash.html";

            } else {

                window.location.href = "home.html";

            }

        }

    } catch (error) {

        console.log(error);
        alert("Unable to connect to server.");

    }

});