
let currentUser = localStorage.getItem("currentUser");

let allCarts = JSON.parse(localStorage.getItem("cart")) || {};

let cart = allCarts[currentUser] || [];

let cartContainer = document.getElementById("cartContainer");

document.addEventListener("DOMContentLoaded", function () {
    displayCart();
});

function displayCart() {

    if (cart.length === 0) {

        cartContainer.innerHTML = `

        <p id="emptyCart" style="text-align:center; margin-top:20px;">
            Your cart is empty 
        </p>
        `;
        let rowTotal = document.getElementById("total");

        rowTotal.innerHTML = "$0";
        return;
    }

    cartContainer.innerHTML = "";

    cart.forEach(function (item, index) {

        cartContainer.innerHTML += `

        <div class="cart-row">
            <div class="product-info">

                <img src="${item.image}" width="120">

                <h2>${item.name}</h2>
                <span>${item.color}</span>
            </div>
            

                <h3>$${item.price}</h3>


                <div class="buttons">

                    <button onclick="increaseQuantity(${index})">
                        +
                    </button>
                    <p>${item.quantity}</p>
                    <button onclick="decreaseQuantity(${index})">
                        -
                    </button>

                </div>
                <button class="remove" onclick="removeItem(${index})">
                        Remove
                    </button>


        </div>
        <hr>
        `;
    });

    /*==========TOTAL================================*/
    let total = 0;
    let subtotal=document.getElementById("subtotal");
    cart.forEach(function (item) {

        total += item.price * item.quantity;
    });

    let rowTotal= document.getElementById("total");
    rowTotal.innerHTML = `$${total}`;

    subtotal.innerHTML =`$${total}`;
}

/*=============== increase quantity===============*/

function increaseQuantity(index) {

    cart[index].quantity++;

    saveCart();
}

/*=============== decrease quantity  ===============*/

function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);
    }

    saveCart();
}

/*===============  delete item ===============*/

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();
}

/*=============== save cart  ===============*/

function saveCart() {

    allCarts[currentUser] = cart;

    localStorage.setItem("cart", JSON.stringify(allCarts));

    displayCart();
}

function Checkout(){
    alert("Please enter your card payment details first.")
}
