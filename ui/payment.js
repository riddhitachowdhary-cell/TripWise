let booking = JSON.parse(localStorage.getItem("bookingData"));

document.getElementById("name").innerHTML = booking.name;

document.getElementById("destination").innerHTML = booking.destination;

document.getElementById("travelDate").innerHTML = booking.travelDate;

document.getElementById("travelers").innerHTML = booking.travelers;

document.getElementById("price").innerHTML = booking.price;
let token = localStorage.getItem("tripwise_token");

document.getElementById("payBtn").addEventListener("click", async function () {

    try {

        let response = await fetch("http://localhost:5000/create-order", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                amount: Number(booking.price)
            })

        });

        let order = await response.json();

        console.log(order);
        var options = {

    key: "rzp_test_TEHK010H0z4aqE",

    amount: order.amount,

    currency: order.currency,

    name: "TripWise",

    description: "Travel Package Booking",

    order_id: order.id,
    handler: async function (response) {

    alert("Payment Successful!");

    let token = localStorage.getItem("tripwise_token");

    try {

        let booking = JSON.parse(localStorage.getItem("bookingData"));

        let res = await fetch("http://localhost:5000/bookpackage", {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                "Authorization": token

            },

            body: JSON.stringify(booking)

        });

        let data = await res.json();

        console.log(data);

        if (data.message === "Package Booked Successfully") {

            window.location.href = "success.html";

        }

    }

    catch (error) {

        console.log(error);

        alert("Booking Failed");

    }

},

    theme: {

        color: "#0d6efd"

    }

};

var rzp = new Razorpay(options);

rzp.open();

    }

    catch (error) {

        console.log(error);

        alert("Unable to create order");

    }

});