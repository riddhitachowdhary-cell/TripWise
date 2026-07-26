let token = localStorage.getItem("tripwise_token");

async function loadBookings() {

    try {

        let response = await fetch("https://tripwise-backend-pcg0.onrender.com/allbookings", {

            headers: {

                Authorization: token

            }

        });

        let bookings = await response.json();

        let table = document.getElementById("bookingTable");

        table.innerHTML = "";

        bookings.forEach(function(item){

            table.innerHTML += `

            <tr>

                <td>${item.name}</td>

                <td>${item.destination}</td>

                <td>${item.travelDate}</td>

                <td>${item.travelers}</td>

                <td>₹${item.price}</td>

                <td>${item.status}</td>

                <td>

                    <button
                    class="btn btn-success btn-sm"
                    onclick="confirmBooking('${item._id}')">

                    Confirm

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch(error){

        console.log(error);

        alert("Unable to Load Bookings");

    }

}

loadBookings();

async function confirmBooking(id){

    try{

        let response = await fetch(
            "https://tripwise-backend-pcg0.onrender.com/bookingstatus/" + id,
            {

                method: "PUT",

                headers:{

                    "Content-Type":"application/json",

                    Authorization: token

                },

                body: JSON.stringify({

                    status: "Confirmed"

                })

            }
        );

        let data = await response.json();

        alert(data.message);

        loadBookings();

    }

    catch(error){

        console.log(error);

        alert("Unable to Update Booking");

    }

}