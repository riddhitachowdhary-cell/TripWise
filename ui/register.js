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

        let response = await fetch("http://localhost:5000/register", {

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

            window.location.href = "login.html";

        }, 1000);

    }

    catch (error) {

        document.querySelector("#message").innerHTML =
            "<span class='text-danger'>Server Error</span>";

        console.log(error);

    }

});