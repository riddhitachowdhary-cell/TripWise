let token = localStorage.getItem("tripwise_token");

async function loadUsers() {

    try {

        let response = await fetch("http://localhost:5000/allusers", {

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