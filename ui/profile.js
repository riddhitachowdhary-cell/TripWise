const API_URL = "https://tripwise-backend-pcg0.onrender.com";

let profileToken = localStorage.getItem("tripwise_token");

async function loadProfile() {

    try {

        let response = await fetch(`${API_URL}/profiledashboard`, {

            headers: {

                "Authorization": profileToken

            }

        });

        let data = await response.json();

        if (data.message) {

            alert(data.message);

            return;

        }

        document.getElementById("name").innerHTML = data.name;
        document.getElementById("email").innerHTML = data.email;
        document.getElementById("role").innerHTML = data.role;

        document.getElementById("bookings").innerHTML = data.totalBookings;
        document.getElementById("wishlist").innerHTML = data.totalWishlist;
        document.getElementById("trips").innerHTML = data.totalAITrips;
        document.getElementById("budgets").innerHTML = data.totalAIBudgets;
        document.getElementById("safety").innerHTML = data.totalSafetyReports;

    }

    catch (error) {

        console.log(error);

        alert("Unable to Load Profile");

    }

}

loadProfile();