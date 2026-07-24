let token = localStorage.getItem("tripwise_token");

let params = new URLSearchParams(window.location.search);

let id = params.get("id");

let selectedPackage = null;

// Load Package Details

async function loadPackage() {

    try {

        let response = await fetch("http://localhost:5000/packages");

        let packages = await response.json();

        selectedPackage = packages.find(function (item) {

            return item._id === id;

        });

        console.log("Package ID :", id);
        console.log("Selected Package :", selectedPackage);

        if (!selectedPackage) {

            alert("Package Not Found");
            return;

        }

        // Image

        document.getElementById("packageImage").src =
            selectedPackage.image ||
            selectedPackage.images ||
            "default.jpg";

        // Details

        document.getElementById("packageName").innerHTML =
            selectedPackage.name;

        document.getElementById("destination").innerHTML =
            selectedPackage.destination;

        document.getElementById("price").innerHTML =
            selectedPackage.price;

        document.getElementById("days").innerHTML =
            selectedPackage.days;

        document.getElementById("description").innerHTML =
            selectedPackage.description;

    }

    catch (error) {

        console.log(error);

        alert("Unable to Load Package");

    }

}

// Book Now

document.getElementById("bookNow").addEventListener("click", function () {

    if (!selectedPackage) {

        alert("Package not loaded");
        return;

    }

    localStorage.setItem(

        "selectedPackage",

        JSON.stringify(selectedPackage)

    );

    window.location.href = "booking.html";

});

// Wishlist

document.getElementById("wishlistBtn").addEventListener("click", addToWishlist);

async function addToWishlist() {

    if (!token) {

        alert("Please Login First");

        window.location.href = "login.html";

        return;

    }

    if (!selectedPackage) {

        alert("Package Not Loaded");

        return;

    }

    try {

        let response = await fetch("http://localhost:5000/wishlist", {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                "Authorization": token

            },

            body: JSON.stringify({

                packageId: selectedPackage._id,

                name: selectedPackage.name,

                destination: selectedPackage.destination,

                price: selectedPackage.price,

                days: selectedPackage.days,

                image:
                    selectedPackage.image ||
                    selectedPackage.images

            })

        });

        let data = await response.json();

        alert(data.message);

    }

    catch (error) {

        console.log(error);

        alert("Unable to Add Wishlist");

    }

}

// Load Package

loadPackage();