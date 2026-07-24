let button = document.querySelector("#generateSafety");

button.addEventListener("click", async function () {

    // Login Check
    let token = localStorage.getItem("tripwise_token");

    if (!token) {

        alert("Please Login First");
        window.location.href = "login.html";
        return;

    }

    // Form Values
    let destination = document.querySelector("#destination").value.trim();
    let travelerType = document.querySelector("#travelerType").value;

    if (destination === "") {

        alert("Please Enter Destination");
        return;

    }

    // HTML Elements
    let loader = document.querySelector("#loader");
    let resultCard = document.querySelector("#resultCard");
    let result = document.querySelector("#result");

    loader.style.display = "block";
    resultCard.style.display = "none";

    // Button Loading
    button.disabled = true;

    button.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2"></span>
        Generating...
    `;

    try {

        let response = await fetch("http://localhost:5000/ai-travel-safety", {

            method: "POST",

            headers: {

                "Content-Type": "application/json",
                "Authorization": token

            },

            body: JSON.stringify({

                destination,
                travelerType

            })

        });

        let data = await response.json();

        loader.style.display = "none";
        resultCard.style.display = "block";

        if (data.message === "Travel Safety Advice Generated Successfully") {

            let html = data.safetyAdvice;

            // Main Heading
            html = html.replace(/^# (.*)$/gm,
                `<h2 class="text-primary mt-4">$1</h2>`);

            // Sub Heading
            html = html.replace(/^## (.*)$/gm,
                `<h4 class="text-success mt-4">$1</h4>`);

            // Bold Text
            html = html.replace(/\*\*(.*?)\*\*/g,
                `<strong>$1</strong>`);

            // Bullet Points
            html = html.replace(/^- (.*)$/gm,
                `<li class="mb-2">$1</li>`);

            // Wrap Bullet Points
            html = html.replace(/(<li.*<\/li>)/gs,
                `<ul class="list-group list-group-flush mb-3">$1</ul>`);

            // Horizontal Rules
            html = html.replace(/^---$/gm, "<hr>");

            // Line Breaks
            html = html.replace(/\n/g, "<br>");

            result.innerHTML = `

<div class="text-center mb-4">

<h2 class="text-primary fw-bold">
🛡 AI Travel Safety Report
</h2>

<p class="text-muted">
Travel Destination
</p>

<h4 class="text-dark">
📍 ${destination}
</h4>

<hr>

</div>

<div class="card border-0 shadow-sm">

<div class="card-body">

${html}

</div>

</div>

`;

        }

        else {

            result.innerHTML = `

<div class="alert alert-warning">

${data.message}

</div>

`;

        }

    }

    catch (error) {

        console.log(error);

        loader.style.display = "none";
        resultCard.style.display = "block";

        result.innerHTML = `

<div class="alert alert-danger">

<h5>⚠ Unable to Generate Report</h5>

Please check:

<ul class="mt-3">

<li>Backend server is running</li>

<li>Internet connection</li>

<li>Gemini API key</li>

<li>JWT Token</li>

</ul>

</div>

`;

    }

    // Enable Button Again

    button.disabled = false;

    button.innerHTML = `
        🛡 Generate Safety Report
    `;

});