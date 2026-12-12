
let total = 0;

function addToCart(name, price) {
    let item = document.createElement("li");

    item.textContent = name + " - ₹" + price;

    document.getElementById("cart").appendChild(item);

    total = total + price;

    document.getElementById("total").textContent =
        "Total: ₹" + total;
}
