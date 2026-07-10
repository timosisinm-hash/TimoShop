const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));

let product = null;
let currentImage = 0;
let images = [];

async function loadProduct() {

    const response = await fetch("/api/products");

    const products = await response.json();

    product = products.find(p => Number(p.id) === id);
    images = [
    product.image1,
    product.image2,
    product.image3,
    product.image4,
    product.image5
].filter(img => img);

    if (!product) {

        document.getElementById("product").innerHTML =
        "<h2>Товар не знайдено</h2>";

        return;

    }

    document.getElementById("product").innerHTML = `

<div class="single-product">

    <div class="single-image">

    <img id="mainImage"
     src="${product.image1 || product.image}"
     alt="${product.name}"
     onclick="openImage()">

    <div class="gallery">

        ${product.image1 ? `<img src="${product.image1}" onclick="changeImage('${product.image1}')">` : ""}

        ${product.image2 ? `<img src="${product.image2}" onclick="changeImage('${product.image2}')">` : ""}

        ${product.image3 ? `<img src="${product.image3}" onclick="changeImage('${product.image3}')">` : ""}

        ${product.image4 ? `<img src="${product.image4}" onclick="changeImage('${product.image4}')">` : ""}

        ${product.image5 ? `<img src="${product.image5}" onclick="changeImage('${product.image5}')">` : ""}

    </div>

</div>

    <div class="single-info">

        <h1>${product.name}</h1>

        <div class="price-box">

    <span>Ціна</span>

    <h2>${product.price} грн</h2>

</div>

        <p>${product.description}</p>

        <div class="single-buttons">

            <button class="favorite-btn"
            onclick="addToFavorites(${product.id})">

                ❤️

            </button>

            <button class="buy-btn"
            onclick="addToCart(${product.id})">

                🛒 Додати у кошик

            </button>

            <button class="measure-btn"
            onclick="showMeasurements()">

                📏 Заміри

            </button>

        </div>

    </div>

</div>

<div id="measurementsModal" class="measurements-modal">

    <div class="measurements-box">

        <span class="closeMeasurements"
        onclick="closeMeasurements()">

            ✕

        </span>

        <h2>Таблиця замірів</h2>

        <div id="measurementsContent"></div>

    </div>

</div>
<div id="imageViewer" class="image-viewer">

    <span class="closeViewer" onclick="closeImage()">✕</span>

    <span class="viewerPrev" onclick="prevImage()">❮</span>

    <img id="viewerImage">

    <span class="viewerNext" onclick="nextImage()">❯</span>

</div>

`;

}
function addToCart(id) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("✅ Товар додано у кошик!");

}

function addToFavorites(id) {

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.find(item => item.id === id);

    if (exists) {

        alert("❤️ Товар вже в обраному!");

        return;

    }

    favorites.push(product);

    localStorage.setItem("favorites", JSON.stringify(favorites));

    alert("❤️ Товар додано в обране!");

}
function showMeasurements() {

    if (!product) return;

    let html = "";

    if (product.category === "Футболки" || product.category === "Худі") {

        html = `
            <p><span>Довжина від плеча</span><strong>${product.shoulderLength || "-"} см</strong></p>

            <p><span>Ширина на плечах</span><strong>${product.shoulderWidth || "-"} см</strong></p>

            <p><span>Ширина на тулубі</span><strong>${product.bodyWidth || "-"} см</strong></p>

            <p><span>Довжина рукава</span><strong>${product.sleeveLength || "-"} см</strong></p>
        `;

    }

    else if (product.category === "Штани") {

        html = `
            <p><span>Довжина</span><strong>${product.pantsLength || "-"} см</strong></p>

            <p><span>Ширина на бедрах</span><strong>${product.hipsWidth || "-"} см</strong></p>

            <p><span>Ширина знизу (одна нога)</span><strong>${product.legWidth || "-"} см</strong></p>
        `;

    }

    else if (product.category === "Взуття") {

        html = `
            <p><span>Довжина устілки</span><strong>${product.insoleLength || "-"} см</strong></p>
        `;

    }

    else {

        html = `
            <p style="justify-content:center;border:none;">
                Для цього товару заміри не вказані.
            </p>
        `;

    }

    document.getElementById("measurementsContent").innerHTML = html;

    document.getElementById("measurementsModal").style.display = "flex";

}

function closeMeasurements() {

    document.getElementById("measurementsModal").style.display = "none";

}

window.onclick = function(event) {

    const modal = document.getElementById("measurementsModal");

    if (event.target === modal) {

        closeMeasurements();

    }

};
// Завантаження сторінки
loadProduct();

// Оновлення лічильників
function updateCounters() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const cartCount = document.getElementById("cartCount");
    const favoritesCount = document.getElementById("favoritesCount");

    if (cartCount) {

        let total = 0;

        cart.forEach(item => {

            total += item.quantity;

        });

        cartCount.textContent = total;

    }

    if (favoritesCount) {

        favoritesCount.textContent = favorites.length;

    }

}

// Оновити після завантаження
updateCounters();

// Оновити після додавання у кошик
const oldAddToCart = addToCart;

addToCart = function(id){

    oldAddToCart(id);

    updateCounters();

}

// Оновити після додавання в обране
const oldAddToFavorites = addToFavorites;

addToFavorites = function(id){

    oldAddToFavorites(id);

    updateCounters();

}
function changeImage(src){

    document.getElementById("mainImage").src = src;

}
function openImage() {

    currentImage = images.indexOf(document.getElementById("mainImage").src);

    if (currentImage === -1) currentImage = 0;

    document.getElementById("viewerImage").src = images[currentImage];

    document.getElementById("imageViewer").style.display = "flex";

}

function closeImage() {

    document.getElementById("imageViewer").style.display = "none";

}
function nextImage() {

    currentImage++;

    if (currentImage >= images.length) {

        currentImage = 0;

    }

    document.getElementById("viewerImage").src = images[currentImage];

}

function prevImage() {

    currentImage--;

    if (currentImage < 0) {

        currentImage = images.length - 1;

    }

    document.getElementById("viewerImage").src = images[currentImage];

}