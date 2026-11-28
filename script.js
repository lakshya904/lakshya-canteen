// Empty cart
let cart = [];

// Add food to cart
function addToCart(name, price) {

    cart.push({
        name: name,
        price: price
    });

    updateCart();
}

// Update cart
function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<li>Your cart is empty!</li>";
    }

    // Display cart items
    cart.forEach(function(item, index) {

        total = total + item.price;

        let li = document.createElement("li");

        li.innerHTML = `
            <span>${item.name} - ₹${item.price}</span>

            <button class="remove-btn"
            onclick="removeItem(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(li);

    });

    // Display total bill
    totalElement.innerText = total;
}

// Remove item
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

// Clear entire cart
function clearCart() {

    cart = [];

    updateCart();
}