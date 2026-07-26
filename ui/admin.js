const API = "https://tripwise-backend-pcg0.onrender.com";

let token = localStorage.getItem("tripwise_token");

if (!token) {
    window.location.href = "login.html";
}

let payload = JSON.parse(atob(token.split(".")[1]));

let welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser) {
    welcomeUser.innerHTML = "👋 Welcome, " + payload.name;
}

let logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("tripwise_token");
        window.location.href = "login.html";
    });
}

async function loadDashboard() {

    try {

        let response = await fetch(`${API}/dashboard`, {
            method: "GET",
            headers: {
                "Authorization": token
            }
        });

        let data = await response.json();

        if (data.message) {
            alert(data.message);
            return;
        }

        document.getElementById("totalUsers").innerHTML = data.totalUsers;
        document.getElementById("totalPackages").innerHTML = data.totalPackages;
        document.getElementById("totalBookings").innerHTML = data.totalBookings;

    } catch (error) {
        console.log(error);
        alert("Unable to load dashboard");
    }

}

async function loadBookings() {

    try {

        let response = await fetch(`${API}/allbookings`, {
            method: "GET",
            headers: {
                "Authorization": token
            }
        });

        let bookings = await response.json();

        let table = document.getElementById("bookingTable");

        table.innerHTML = "";

        bookings.forEach(function (booking) {

            table.innerHTML += `
                <tr>
                    <td>${booking.name}</td>
                    <td>${booking.destination}</td>
                    <td>${booking.travelDate}</td>
                    <td>${booking.travelers}</td>
                </tr>
            `;

        });

    } catch (error) {
        console.log(error);
        alert("Unable to load bookings");
    }

}

loadDashboard();
loadBookings();