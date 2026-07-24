document.querySelector("#tripForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    let token = localStorage.getItem("tripwise_token");

    if (!token) {

        alert("Please Login First");

        window.location.href = "login.html";

        return;

    }

    let destination = document.querySelector("#destination").value;
    let budget = document.querySelector("#budget").value;
    let days = document.querySelector("#days").value;
    let travellers = document.querySelector("#travellers").value;

    let interests = [];

    let cards = document.querySelectorAll("#travellerInterests .card");

    cards.forEach(function(card, index){

        let selected = [];

        card.querySelectorAll(".travellerInterest:checked").forEach(function(item){

            selected.push(item.value);

        });

        interests.push({

            traveller: index + 1,

            interests: selected

        });

    });

    document.querySelector("#loader").style.display = "block";

    document.querySelector("#resultCard").style.display = "none";

    try {

        let response = await fetch("http://localhost:5000/ai-trip-planner", {

            method: "POST",

            headers: {

                "Content-Type": "application/json",
                "Authorization": token

            },

            body: JSON.stringify({

                destination,
                budget,
                days,
                travellers,
                interests

            })

        });

        let data = await response.json();

        document.querySelector("#loader").style.display = "none";

        document.querySelector("#resultCard").style.display = "block";

        if (data.message === "AI Trip Generated Successfully") {

            let html = data.itinerary;

            html = html.replace(/^# (.*)$/gm,
                `<h2 class="text-primary mt-4 mb-3">$1</h2>`);

            html = html.replace(/^## (.*)$/gm,
                `<h4 class="text-success mt-3">$1</h4>`);

            html = html.replace(/\*\*(.*?)\*\*/g,
                `<strong>$1</strong>`);

            html = html.replace(/^- (.*)$/gm,
                `<li>$1</li>`);

            html = html.replace(/\n/g, "<br>");

            document.querySelector("#result").innerHTML = `
                <h5 class="text-primary mb-3">
                    📍 ${destination}
                </h5>
                ${html}
            `;

        } else {

            document.querySelector("#result").innerHTML = `
                <div class="alert alert-warning">
                    ${data.message}
                </div>
            `;

        }

    }

    catch (err) {

        console.log(err);

        document.querySelector("#loader").style.display = "none";

        document.querySelector("#resultCard").style.display = "block";

        document.querySelector("#result").innerHTML = `
            <div class="alert alert-danger">
                Unable to generate AI trip. Please try again.
            </div>
        `;

    }

});