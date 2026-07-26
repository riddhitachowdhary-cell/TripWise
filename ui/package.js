const API_URL = "https://tripwise-backend-pcg0.onrender.com";

async function loadPackages() {

    try {

        let response = await fetch(`${API_URL}/packages`);

        let packages = await response.json();

        let container = document.getElementById("packageContainer");

        container.innerHTML = "";

        packages.forEach(function(item){

            container.innerHTML += `

            <div class="col-xl-4 col-lg-4 col-md-6 col-sm-12">

                <div class="card shadow h-100 border-0 rounded-4">

                    <img
                        src="${item.image}"
                        class="card-img-top img-fluid"
                        alt="${item.name}"
                        style="height:220px;object-fit:cover;">

                    <div class="card-body d-flex flex-column">

                        <h4 class="fw-bold mb-2">
                            ${item.name}
                        </h4>

                        <p class="mb-2">
                            📍 <strong>${item.destination}</strong>
                        </p>

                        <p class="mb-2">
                            📅 ${item.days} Days
                        </p>

                        <h4 class="text-primary fw-bold mb-3">
                            ₹${Number(item.price).toLocaleString("en-IN")}
                        </h4>

                        <button
                            class="btn btn-primary mt-auto"
                            onclick="viewDetails('${item._id}')">

                            View Details →

                        </button>

                    </div>

                </div>

            </div>

            `;

        });

    }

    catch(error){

        console.log(error);

        alert("Unable to Load Packages");

    }

}

function viewDetails(id){

    window.location.href = "package-details.html?id=" + id;

}

loadPackages();