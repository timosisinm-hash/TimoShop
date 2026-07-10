document.getElementById("product").innerHTML = "<h2>Перевірка 1</h2>";

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

async function loadProduct() {

    document.getElementById("product").innerHTML += "<p>Почали завантаження...</p>";

    const response = await fetch("/api/products");
    const products = await response.json();

    document.getElementById("product").innerHTML += "<p>Товарів: " + products.length + "</p>";

    const product = products.find(p => Number(p.id) === id);

    if (!product) {
        document.getElementById("product").innerHTML += "<h2>❌ Товар не знайдено</h2>";
        return;
    }

    document.getElementById("product").innerHTML = `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h2>${product.name}</h2>
            <p>${product.price} грн</p>
            <p>${product.description}</p>
        </div>
    `;
}

loadProduct();