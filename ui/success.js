// Get Booking Details

let booking = JSON.parse(localStorage.getItem("bookingData"));

if (!booking) {

    alert("No Booking Found!");

    window.location.href = "home.html";

}

// Generate Booking ID only once

let bookingId = localStorage.getItem("bookingId");

if (!bookingId) {

    bookingId = "TW-" + new Date().getFullYear() + "-" + Math.floor(100000 + Math.random() * 900000);

    localStorage.setItem("bookingId", bookingId);

}

// Current Booking Date

let today = new Date();

let bookingDate = today.toLocaleDateString("en-IN", {

    day: "2-digit",

    month: "long",

    year: "numeric"

});

// Show Data

document.getElementById("bookingId").innerHTML = bookingId;

document.getElementById("bookingDate").innerHTML = bookingDate;

document.getElementById("name").innerHTML = booking.name;

document.getElementById("destination").innerHTML = booking.destination;

document.getElementById("travelDate").innerHTML = booking.travelDate;

document.getElementById("travelers").innerHTML = booking.travelers;

document.getElementById("price").innerHTML = booking.price;

// Download Invoice

document.getElementById("invoiceBtn").addEventListener("click", function () {

    window.print();

});