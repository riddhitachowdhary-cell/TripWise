let token = localStorage.getItem("tripwise_token");

async function loadWishlist() {

    try {

        let response = await fetch("http://localhost:5000/wishlist", {

            headers: {

                Authorization: token

            }

        });

        let wishlist = await response.json();

        let container = document.getElementById("wishlistContainer");

        container.innerHTML = "";

        if (wishlist.length == 0) {

            container.innerHTML = `

            <div class="col-12">

                <div class="alert alert-info text-center">

                    ❤️ Your Wishlist is Empty

                </div>

            </div>

            `;

            return;

        }

        wishlist.forEach(function(item){

            container.innerHTML += `

            <div class="col-md-4 mb-4">

                <div class="card shadow h-100">

                   <img
                   src="http://localhost:5000/uploads/${item.image}"
                   class="card-img-top"
                   style="height:220px;object-fit:cover;">

                    <div class="card-body">

                        <h4>${item.name}</h4>

                        <p>

                            📍 ${item.destination}

                        </p>

                        <p>

                            💰 ₹${item.price}

                        </p>

                        <p>

                            📅 ${item.days}

                        </p>

                        <button
                        class="btn btn-success w-100 mb-2"
                        onclick="bookPackage('${item.packageId}')">

                        Book Now

                        </button>

                        <button
                        class="btn btn-danger w-100"
                        onclick="removeWishlist('${item._id}')">

                        Remove

                        </button>

                    </div>

                </div>

            </div>

            `;

        });

    }

    catch(error){

        console.log(error);

        alert("Unable to Load Wishlist");

    }

}

async function removeWishlist(id){

    let confirmRemove = confirm("Remove this package from wishlist?");

    if(!confirmRemove){

        return;

    }

    try{

        let response = await fetch("http://localhost:5000/wishlist/"+id,{

            method:"DELETE",

            headers:{

                Authorization:token

            }

        });

        let data = await response.json();

        alert(data.message);

        loadWishlist();

    }

    catch(error){

        console.log(error);

        alert("Unable to Remove");

    }

}

function bookPackage(id){

    window.location.href = "package-details.html?id=" + id;

}

loadWishlist();