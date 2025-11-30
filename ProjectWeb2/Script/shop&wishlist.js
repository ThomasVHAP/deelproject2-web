"use strict";

import productInfo from "../json/products.json" with { type: "json"};
const products = productInfo;

let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let shoppingCart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

function showItems() {
    const container = document.getElementById('product-grid');

    if (!container) {
        console.error("Container element 'product-grid' not found!");
        return;
    }

    container.innerHTML = ''; 

    products.forEach((product) => {
        const articleItem = document.createElement('article');
        articleItem.className = 'itemCard';
        articleItem.style.backgroundImage = `url('${product.backgroundImage}')`;

        articleItem.innerHTML = `
            <button class="add-wishlist-btn">Favorite</button>
            <button class="add-cart-btn">Winkelwagen</button>
            <div class="containerItem">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p>${product.price} Gold</p>
            </div>
        `;

        articleItem.querySelector('.add-wishlist-btn').addEventListener('click', () => addToWishlist(product));
        articleItem.querySelector('.add-cart-btn').addEventListener('click', () => addToCart(product));

        container.appendChild(articleItem);
    });
}

function addToWishlist(product) {
    wishlist.push(product);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    renderWishlist();
}

function addToCart(product) {
    shoppingCart.push(product);
    localStorage.setItem('shoppingCart', JSON.stringify(shoppingCart));
    renderCart();
}

function renderWishlist() {
    const container = document.getElementById('wishListContainer');
    if (!container) return;

    container.innerHTML = '';
    wishlist.forEach(item => {
        const div = document.createElement('div');
        div.textContent = `${item.name} - ${item.price} Gold`;
        container.appendChild(div);
    });
}

function renderCart() {
    const container = document.getElementById('ShoppingCartContainer');
    if (!container) return;

    container.innerHTML = '';
    shoppingCart.forEach(item => {
        const div = document.createElement('div');
        div.textContent = `${item.name} - ${item.price} Gold`;
        container.appendChild(div);
    });
}

function setupClearButtons() {
    const wishlistBtn = document.getElementById('wishListButton');
    const cartBtn = document.getElementById('ShoppingCartButton');

    if (wishlistBtn) {
        wishlistBtn.textContent = "Clear Favorites";
        wishlistBtn.addEventListener('click', () => {
            wishlist = [];
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            renderWishlist();
        });
    }

    if (cartBtn) {
        cartBtn.textContent = "Clear Cart";
        cartBtn.addEventListener('click', () => {
            shoppingCart = [];
            localStorage.setItem('shoppingCart', JSON.stringify(shoppingCart));
            renderCart();
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    showItems();
    setupClearButtons();
    renderWishlist();
    renderCart();
});