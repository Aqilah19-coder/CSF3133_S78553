// 1. Shopping Cart Variables

let cart = [];


// 2. Add Products to Cart

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get product information from button attributes
        const productName = button.getAttribute("data-name");
        const productPrice = Number(button.getAttribute("data-price"));

        // Add product to cart array
        cart.push({
            name: productName,
            price: productPrice
        });

        // Update cart counter and modal
        updateCart();

        // Show toast notification
        showToast(productName);

    });

});


// 3. Update Cart Counter and Total

function updateCart() {

    const cartCount = document.getElementById("cartCount");
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    const totalItems = document.getElementById("totalItems");

    // Update number of products
    cartCount.textContent = cart.length;
    totalItems.textContent = cart.length;

    // Clear previous cart items
    cartItems.innerHTML = "";

    let total = 0;

    // Display each product in the cart
    if (cart.length === 0) {

        cartItems.innerHTML =
            '<li class="list-group-item text-muted">Your cart is empty.</li>';

    } else {

        cart.forEach(function(item, index) {

            const listItem = document.createElement("li");

            listItem.className =
                "list-group-item d-flex justify-content-between align-items-center";

            // Product name and price
            const productInfo = document.createElement("span");

            productInfo.textContent =
                item.name + " - RM " + item.price.toFixed(2);

            // Remove button
            const removeButton = document.createElement("button");

            removeButton.textContent = "Remove";

            removeButton.className = "btn btn-danger btn-sm";

            removeButton.setAttribute("data-index", index);

            // Remove selected product
            removeButton.addEventListener("click", function() {

                removeItem(index);

            });

	    listItem.appendChild(productInfo);
            listItem.appendChild(removeButton);

            cartItems.appendChild(listItem);

            total += item.price;

        });

    }

    // Display total price
    cartTotal.textContent = total.toFixed(2);

}

// 4. Remove Product from Cart
function removeItem(index) {

    // Remove selected item from array
    cart.splice(index, 1);

    // Refresh cart information
    updateCart();

}

// 5. Show Toast Notification

function showToast(productName) {

    const toastElement = document.getElementById("cartToast");

    const toastMessage = document.getElementById("toastMessage");

    // Update notification message
    toastMessage.textContent =
        productName + " has been added to your cart!";

    // Display Bootstrap toast
    const toast = bootstrap.Toast.getOrCreateInstance(toastElement);

    toast.show();

}


// 6. Contact Form Submission

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Show success message
    document.getElementById("contactMessage")
        .classList.remove("d-none");

    // Clear form fields
    contactForm.reset();

});


// 6. Automatically Update Footer Year

document.getElementById("year").textContent =
    new Date().getFullYear();

updateCart();
