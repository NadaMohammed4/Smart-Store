let container = document.querySelector('.details-container');

let params = new URLSearchParams(window.location.search);

let id = params.get("id");

let xhr = new XMLHttpRequest();

xhr.open("GET", "products-details.json");

xhr.send();

xhr.addEventListener("readystatechange", function () {

    if (xhr.readyState == 4 && xhr.status == 200) {

        let data = JSON.parse(xhr.response);

        let product = data.find(function (p) {
            return p.id == id;
        });

        if (product) {

            container.innerHTML = `

            <div class="details-card">

                <div class="image-box">
                    <img src="${product.image}" alt="">
                </div>

                <div class="info-box">

                    <h2>${product.name}</h2>

                    <p>${product.description}</p>

                    <h4>Color: ${product.color}</h4>

                    <h3>$${product.price}</h3>

                    <h4>Features:</h4>

                    <ul>
                        ${product.features.map(function (item) {
                            return `<li>${item}</li>`;
                        }).join("")}
                    </ul>

                    <button id="addBtn">Add to Cart</button>

                </div>

            </div>
            `;

            /*================ ADD TO CART ================*/

            let btn = document.getElementById("addBtn");

            btn.addEventListener("click", function () {

                let currentUser = localStorage.getItem("currentUser");

                if (!currentUser) {

                    alert("Login First");

                    window.location.href = "login.html";

                    return;
                }

                let allCarts = JSON.parse(localStorage.getItem("cart")) || {};

                if (!allCarts[currentUser]) {
                    allCarts[currentUser] = [];
                }

                let userCart = allCarts[currentUser];

                let existingProduct = userCart.find(function (item) {
                    return item.id == product.id;
                });

                if (existingProduct) {

                    existingProduct.quantity++;

                } else {

                    let cartProduct = {
                        ...product,
                        quantity: 1
                    };

                    userCart.push(cartProduct);
                }

                localStorage.setItem("cart", JSON.stringify(allCarts));

                alert("Added To Cart ");
            });

        } else {

            container.innerHTML = `<h2>Product Not Found</h2>`;
        }
    }
});
