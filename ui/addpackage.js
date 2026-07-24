let token = localStorage.getItem("tripwise_token");

document.getElementById("packageForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let destination = document.getElementById("destination").value;
    let price = document.getElementById("price").value;
    let days = document.getElementById("days").value;
    let image = document.getElementById("image").value;
    let description = document.getElementById("description").value;

    try {

        let response = await fetch("http://localhost:5000/addpackages", {

            method: "POST",

            headers: {

                "Content-Type": "application/json",
                "Authorization": token

            },

            body: JSON.stringify({

                name,
                destination,
                price,
                days,
                image,
                description

            })

        });

        let data = await response.json();

        document.getElementById("message").innerHTML = data.message;

        if (data.message === "Package added successfully") {

            setTimeout(function () {

                window.location.href = "managepackages.html";

            }, 1000);

        }

    }

    catch (error) {

        console.log(error);

        document.getElementById("message").innerHTML = "Server Error";

    }

});