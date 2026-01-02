const products = {
    1: { name: "Men's Black T-Shirt", price: 1200, img: "https://via.placeholder.com/300" },
    2: { name: "Women's Luxury Dress", price: 3500, img: "https://via.placeholder.com/300" },
    3: { name: "Kids Hoodie", price: 2000, img: "https://via.placeholder.com/300" },
};

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(products[id]);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to Cart!");
}

function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let html = "";
    let total = 0;

    cart.forEach((item) => {
        html += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>Rs. ${item.price}</p>
            </div>
        `;
        total += item.price;
    });

    document.getElementById("cart").innerHTML = html + `<h2>Total: Rs. ${total}</h2>`;
}
