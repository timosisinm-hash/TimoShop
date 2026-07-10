const favoritesList = document.getElementById("favoritesList");

function getFavorites() {
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorites(favorites) {
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateFavoritesCount();
}

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function loadFavorites() {

    const favorites = getFavorites();

    favoritesList.innerHTML = "";

    if (favorites.length === 0) {

        favoritesList.innerHTML = `

        <div class="empty-box">

            <h2>❤️ Обране порожнє</h2>

            <p>Додайте товари, які вам сподобалися.</p>

            <button onclick="location.href='index.html'">

                Перейти до покупок

            </button>

        </div>

        `;

        return;

    }

    favorites.forEach(product => {

        favoritesList.innerHTML += `

        <div class="favorite-card">

            <a href="product.html?id=${product.id}">

                <img src="${product.image1 || product.image}" alt="${product.name}">

            </a>

            <div class="favorite-info">

                <h2>${product.name}</h2>

                <div class="favorite-price">

                    ${product.price} грн

                </div>

                <div class="favorite-buttons">

                    <button onclick="addToCart(${product.id})">

                        🛒 Додати у кошик

                    </button>

                    <button onclick="removeFavorite(${product.id})">

                        ❤️ Видалити

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

function addToCart(id) {

    const favorites = getFavorites();

    const product = favorites.find(item => item.id === id);

    if (!product) return;

    let cart = getCart();

    const exists = cart.find(item => item.id === id);

    if (exists) {

        exists.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }

    saveCart(cart);

    alert("🛒 Товар додано у кошик!");

}

function removeFavorite(id) {

    let favorites = getFavorites();

    favorites = favorites.filter(item => item.id !== id);

    saveFavorites(favorites);

    loadFavorites();

}

function updateCartCount() {

    const cart = getCart();

    let total = 0;

    cart.forEach(item => {

        total += item.quantity;

    });

    const counter = document.getElementById("cartCount");

    if (counter) {

        counter.textContent = total;

    }

}

function updateFavoritesCount() {

    const favorites = getFavorites();

    const counter = document.getElementById("favoritesCount");

    if (counter) {

        counter.textContent = favorites.length;

    }

}

updateCartCount();
updateFavoritesCount();
loadFavorites();