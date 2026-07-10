// =========================================
// TIMOSHOP
// Головний JavaScript
// =========================================

// Список товарів
let products = [];

// Поточна категорія
let currentCategory = "Усі";

// Поточний пошук
let currentSearch = "";

// Контейнер товарів
const productList = document.querySelector(".product-list");


// =========================================
// Завантаження товарів
// =========================================

async function loadProducts(){

    try{

        const response = await fetch("/api/products");

        products = await response.json();

        renderProducts();

        updateCartCount();

        updateFavoritesCount();

    }catch(error){

        console.error(error);

    }

}


// =========================================
// Малювання карток товарів
// =========================================

function renderProducts(){

    if(!productList) return;

    productList.innerHTML = "";

    const filteredProducts = products.filter(product=>{

        const categoryOk =
            currentCategory === "Усі" ||
            product.category === currentCategory;

        const searchOk =
            product.name.toLowerCase()
            .includes(currentSearch.toLowerCase());

        return categoryOk && searchOk;

    });

    if(filteredProducts.length===0){

        productList.innerHTML = `

        <h2 style="text-align:center;width:100%;margin-top:60px;">

            Товарів не знайдено

        </h2>

        `;

        return;

    }

    filteredProducts.forEach(product=>{

        createProductCard(product);

    });

    updateProductButtons();

    updateFavoriteButtons();

}
// =========================================
// Створення картки товару
// =========================================

function createProductCard(product){

    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `

    <a href="product.html?id=${product.id}" class="product-image">

        <img src="${product.image1 || product.image}" alt="${product.name}">

    </a>

    <div class="product-content">

        <h3>

            <a href="product.html?id=${product.id}">

                ${product.name}

            </a>

        </h3>

        <div class="price">

            ${product.price} грн

        </div>

        <p>

            ${product.description || ""}

        </p>

        <div class="product-buttons">

            <button
                class="favorite-btn"
                id="fav-${product.id}"
                onclick="event.preventDefault();event.stopPropagation();addToFavorites(${product.id});">

                🤍

            </button>

            <button
                class="buy-btn"
                id="buy-${product.id}"
                onclick="event.preventDefault();event.stopPropagation();addToCart(${product.id});">

                🛒 Додати

            </button>

        </div>

    </div>

    `;

    productList.appendChild(card);

}
// =========================================
// КОШИК
// =========================================

function getCart(){

    return JSON.parse(localStorage.getItem("cart")) || [];

}

function saveCart(cart){

    localStorage.setItem("cart", JSON.stringify(cart));

}

function addToCart(id){

    const product = products.find(p => p.id === id);
    animateToCart(id);

    if(!product) return;

    let cart = getCart();

    const existing = cart.find(item => item.id === id);

    if(existing){

        existing.quantity++;

    }else{

        cart.push({

            ...product,

            quantity:1

        });

    }

    saveCart(cart);

    updateCartCount();

    updateProductButtons();

}

function updateCartCount(){

    const cart = getCart();

    let total = 0;

    cart.forEach(item=>{

        total += Number(item.quantity);

    });

    const counter = document.getElementById("cartCount");

    if(counter){

        counter.textContent = total;

    }

}

function updateProductButtons(){

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    document.querySelectorAll(".buy-btn").forEach(button=>{

        const id = Number(button.id.replace("buy-",""));

        const exists = cart.find(item=>item.id===id);

        if(exists){

            button.classList.add("buy-added");

            button.innerHTML="✓ Додано";

        }else{

            button.classList.remove("buy-added");

            button.innerHTML="🛒 Додати";

        }

    });

}
// =========================================
// ОБРАНЕ
// =========================================

function getFavorites(){

    return JSON.parse(localStorage.getItem("favorites")) || [];

}

function saveFavorites(favorites){

    localStorage.setItem("favorites", JSON.stringify(favorites));

}

