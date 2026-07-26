const API_URL = "https://tripwise-backend-pcg0.onrender.com";

document.querySelector("#registerForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    let name = document.querySelector("#name").value;
    let email = document.querySelector("#email").value;
    let phone = document.querySelector("#phone").value;
    let password = document.querySelector("#password").value;
    let confirmPassword = document.querySelector("#confirmPassword").value;

    if (password !== confirmPassword) {

        document.querySelector("#message").innerHTML =
            "<span class='text-danger'>Passwords do not match.</span>";

        return;
    }

    try {

        let response = await fetch(`${API_URL}/register`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name,
                email,
                phone,
                password,
                role: "user"

            })

        });

        let data = await response.json();

        document.querySelector("#message").innerHTML =
            "<span class='text-success'>" + data.message + "</span>";

        setTimeout(function () {

            window.location.href = "index.html";

        }, 1000);

    }

    catch (error) {

        document.querySelector("#message").innerHTML =
            "<span class='text-danger'>Server Error</span>";

        console.log(error);

    }

});