let token = localStorage.getItem("tripwise_token");

const API_URL = "https://tripwise-backend-pcg0.onrender.com";

let params = new URLSearchParams(window.location.search);

let packageId = params.get("id");

async function loadPackage() {

    try {

        let response = await fetch(`${API_URL}/packages`);

        let packages = await response.json();

        let selectedPackage = packages.find(function (item) {

            return item._id === packageId;

        });

        if (!selectedPackage) {

            alert("Package Not Found");

            window.location.href = "manage-packages.html";

            return;

        }

        document.getElementById("name").value = selectedPackage.name;
        document.getElementById("destination").value = selectedPackage.destination;
        document.getElementById("price").value = selectedPackage.price;
        document.getElementById("days").value = selectedPackage.days;
        document.getElementById("image").value = selectedPackage.image;
        document.getElementById("description").value = selectedPackage.description;

    }

    catch (error) {

        console.log(error);

        alert("Unable to Load Package");

    }

}

loadPackage();

document.getElementById("editPackageForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let destination = document.getElementById("destination").value;
    let price = document.getElementById("price").value;
    let days = document.getElementById("days").value;
    let image = document.getElementById("image").value;
    let description = document.getElementById("description").value;

    try {

        let response = await fetch(`${API_URL}/updatepackage/${packageId}`, {

            method: "PUT",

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

        if (data.message === "Package Updated Successfully") {

            setTimeout(function () {

                window.location.href = "manage-packages.html";

            }, 1000);

        }

    }

    catch (error) {

        console.log(error);

        document.getElementById("message").innerHTML = "Server Error";

    }

});