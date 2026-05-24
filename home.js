let container = document.querySelector('.container');

let xhr = new XMLHttpRequest();
xhr.open("GET", "products-details.json");
xhr.send();

xhr.addEventListener("readystatechange", function () {
  if (xhr.readyState == 4 && xhr.status == 200) {
    let data = JSON.parse(xhr.response);
    data.forEach(function (product) {
      let card = document.createElement('div');
      card.className = "card";
      card.innerHTML += `
        <div class="img"><img src="${product.image}"></div>
        <h3>${product.name}</h3>
        <p class="caption">${product.caption}</p>
        <p class="price">${product.price}</p>
        <button class="buy-btn">Buy Now</button>
      `;

      card.addEventListener("click", function () {
        window.location.href = "products-details.html?id=" + product.id;
      });

      card.querySelector(".buy-btn").addEventListener("click", function (e) {
        window.location.href = "products-details.html?id=" + product.id;
      });

      container.appendChild(card);
    });

  }
});


function searchProduct() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let products = document.querySelectorAll(".card");

  products.forEach(function (product) {
    let title = product.innerText.toLowerCase();

    if (title.includes(input)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

window.onload = function () {
  let products = document.querySelectorAll(".card");

  products.forEach(function (product) {
    product.style.display = "";
  });
};
