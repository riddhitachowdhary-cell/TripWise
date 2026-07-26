const API_URL = "https://tripwise-backend-pcg0.onrender.com";

document.getElementById("searchBtn").addEventListener("click", searchPackage);

async function searchPackage() {

    let destination = document.getElementById("destination").value.trim();

    if (destination == "") {

        alert("Please enter a destination");

        return;

    }

    try {

        let response = await fetch(
            `${API_URL}/search?destination=` + encodeURIComponent(destination)
        );

        let packages = await response.json();

        let result = document.getElementById("searchResult");

        result.innerHTML = "";

        if (packages.length == 0) {

            result.innerHTML = `

            <div class="col-12">

                <div class="alert alert-danger">

                    No Packages Found

                </div>

            </div>

            `;

            return;

        }

        packages.forEach(function(item){

            result.innerHTML += `

            <div class="col-md-4 mb-4">

                <div class="card shadow h-100">

                    <img
                    src="${item.image}"
                    class="card-img-top"
                    style="height:220px;object-fit:cover;">

                    <div class="card-body">

                        <h4>${item.name}</h4>

                        <p>📍 ${item.destination}</p>

                        <p>💰 ₹${item.price}</p>

                        <p>📅 ${item.days}</p>

                        <p>${item.description}</p>

                        <a
                        href="package-details.html?id=${item._id}"
                        class="btn btn-primary w-100">

                        View Details

                        </a>

                    </div>

                </div>

            </div>

            `;

        });

    }

    catch(err){

        console.log(err);

        alert("Unable to Search");

    }

}