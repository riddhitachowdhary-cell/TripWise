let token = localStorage.getItem("tripwise_token");

async function loadUsers() {

    try {

        let response = await fetch("https://tripwise-backend-pcg0.onrender.com/allusers", {

            headers: {

                Authorization: token

            }

        });

        let users = await response.json();

        let table = document.getElementById("userTable");

        table.innerHTML = "";

        users.forEach(function(user) {

            table.innerHTML += `

                <tr>

                    <td>${user.name}</td>

                    <td>${user.email}</td>

                    <td>${user.role}</td>

                </tr>

            `;

        });

    }

    catch(error){

        console.log(error);

        alert("Unable to load users");

    }

}

loadUsers();