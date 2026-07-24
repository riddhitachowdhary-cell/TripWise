let btn = document.querySelector("#generateBudget");

btn.addEventListener("click", async function () {

    let token = localStorage.getItem("tripwise_token");

    if (!token) {

        alert("Please Login First");
        window.location.href = "login.html";
        return;

    }

    let destination = document.querySelector("#destination").value;
    let budget = document.querySelector("#budget").value;
    let days = document.querySelector("#days").value;
    let people = document.querySelector("#people").value;
    let travelStyle = document.querySelector("#travelStyle").value;

    // Show Loader
    document.querySelector("#loader").style.display = "block";

    // Hide previous result
    document.querySelector("#resultCard").style.display = "none";

    btn.disabled = true;
    btn.innerHTML = "Generating...";

    try {

        let response = await fetch("http://localhost:5000/ai-budget-planner", {

            method: "POST",

            headers: {

                "Content-Type": "application/json",
                "Authorization": token

            },

            body: JSON.stringify({

                destination,
                budget,
                days,
                people,
                travelStyle

            })

        });

        let data = await response.json();

        // Hide Loader
        document.querySelector("#loader").style.display = "none";

        btn.disabled = false;
        btn.innerHTML = "Generate AI Budget";

        document.querySelector("#resultCard").style.display = "block";

        if (data.message === "AI Budget Generated Successfully") {

            let html = data.budgetPlan;

            // Main Heading
            html = html.replace(/^# (.*)$/gm,
                `<h2 class="text-success mt-4">$1</h2>`);

            // Sub Heading
            html = html.replace(/^## (.*)$/gm,
                `<h4 class="text-primary mt-3">$1</h4>`);

            // Bold
            html = html.replace(/\*\*(.*?)\*\*/g,
                `<strong>$1</strong>`);

            // Bullet Points
            html = html.replace(/^- (.*)$/gm,
                `<li>$1</li>`);

            // Wrap list items inside <ul>
            html = html.replace(/(<li>.*<\/li>)/gs,
                `<ul>$1</ul>`);

            // Line Breaks
            html = html.replace(/\n/g, "<br>");

            document.querySelector("#result").innerHTML = `

                <h4 class="text-success mb-3">
                    📍 ${destination}
                </h4>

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

    catch (error) {

        console.log(error);

        document.querySelector("#loader").style.display = "none";

        btn.disabled = false;
        btn.innerHTML = "Generate AI Budget";

        document.querySelector("#resultCard").style.display = "block";

        document.querySelector("#result").innerHTML = `

            <div class="alert alert-danger">

                Unable to generate budget. Please try again.

            </div>

        `;

    }

});