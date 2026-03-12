let container = document.getElementById("product-container");

fetch("https://dummyjson.com/products")
.then(res => res.json())
.then(data => {

data.products.forEach(product => {

let card = document.createElement("div");
card.classList.add("card");

card.innerHTML = `
<img src="${product.thumbnail}">
<h3>${product.title}</h3>
<p>${product.description.substring(0,50)}...</p>
<p class="price">$${product.price}</p>
<button>Add to Cart</button>
`;

container.appendChild(card);

});

});