function addToFavorites(id){

    const product = products.find(p => p.id === id);

    if(!product) return;

    let favorites = getFavorites();

    const exists = favorites.find(item => item.id === id);

    if(exists){

        favorites = favorites.filter(item => item.id !== id);

    }else{

        favorites.push(product);

    }

    saveFavorites(favorites);

    updateFavoritesCount();

    updateFavoriteButtons();

}

function updateFavoritesCount(){

    const favorites = getFavorites();

    const counter = document.getElementById("favoritesCount");

    if(counter){

        counter.textContent = favorites.length;

    }

}

function updateFavoriteButtons(){

    const favorites = getFavorites();

    products.forEach(product=>{

        const button = document.getElementById("fav-" + product.id);

        if(!button) return;

        const exists = favorites.find(item => item.id === product.id);

        if(exists){

            button.classList.add("favorite-added");

            button.innerHTML = "❤️";

        }else{

            button.classList.remove("favorite-added");

            button.innerHTML = "🤍";

        }

    });

}
// =========================================
// ПОШУК
// =========================================

function searchProducts(){

    const input = document.getElementById("searchInput");

    currentSearch = input ? input.value : "";

    renderProducts();

}


// =========================================
// КАТЕГОРІЇ
// =========================================

function filterProducts(category){

    currentCategory = category;

    renderProducts();

}

function toggleCategories(){

    const menu = document.getElementById("categoryMenu");

    if(!menu) return;

    if(menu.classList.contains("show-menu")){

        menu.classList.remove("show-menu");

    }else{

        menu.classList.add("show-menu");

    }

}

function selectCategory(category){

    currentCategory = category;

    const button = document.getElementById("categoryButton");

    if(button){

        button.innerHTML = "☰ " + category;

    }

    const menu = document.getElementById("categoryMenu");

    if(menu){

        menu.classList.remove("show-menu");

    }

    renderProducts();

}


// =========================================
// ЗАКРИТТЯ МЕНЮ
// =========================================

window.addEventListener("click",function(event){

    if(!event.target.closest(".category-dropdown")){

        const menu = document.getElementById("categoryMenu");

        if(menu){

            menu.classList.remove("show-menu");

        }

    }

});


// =========================================
// ПРОКРУТКА
// =========================================

function scrollToProducts(){

    const products = document.getElementById("products");

    if(products){

        products.scrollIntoView({

            behavior:"smooth"

        });

    }

}


// =========================================
// ЗАПУСК
// =========================================

window.onload = function(){

    loadProducts();

};
function openProfile() {

    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (user) {

        location.href = "profile.html";

    } else {

        location.href = "login.html";

    }

}
// =====================================
// Анімація товару в кошик
// =====================================

function animateToCart(id){

    const card = document.getElementById("buy-" + id);

    if(!card) return;

    const productCard = card.closest(".product-card");

    if(!productCard) return;

    const img = productCard.querySelector("img");

    const cart = document.querySelector(".icon-btn:last-child");

    if(!img || !cart) return;

    const clone = img.cloneNode(true);

    const start = img.getBoundingClientRect();

    const end = cart.getBoundingClientRect();

    clone.style.position="fixed";
    clone.style.left=start.left+"px";
    clone.style.top=start.top+"px";
    clone.style.width=start.width+"px";
    clone.style.height=start.height+"px";

    clone.style.borderRadius="18px";

    clone.style.zIndex="99999";

    clone.style.pointerEvents="none";

    clone.style.transition="all .8s cubic-bezier(.2,.8,.2,1)";

    document.body.appendChild(clone);

    requestAnimationFrame(()=>{

        clone.style.left=end.left+"px";

        clone.style.top=end.top+"px";

        clone.style.width="25px";

        clone.style.height="25px";

        clone.style.opacity=".3";

        clone.style.transform="rotate(360deg) scale(.2)";

    });

    setTimeout(()=>{

        clone.remove();

        cart.classList.add("cart-bounce");

        setTimeout(()=>{

            cart.classList.remove("cart-bounce");

        },500);

    },800);

}