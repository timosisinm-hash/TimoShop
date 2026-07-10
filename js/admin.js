const form = document.getElementById("productForm");
const productList = document.getElementById("productList");
let editingId = null;

// Завантажити товари
async function loadProducts() {

    const response = await fetch("/api/products");
    const products = await response.json();

    // Оновлюємо кількість товарів
    const productsCount = document.getElementById("productsCount");
    if (productsCount) {
        productsCount.textContent = products.length;
    }

    productList.innerHTML = "";

    products.forEach(product => {

        const div = document.createElement("div");

        div.className = "admin-product";

        div.innerHTML = `
            <img src="${product.image1 || product.image}" width="80">

            <div style="flex:1;">
                <h3>${product.name}</h3>
                <p><strong>${product.price} грн</strong></p>
                <p>${product.description}</p>
            </div>

            <button onclick="editProduct(${product.id})">
                ✏️ Редагувати
            </button>

            <button onclick="deleteProduct(${product.id})">
                🗑 Видалити
            </button>
        `;

        productList.appendChild(div);

    });

}

// Додати або редагувати товар
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const formData = new FormData();
formData.append("name", document.getElementById("name").value);
formData.append("price", document.getElementById("price").value);
formData.append("description", document.getElementById("description").value);
formData.append("category", document.getElementById("category").value);

formData.append("shoulderLength", document.getElementById("shoulderLength")?.value || "");
formData.append("shoulderWidth", document.getElementById("shoulderWidth")?.value || "");
formData.append("bodyWidth", document.getElementById("bodyWidth")?.value || "");
formData.append("sleeveLength", document.getElementById("sleeveLength")?.value || "");

formData.append("pantsLength", document.getElementById("pantsLength")?.value || "");
formData.append("hipsWidth", document.getElementById("hipsWidth")?.value || "");
formData.append("legWidth", document.getElementById("legWidth")?.value || "");

formData.append("insoleLength", document.getElementById("insoleLength")?.value || "");


   for (let i = 1; i <= 5; i++) {

    const input = document.getElementById("image" + i);

    if (input && input.files.length > 0) {
        formData.append("image" + i, input.files[0]);
    }

}
    

    let response;

    if (editingId === null) {

        response = await fetch("/api/products", {
            method: "POST",
            body: formData
        });

    } else {

        response = await fetch(`/api/products/${editingId}`, {
            method: "PUT",
            body: formData
        });

    }

    const data = await response.json();

    if (data.success) {

        alert("✅ Товар успішно збережено!");

        form.reset();
        updateMeasurements();

        editingId = null;

        form.querySelector("button").textContent = "Опублікувати товар";

        await loadProducts();
        await loadOrders();

    } else {

        alert("❌ Помилка!");

    }

});

// Редагування товару
async function editProduct(id) {

    const response = await fetch("/api/products");
    const products = await response.json();

    const product = products.find(p => p.id === id);

    if (!product) return;

    editingId = id;

    document.getElementById("name").value = product.name;
    document.getElementById("price").value = product.price;
    document.getElementById("description").value = product.description;
    document.getElementById("category").value = product.category;
    document.getElementById("shoulderLength").value = product.shoulderLength || "";
document.getElementById("shoulderWidth").value = product.shoulderWidth || "";
document.getElementById("bodyWidth").value = product.bodyWidth || "";
document.getElementById("sleeveLength").value = product.sleeveLength || "";

document.getElementById("pantsLength").value = product.pantsLength || "";
document.getElementById("hipsWidth").value = product.hipsWidth || "";
document.getElementById("legWidth").value = product.legWidth || "";

document.getElementById("insoleLength").value = product.insoleLength || "";

// Показати потрібний блок замірів
updateMeasurements();

    form.querySelector("button").textContent = "💾 Зберегти зміни";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// Видалення товару
async function deleteProduct(id) {

    if (!confirm("Видалити цей товар?")) return;

    const response = await fetch(`/api/products/${id}`, {
        method: "DELETE"
    });

    const data = await response.json();

    if (data.success) {

        await loadProducts();
        await loadOrders();

    } else {

        alert("Не вдалося видалити товар");

    }

}

// Завантажити замовлення
async function loadOrders() {

    const response = await fetch("/api/orders");
    const orders = await response.json();

    // Оновлюємо кількість замовлень
    const ordersCount = document.getElementById("ordersCount");
    if (ordersCount) {
        ordersCount.textContent = orders.length;
    }

    const ordersList = document.getElementById("ordersList");

    ordersList.innerHTML = "";

    orders.reverse().forEach(order => {

        const div = document.createElement("div");

        div.className = "admin-order";

        let productsHTML = "";

        order.products.forEach(product => {

            productsHTML += `
                <li>
                    ${product.name}
                    (${product.quantity} шт.)
                    - ${product.price} грн
                </li>
            `;

        });

        div.innerHTML = `

            <h3>📦 Замовлення №${order.id}</h3>

            <p><strong>Покупець:</strong> ${order.customer}</p>

            <p><strong>Телефон:</strong> ${order.phone}</p>

            <p><strong>Адреса:</strong> ${order.address}</p>

            <p><strong>Дата:</strong> ${order.date}</p>

            <p><strong>Сума:</strong> ${order.total} грн</p>

            <strong>Товари:</strong>

            <ul>

                ${productsHTML}

            </ul>

            <hr>

        `;

        ordersList.appendChild(div);

    });

}

// Запуск
loadProducts();
loadOrders();
const categorySelect = document.getElementById("category");

function updateMeasurements() {

    const category = categorySelect.value;

    document.getElementById("clothesMeasurements").style.display = "none";
    document.getElementById("pantsMeasurements").style.display = "none";
    document.getElementById("shoesMeasurements").style.display = "none";

    if (category === "Футболки" || category === "Худі") {

        document.getElementById("clothesMeasurements").style.display = "block";

    }

    else if (category === "Штани") {

        document.getElementById("pantsMeasurements").style.display = "block";

    }

    else if (category === "Взуття") {

        document.getElementById("shoesMeasurements").style.display = "block";

    }

}

categorySelect.addEventListener("change", updateMeasurements);

updateMeasurements();