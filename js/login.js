function login() {

    const login = document.getElementById("login").value;
    const password = document.getElementById("password").value;

    if (login === "admin" && password === "12345") {

        localStorage.setItem("admin", "true");

        window.location.href = "/admin";

    } else {

        alert("Неправильний логін або пароль");

    }

}