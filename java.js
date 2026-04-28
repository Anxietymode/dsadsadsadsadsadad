
const swiper = new Swiper(".mySwiper", {
    loop: true,
    autoplay: { delay: 3000 },
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
});


let cart = [];
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartList = document.getElementById('cartList');
const totalPriceLabel = document.getElementById('totalPrice');
const cartCountBadge = document.getElementById('cartCount');


cartBtn.onclick = () => {
    cartModal.classList.add('active');
    cartOverlay.classList.add('active');
};

const hideCart = () => {
    cartModal.classList.remove('active');
    cartOverlay.classList.remove('active');
};

closeCart.onclick = hideCart;
cartOverlay.onclick = hideCart;


function addToCart(name, price, img) {
    cart.push({ name, price, img });
    updateUI();
}


function removeFromCart(index) {
    cart.splice(index, 1);
    updateUI();
}


function updateUI() {
    cartCountBadge.innerText = cart.length;
    cartList.innerHTML = cart.length === 0 ? '<p style="text-align: center; color: #888; margin-top: 50px;">Savat bo\'sh</p>' : '';
    
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.img}">
            <div style="flex-grow:1">
                <div style="font-size:14px;">${item.name}</div>
                <div style="font-weight:bold">${item.price}$</div>
            </div>
            <span onclick="removeFromCart(${index})" style="cursor:pointer; color:red">🗑️</span>
        `;
        cartList.appendChild(div);
    });
    totalPriceLabel.innerText = total + '$';
}


function makeOrder() {
    if (cart.length === 0) {
        alert("Savat bo'sh!");
        return;
    }
    alert("Rahmat! Buyurtmangiz qabul qilindi.");
    cart = [];
    updateUI();
    hideCart();
}
