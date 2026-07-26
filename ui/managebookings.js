let token = localStorage.getItem("tripwise_token");

async function loadBookings() {

    try {

        let response = await fetch("http://localhost:5000/allbookings", {

            headers: {

                Authorization: token

            }

        });

        let bookings = await response.json();

        let table = document.getElementById("bookingTable");

        table.innerHTML = "";

        if (bookings.message) {

            alert(bookings.message);

            return;

        }

        if (bookings.length == 0) {

            table.innerHTML = `

            <tr>

                <td colspan="7" class="text-center">

                    No Bookings Found

                </td>

            </tr>

            `;

            return;

        }

        bookings.forEach(function(item) {

            let badge = "";

            if(item.status=="Pending"){

                badge="warning";

            }

            else if(item.status=="Confirmed"){

                badge="success";

            }

            else if(item.status=="Completed"){

                badge="primary";

            }

            else{

                badge="danger";

            }

            table.innerHTML += `

            <tr>

                <td>${item.name}</td>

                <td>${item.email}</td>

                <td>${item.destination}</td>

                <td>${item.date}</td>

                <td>${item.people}</td>

                <td>

                    <span class="badge bg-${badge}">

                        ${item.status}

                    </span>

                </td>

                <td>

                    <select

                    class="form-select"

                    onchange="updateStatus('${item._id}',this.value)">

                        <option value="Pending"

                        ${item.status=="Pending"?"selected":""}>

                        Pending

                        </option>

                        <option value="Confirmed"

                        ${item.status=="Confirmed"?"selected":""}>

                        Confirmed

                        </option>

                        <option value="Completed"

                        ${item.status=="Completed"?"selected":""}>

                        Completed

                        </option>

                        <option value="Cancelled"

                        ${item.status=="Cancelled"?"selected":""}>

                        Cancelled

                        </option>

                    </select>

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

async function updateStatus(id,status){

    try{

        let response = await fetch("http://localhost:5000/bookingstatus/"+id,{

            method:"PUT",

            headers:{

                "Content-Type":"application/json",

                Authorization:token

            },

            body:JSON.stringify({

                status:status

            })

        });

        let data = await response.json();

        alert(data.message);

        loadBookings();

    }

    catch(error){

        console.log(error);

        alert("Unable to Update Booking");

    }

}

loadBookings();