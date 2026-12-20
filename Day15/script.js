let cart = [];

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    updateCart();
}

function removeFromCart(name) {
    for (let i = cart.length - 1; i >= 0; i--) {
        if (cart[i].name === name) {
            cart.splice(i, 1);
            break;
        }
    }
    updateCart();
}

function removeCartItemAt(index) {
    cart.splice(index, 1);
    updateCart();
}

function updateCart() {
    let total = 0;
    let cartList = document.getElementById("cart-items");
    cartList.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;

        let li = document.createElement("li");

        let label = document.createElement("span");
        label.textContent = cart[i].name + " - ₹" + cart[i].price;

        let btn = document.createElement("button");
        btn.textContent = "Remove";
        btn.className = "item-remove";
        btn.onclick = function () {
            removeCartItemAt(i);
        };

        li.appendChild(label);
        li.appendChild(btn);
        cartList.appendChild(li);
    }

    document.getElementById("cart-count").textContent = cart.length;
    document.getElementById("nav-cart-count").textContent = cart.length;
    document.getElementById("total-price").textContent = total;

    let emptyMsg = document.getElementById("empty-cart-msg");
    if (cart.length === 0) {
        emptyMsg.style.display = "block";
    } else {
        emptyMsg.style.display = "none";
    }
}

function searchProducts() {
    let query = document.getElementById("searchInput").value.toLowerCase().trim();
    let cards = document.querySelectorAll(".product-card");
    let visibleCount = 0;

    for (let i = 0; i < cards.length; i++) {
        let productName = cards[i].getAttribute("data-name");
        if (productName.includes(query)) {
            cards[i].style.display = "block";
            visibleCount++;
        } else {
            cards[i].style.display = "none";
        }
    }

    let noResults = document.getElementById("no-results");
    if (visibleCount === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }
}
