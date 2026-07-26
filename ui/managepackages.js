const API_URL = "https://tripwise-backend-pcg0.onrender.com";

let token = localStorage.getItem("tripwise_token");

async function loadPackages() {

    try {

        let response = await fetch(`${API_URL}/packages`);

        let packages = await response.json();

        let table = document.getElementById("packageTable");

        table.innerHTML = "";

        packages.forEach(function (item) {

            table.innerHTML += `

            <tr>

                <td>${item.destination}</td>

                <td>₹${item.price}</td>

                <td>${item.days}</td>

                <td>

                    <img src="${item.image}" width="100" height="70" style="object-fit:cover; border-radius:8px;">

                </td>

                <td>

                    <button
                        class="btn btn-warning btn-sm me-2"
                        onclick="editPackage('${item._id}')">

                        Edit

                    </button>

                    <button
                        class="btn btn-danger btn-sm"
                        onclick="deletePackage('${item._id}')">

                        Delete

                    </button>

                </td>

            </tr>

            `;

        });

        if (packages.length === 0) {

            table.innerHTML = `

            <tr>

                <td colspan="5" class="text-center">

                    No Packages Available

                </td>

            </tr>

            `;

        }

    }

    catch (error) {

        console.log(error);

        alert("Unable to Load Packages");

    }

}

async function deletePackage(id) {

    let confirmDelete = confirm("Are you sure you want to delete this package?");

    if (!confirmDelete) {

        return;

    }

    try {

        let response = await fetch(`${API_URL}/deletepackage/${id}`, {

            method: "DELETE",

            headers: {
                "Authorization": token
            }

        });

        let data = await response.json();

        alert(data.message);

        loadPackages();

    }

    catch (error) {

        console.log(error);

        alert("Unable to Delete Package");

    }

}

function editPackage(id) {

    window.location.href = "editpackage.html?id=" + id;

}

loadPackages();