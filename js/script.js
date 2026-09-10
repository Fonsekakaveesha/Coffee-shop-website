let navbar = document.querySelector('.header .navbar');
let menuBtn = document.querySelector('#menu-btn');
let searchForm = document.querySelector('.header .search-form');
let searchBtn = document.querySelector('#search-btn');
let cartContainer = document.querySelector('.header .cart-items-container');
let cartBtn = document.querySelector('#cart-btn');

// Toggle navbar
menuBtn.onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    cartContainer.classList.remove('active');
};

// Toggle search form
searchBtn.onclick = () => {
    searchForm.classList.toggle('active');
    navbar.classList.remove('active');
    cartContainer.classList.remove('active');
};

// Toggle cart
cartBtn.onclick = () => {
    cartContainer.classList.toggle('active');
    navbar.classList.remove('active');
    searchForm.classList.remove('active');
};

// Close all on scroll
window.onscroll = () => {
    navbar.classList.remove('active');
    searchForm.classList.remove('active');
    cartContainer.classList.remove('active');
};