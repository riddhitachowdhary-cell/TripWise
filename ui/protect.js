let protectToken = localStorage.getItem("tripwise_token");

if (!protectToken) {

    alert("Please Login First");

    window.location.href = "login.html";

}