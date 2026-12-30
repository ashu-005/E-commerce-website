// Cart state
let cart = [];

// Add product to cart
function addToCart(product) {

    const existingProduct = cart.find(
        item => item.name === product
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: product,
            quantity: 1
        });
    }

    updateCartCount();

    alert(product + " added to cart!");
}


function updateCartCount() {

    const cartCountElement =
        document.getElementById("cart-count");

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCountElement.innerText = totalItems;
}

function showCart() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let cartDetails = "Your Shopping Cart:\n\n";

    cart.forEach(item => {
        cartDetails +=
            item.name +
            " - Quantity: " +
            item.quantity +
            "\n";
    });

    alert(cartDetails);
}