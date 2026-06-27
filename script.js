const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        image: "https://via.placeholder.com/250x180?text=Laptop"
    },
    {
        id: 2,
        name: "Smartphone",
        price: 20000,
        image: "https://via.placeholder.com/250x180?text=Phone"
    },
    {
        id: 3,
        name: "Headphones",
        price: 3000,
        image: "https://via.placeholder.com/250x180?text=Headphones"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 5000,
        image: "https://via.placeholder.com/250x180?text=Watch"
    }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

function displayProducts() {
    productList.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productList.appendChild(card);
    });
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);

    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";

    let sum = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ₹${item.price}`;
        cartItems.appendChild(li);

        sum += item.price;
    });

    total.textContent = sum;
    cartCount.textContent = cart.length;
}

document.getElementById("checkout-btn")
.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Order placed successfully!");
        cart = [];
        updateCart();
    }
});

displayProducts();