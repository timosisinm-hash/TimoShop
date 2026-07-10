// ================================
// TIMOSHOP STORE
// ================================

function getCart(){

    return JSON.parse(localStorage.getItem("cart")) || [];

}

function saveCart(cart){

    localStorage.setItem("cart", JSON.stringify(cart));

    refreshStore();

}

function getFavorites(){

    return JSON.parse(localStorage.getItem("favorites")) || [];

}

function saveFavorites(favorites){

    localStorage.setItem("favorites", JSON.stringify(favorites));

    refreshStore();

}

function refreshStore(){

    window.dispatchEvent(new Event("storageUpdated"));

}

window.addEventListener("storage",()=>{

    refreshStore();

});