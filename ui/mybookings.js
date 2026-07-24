let token = localStorage.getItem("tripwise_token");

if (!token) {

    alert("Please Login First");

    window.location.href = "login.html";

}

async function loadBookings() {

    let response = await fetch("http://localhost:5000/mybookings", {

        headers: {

            "Authorization": token

        }

    });

    let bookings = await response.json();

    let table = document.querySelector("#bookingTable");

    table.innerHTML = "";

    bookings.forEach(function (booking) {

        table.innerHTML += `

        <tr>

            <td>${booking.name}</td>

            <td>${booking.email}</td>

            <td>${booking.phone}</td>

            <td>${booking.destination}</td>

            <td>${booking.travelDate}</td>

            <td>${booking.travelers}</td>

            <td>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="cancelBooking('${booking._id}')">

                    Cancel

                </button>

            </td>

        </tr>

        `;

    });

}

loadBookings();

async function cancelBooking(id) {

    let response = await fetch("http://localhost:5000/cancelbooking/" + id, {

        method: "DELETE",

        headers: {

            "Authorization": token

        }

    });

    let data = await response.json();

    alert(data.message);

    loadBookings();

}