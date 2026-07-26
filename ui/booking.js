let selectedPackage =
JSON.parse(localStorage.getItem("selectedPackage"));

console.log(selectedPackage);

if (selectedPackage) {

    document.querySelector("#destination").value =
    selectedPackage.destination;

    document.querySelector("#price").value =
    selectedPackage.price;

}

document.querySelector("#bookingForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    let token = localStorage.getItem("tripwise_token");

    if (!token) {

        alert("Please Login First");
        window.location.href = "login.html";
        return;

    }

    let bookingData = {

        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        phone: document.querySelector("#phone").value,
        destination: document.querySelector("#destination").value,
        price: document.querySelector("#price").value,
        travelDate: document.querySelector("#travelDate").value,
        travelers: document.querySelector("#travelers").value

    };

    try {

        let response = await fetch("https://tripwise-backend-pcg0.onrender.com/bookpackage", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "Authorization": token
            },

            body: JSON.stringify(bookingData)

        });

        let data = await response.json();

        if (data.message === "Package Booked Successfully") {

            alert("Booking Successful!");

            localStorage.removeItem("selectedPackage");

            window.location.href = "mybookings.html";

        } else {

            alert(data.message);

        }

    }

    catch (error) {

        console.log(error);
        alert("Server Error");

    }

});