import { items, cartOrders } from './data.js';

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Render product 
function renderItems() {
    let itemsHTML = '';

    items.forEach((item) => {
        itemsHTML += `
          <div class="p-2 flex-col bg-white/20 backdrop-blur-sm border border-gray-400 shadow-[0_2px_4px_rgba(0,0,0,0.5)] rounded-lg w-full max-w-60 mx-auto">
            <div class="relative">
                <img src="${item.image.desktop}" alt="${item.name}" class="rounded-xl">
                <button id="add-to-cart-hover" data-item-id="${item.id}" class="add-to-cart-btn flex items-center justify-center border border-black rounded-full bg-white gap-1 px-4 absolute -bottom-2 left-10 right-10 text-sm font-bold min-h-10">
                    <img src="Shop-Products-Page-main/assets/images/icon-add-to-cart.svg" alt="">Add to Cart
                </button>
            </div>
            <p class="font-medium mt-10 ">${item.category}</p>
            <p class="font-bold">${item.name}</p>
            <p class="text-red-700 font-bold ">$${item.price.toFixed(2)}</p> 
          </div>`;
    });

    document.getElementById('items-grid-js').innerHTML = itemsHTML;

    // add to cart btn
    document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const itemId = button.getAttribute("data-item-id");
            const existingItem = cart.find(item => item.itemId === itemId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ itemId, quantity: 1 });
            }

            saveCart();
            updateCartDisplay();
            updateCartCount();
            updateConfirmButtonVisibility(); 
        });
    });
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    cart = JSON.parse(localStorage.getItem('cart')) || [];
}

// Update cart count in header
function updateCartCount() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("span-container-js").textContent = cartCount;
    document.getElementById("cart-value-js").textContent = `Your Cart(${cartCount})`;
}

// Render cart
function updateCartDisplay() {
    const cartContainer = document.getElementById('cart-element');
    cartContainer.innerHTML = '';

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="p-4 text-center text-sm text-gray-500">
                Your cart is empty.
            </div>
        `;
        return; 
    }

    cart.forEach(cartItem => {
        const product = cartOrders.find(p => p.id === cartItem.itemId);
        if (!product) return;

        cartContainer.innerHTML += `
            <div class="flex p-4 items-center border-b border-gray-300">
                <div class="flex flex-col w-full">
                    <div class="text-sm font-bold">${product.name}</div>
                    <div class="flex justify-between space-x-4 items-center">
                        <div class="flex items-center gap-2">
                            <button data-id="${cartItem.itemId}" class="decrement-btn bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">-</button>
                            <p class="text-lg font-bold text-red-700">${cartItem.quantity}x</p>
                            <button data-id="${cartItem.itemId}" class="increment-btn bg-green-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">+</button>
                        </div>
                        <p class="text-sm text-red-400">@ $${product.price.toFixed(2)}</p>
                        <p class="font-bold text-red-400">$${(product.price * cartItem.quantity).toFixed(2)}</p>
                    </div>
                </div>
                <div data-id="${cartItem.itemId}" class="remove-item-btn rounded-full border border-red-400/75 p-0.5 ml-14 cursor-pointer ">
                    <img src="Shop-Products-Page-main/assets/images/icon-remove-item.svg" alt="Remove item" class="w-[12px] h-[12px]">
                </div>
            </div>
        `;
    });

    
    const total = cart.reduce((sum, item) => {
        const product = items.find(p => p.id === item.itemId);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    
  
    cartContainer.innerHTML += `
        <div class="p-4">
            <p class="text-sm">Order Total</p>
            <p class="font-extrabold text-lg">$${total.toFixed(2)}</p>
        </div>
    `;

    
    addCartItemControls();
    saveCart(); 
}


function addCartItemControls() {
    // Increment btn
    document.querySelectorAll('.increment-btn').forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const item = cart.find(i => i.itemId === id);
            if (item) item.quantity++;
            saveCart();
            updateCartDisplay();
            updateCartCount();
            updateConfirmButtonVisibility(); 
        });
    });

    // Decrement btn
    document.querySelectorAll('.decrement-btn').forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const item = cart.find(i => i.itemId === id);
            if (item) {
                item.quantity--;
                if (item.quantity <= 0) {
                    cart = cart.filter(i => i.itemId !== id);
                }
            }
            saveCart();
            updateCartDisplay();
            updateCartCount();
            updateConfirmButtonVisibility(); 
        });
    });

    // Remove btn
    document.querySelectorAll(".remove-item-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const id = button.getAttribute("data-id");
            cart = cart.filter(item => item.itemId !== id);
            saveCart();
            updateCartDisplay();
            updateCartCount();
            updateConfirmButtonVisibility(); 
        });
    });
}

// Clear cart
const clearCartBtn = document.getElementById('clear-cart-btn');
if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
        cart = [];
        saveCart();
        updateCartDisplay();
        updateCartCount();
        updateConfirmButtonVisibility(); 
    });
}

const confirmOrderBtn = document.querySelector('.js-confirm-btn');
if (confirmOrderBtn) {
    confirmOrderBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!'); 
            return;
        }
        const confirmOrderDiv = document.getElementById('order-confirmation-div');
        if (confirmOrderDiv) {
            confirmOrderDiv.style.display = 'flex';
            setTimeout(() => {
                confirmOrderDiv.style.display = 'none';  
            }, 2000);
        }
        cart = [];
        saveCart();
        updateCartDisplay();
        updateCartCount();
        updateConfirmButtonVisibility(); 
        
    });
}


function updateConfirmButtonVisibility() {
    const confirmOrderBtn = document.querySelector('.js-confirm-btn');
    if (!confirmOrderBtn) return;
    confirmOrderBtn.style.display = cart.length === 0 ? 'none' : 'block';
}

loadCart();
renderItems();
updateCartDisplay();
updateCartCount();
updateConfirmButtonVisibility();
