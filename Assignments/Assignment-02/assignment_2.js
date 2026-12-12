
import { calculateTotal, addProduct } from "./cart.js";

const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Smartphone", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 },
    { id: 4, name: "Smart Watch", price: 5000 }
];

let cart = [];

const productContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart-items");

products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = `Price: ₹${product.price}`;

    const button = document.createElement("button");
    button.textContent = "Add to Cart";
    button.addEventListener("click", () => {
        addProduct(cart, product);
        updateCart();
    });

    card.append(title, price, button);
    productContainer.appendChild(card);
});

function updateCart() {
    cartContainer.replaceChildren();

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "cart-row";

        const name = document.createElement("span");
        name.textContent = `${item.name} × ${item.quantity}`;

        const price = document.createElement("span");
        price.textContent = `₹${item.price * item.quantity}`;

        const decrease = document.createElement("button");
        decrease.textContent = "-";
        decrease.addEventListener("click", () => {
            item.quantity--;
            if (item.quantity === 0) {
                cart = cart.filter(p => p.id !== item.id);
            }
            updateCart();
        });

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.addEventListener("click", () => {
            item.quantity++;
            updateCart();
        });

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.addEventListener("click", () => {
            cart = cart.filter(p => p.id !== item.id);
            updateCart();
        });

        row.append(name, price, decrease, increase, remove);
        cartContainer.appendChild(row);
    });

    document.getElementById("total").textContent =
        calculateTotal(cart).toLocaleString("en-IN");
}

document.getElementById("checkout").addEventListener("click", () => {
    const message = document.getElementById("message");

    if (cart.length === 0) {
        message.textContent = "Your cart is empty!";
        return;
    }

    message.textContent = "Order placed successfully!";
    cart = [];
    updateCart();
});
