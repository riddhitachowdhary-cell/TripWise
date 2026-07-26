let title = document.getElementById("name").value;
let destination = document.getElementById("destination").value;
let price = document.getElementById("price").value;
let days = document.getElementById("days").value;
let image = document.getElementById("image").value;
let description = document.getElementById("description").value;

let response = await fetch("https://tripwise-backend-pcg0.onrender.com/addpackages", {

    method: "POST",

    headers: {
        "Content-Type": "application/json",
        "Authorization": token
    },

    body: JSON.stringify({
        title,
        destination,
        price,
        days,
        image,
        description
    })
});