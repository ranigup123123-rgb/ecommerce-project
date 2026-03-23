let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
// update cart count
function updateCartCount() {
    document.getElementById("cart-count").innerText = cart.length;
}

// fetch products
fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        allProducts = data;
        displayProducts(data);
    });

// display products
function displayProducts(products) {
    const container = document.getElementById("products");

    container.innerHTML = products.map(product => `
    <div style="border:1px solid black; margin:10px; padding:10px;">
      <img src="${product.image}" width="100">
      <h3>${product.title}</h3>
      <p>$${product.price}</p>
      <button onclick="addToCart(${product.id})">
        Add to Cart
      </button>
    </div>
  `).join("");
}

// add to cart
function addToCart(id) {
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// remove from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

// display cart items
function displayCart() {
    const container = document.getElementById("cart-items");

    container.innerHTML = cart.map((id, index) => `
    <div>
      Product ID: ${id}
      <button onclick="removeFromCart(${index})">
        Remove
      </button>
    </div>
  `).join("");
}

// initial load
updateCartCount();
displayCart();
document.getElementById("search").addEventListener("input", filterProducts);
document.getElementById("sort").addEventListener("change", filterProducts);

function filterProducts() {
    let filtered = [...allProducts];

    // search
    const searchValue = document.getElementById("search").value.toLowerCase();
    filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchValue)
    );

    // sort
    const sortValue = document.getElementById("sort").value;

    if (sortValue === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
}