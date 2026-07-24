let selectedPackage =
JSON.parse(localStorage.getItem("selectedPackage"));
console.log(selectedPackage);

if(selectedPackage){

    document.querySelector("#destination").value =
    selectedPackage.destination;

    document.querySelector("#price").value =
    selectedPackage.price;

}

document.querySelector("#bookingForm").addEventListener("submit", function (e) {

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

    localStorage.setItem(
        "bookingData",
        JSON.stringify(bookingData)
    );

    window.location.href = "payment.html";

});