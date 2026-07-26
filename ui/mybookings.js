const API_URL = "https://tripwise-backend-pcg0.onrender.com";

let token = localStorage.getItem("tripwise_token");

if (!token) {

    alert("Please Login First");

    window.location.href = "index.html";

}

async function loadBookings() {

    try {

        let response = await fetch(`${API_URL}/mybookings`, {

            headers: {

                "Authorization": token

            }

        });

        let bookings = await response.json();

        let table = document.querySelector("#bookingTable");

        table.innerHTML = "";

        if (bookings.message) {

            alert(bookings.message);
            return;

        }

        if (bookings.length === 0) {

            table.innerHTML = `

            <tr>

                <td colspan="7" class="text-center">

                    No Bookings Found

                </td>

            </tr>

            `;

            return;

        }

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

    catch (error) {

        console.log(error);

        alert("Unable to Load Bookings");

    }

}

loadBookings();

async function cancelBooking(id) {

    try {

        let response = await fetch(`${API_URL}/cancelbooking/${id}`, {

            method: "DELETE",

            headers: {

                "Authorization": token

            }

        });

        let data = await response.json();

        alert(data.message);

        loadBookings();

    }

    catch (error) {

        console.log(error);

        alert("Unable to Cancel Booking");

    }

}