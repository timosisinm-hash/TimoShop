// ===========================================
// TIMOSHOP CART
// Частина 1
// ===========================================

const cartItems = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");

function getCart(){

    return JSON.parse(localStorage.getItem("cart")) || [];

}

function saveCart(cart){

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

}

function loadCart(){

    if(!cartItems) return;

    const cart = getCart();

    cartItems.innerHTML = "";

    let total = 0;

    if(cart.length === 0){

        cartItems.innerHTML = `

        <div class="empty-box">

            <h2>🛒 Кошик порожній</h2>

            <p>

                Додайте товари, щоб оформити замовлення.

            </p>

            <button onclick="location.href='index.html'">

                Перейти до покупок

            </button>

        </div>

        `;

        if(totalPriceEl){

            totalPriceEl.textContent = "Разом: 0 грн";

        }

        return;

    }

    cart.forEach(item=>{

        total += Number(item.price) * Number(item.quantity);

        createCartCard(item);

    });

    if(totalPriceEl){

        totalPriceEl.textContent = "Разом: " + total + " грн";

    }

}
// ===========================================
// Створення картки товару
// ===========================================

function createCartCard(item){

    const div = document.createElement("div");

    div.className = "cart-item";

    div.innerHTML = `

    <div class="cart-card" id="cart-${item.id}">

        <img
            src="${item.image1 || item.image}"
            alt="${item.name}">

        <div class="cart-info">

            <h2>${item.name}</h2>

            <h3>${item.price} грн</h3>

            <div class="cart-controls">

                <button onclick="decreaseQuantity(${item.id})">

                    −

                </button>

                <span>

                    ${item.quantity}

                </span>

                <button onclick="increaseQuantity(${item.id})">

                    +

                </button>

            </div>

            <button
                class="remove-btn"
                onclick="removeItem(${item.id})">

                🗑 Видалити

            </button>

        </div>

    </div>

    `;

    cartItems.appendChild(div);

}


// ===========================================
// Збільшити кількість
// ===========================================

function increaseQuantity(id){

    let cart = getCart();

    const item = cart.find(p => p.id === id);

    if(!item) return;

    item.quantity++;

    saveCart(cart);

    loadCart();

}


// ===========================================
// Зменшити кількість
// ===========================================

function decreaseQuantity(id){

    let cart = getCart();

    const item = cart.find(p => p.id === id);

    if(!item) return;

    item.quantity--;

    if(item.quantity <= 0){

        cart = cart.filter(p => p.id !== id);

    }

    saveCart(cart);

    loadCart();

}
// ===========================================
// Видалення товару
// ===========================================

function removeItem(id){

    const card = document.getElementById("cart-" + id);

    if(card){

        card.classList.add("cart-remove");

    }

    setTimeout(()=>{

        let cart = getCart();

        cart = cart.filter(item=>item.id!==id);

        saveCart(cart);

        loadCart();

        refreshProducts();

    },300);

}


// ===========================================
// Оновити всі сторінки
// ===========================================

function refreshProducts(){

    if(typeof updateProductButtons==="function"){

        updateProductButtons();

    }

    if(typeof updateFavoriteButtons==="function"){

        updateFavoriteButtons();

    }

}


// ===========================================
// Лічильник кошика
// ===========================================

function updateCartCount(){

    const cart = getCart();

    let count = 0;

    cart.forEach(item=>{

        count += Number(item.quantity);

    });

    const cartCounter = document.getElementById("cartCount");

    if(cartCounter){

        cartCounter.textContent = count;

    }

}
// ===========================================
// Оформлення замовлення
// ===========================================

async function checkout(){

    const customer = document.getElementById("customer").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const address = document.getElementById("address").value.trim();

    const cart = getCart();

    if(cart.length===0){

        alert("🛒 Кошик порожній!");

        return;

    }

    if(customer==="" || phone==="" || address===""){

        alert("Заповніть усі поля!");

        return;

    }

    let total = 0;

    cart.forEach(item=>{

        total += Number(item.price) * Number(item.quantity);

    });

    try{

        const response = await fetch("/api/orders",{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                customer,

                phone,

                address,

                products:cart,

                total

            })

        });

        const data = await response.json();

        if(data.success){

            localStorage.removeItem("cart");

            updateCartCount();

            loadCart();

            refreshProducts();

            alert("🎉 Замовлення успішно оформлено!");

            window.location.href="index.html";

        }else{

            alert("Помилка оформлення.");

        }

    }catch(error){

        console.error(error);

        alert("Помилка з'єднання із сервером.");

    }

}


// ===========================================
// Запуск
// ===========================================

updateCartCount();

loadCart();