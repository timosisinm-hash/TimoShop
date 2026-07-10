// ======================================
// TIMOSHOP AUTH
// Частина 1
// ======================================

const loginForm = document.getElementById("loginForm");

const passwordInput = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");


// ======================================
// Показати / приховати пароль
// ======================================

if(togglePassword){

    togglePassword.addEventListener("click",()=>{

        if(passwordInput.type==="password"){

            passwordInput.type="text";

            togglePassword.innerHTML="🙈";

        }else{

            passwordInput.type="password";

            togglePassword.innerHTML="👁";

        }

    });

}


// ======================================
// Вхід
// ======================================

if(loginForm){

    loginForm.addEventListener("submit",loginUser);

}

function loginUser(e){

    e.preventDefault();

    const email=document.getElementById("email").value.trim();

    const password=document.getElementById("password").value.trim();

    if(email==="" || password===""){

        alert("Заповніть усі поля!");

        return;

    }

    const users=JSON.parse(localStorage.getItem("users")) || [];

    const user=users.find(u=>u.email===email && u.password===password);

    if(!user){

        alert("Неправильний Email або пароль.");

        return;

    }

    localStorage.setItem("currentUser",JSON.stringify(user));

    alert("Успішний вхід!");

    window.location.href="profile.html";

}
// ======================================
// РЕЄСТРАЦІЯ
// ======================================

const registerForm = document.getElementById("registerForm");

const confirmPasswordInput = document.getElementById("confirmPassword");

const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

// Показати / приховати підтвердження пароля

if(toggleConfirmPassword){

    toggleConfirmPassword.addEventListener("click",()=>{

        if(confirmPasswordInput.type==="password"){

            confirmPasswordInput.type="text";

            toggleConfirmPassword.innerHTML="🙈";

        }else{

            confirmPasswordInput.type="password";

            toggleConfirmPassword.innerHTML="👁";

        }

    });

}

// Обробка реєстрації

if(registerForm){

    registerForm.addEventListener("submit",registerUser);

}

function registerUser(e){

    e.preventDefault();

    const name=document.getElementById("name").value.trim();

    const email=document.getElementById("email").value.trim();

    const password=document.getElementById("password").value.trim();

    const confirmPassword=document.getElementById("confirmPassword").value.trim();

    if(name==="" || email==="" || password==="" || confirmPassword===""){

        alert("Заповніть усі поля!");

        return;

    }

    if(password!==confirmPassword){

        alert("Паролі не співпадають!");

        return;

    }

    let users=JSON.parse(localStorage.getItem("users")) || [];

    const exists=users.find(user=>user.email===email);

    if(exists){

        alert("Користувач з таким Email вже існує!");

        return;

    }

    users.push({

        id:Date.now(),

        name,

        email,

        password,

        role:"user"

    });

    localStorage.setItem("users",JSON.stringify(users));

    alert("🎉 Реєстрація успішна!");

    window.location.href="login.html";

}
// ======================================
// ПРОФІЛЬ
// ======================================

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if(document.getElementById("profileName")){

    if(!currentUser){

        window.location.href="login.html";

    }else{

        document.getElementById("profileName").textContent=currentUser.name;

        document.getElementById("profileEmail").textContent=currentUser.email;

        const cart=JSON.parse(localStorage.getItem("cart")) || [];

        const favorites=JSON.parse(localStorage.getItem("favorites")) || [];

        const orders=JSON.parse(localStorage.getItem("orders")) || [];

        document.getElementById("cartProfile").textContent=cart.length;

        document.getElementById("favoritesProfile").textContent=favorites.length;

        document.getElementById("ordersCount").textContent=orders.length;

    }

}


// ======================================
// ВИХІД
// ======================================

function logout(){

    localStorage.removeItem("currentUser");

    window.location.href="login.html";

}