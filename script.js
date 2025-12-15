/* =========================================
   1. MOCK DATA (ข้อมูลสินค้า)
   ========================================= */
const products = [
    { id: 1, name: "Rubber Dumbbell 25kg", price: 2590, image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=600", category: "Weight" },
    { id: 2, name: "Premium Yoga Mat", price: 890, image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=600&q=80", category: "Yoga" },
    { id: 3, name: "Smart Treadmill X1", price: 15900, image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&q=80&w=600", category: "Cardio" },
    { id: 4, name: "Kettlebell Set", price: 1290, image: "https://images.unsplash.com/photo-1591741535018-d042766c62eb?auto=format&fit=crop&q=80&w=600", category: "Weight" },
    { id: 5, name: "Adjustable Bench", price: 3490, image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&q=80&w=600", category: "Bench" },
    { id: 6, name: "Resistance Bands", price: 450, image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80", category: "Accessories" },
    { id: 7, name: "Ab Roller Wheel", price: 390, image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&q=80&w=600", category: "Core" },
    { id: 8, name: "Pull Up Bar", price: 1190, image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=600", category: "Bar" }
];

/* =========================================
   2. STATE & VARIABLES
   ========================================= */
let cart = []; // เก็บตะกร้า

// Elements
const grid = document.getElementById('product-grid');
const searchInput = document.getElementById('search-input');
const cartBadge = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalPrice = document.getElementById('cart-total-price');

/* =========================================
   3. FUNCTIONS: RENDER สินค้า
   ========================================= */
function displayProducts(items) {
    grid.innerHTML = '';
    
    if(items.length === 0) {
        grid.classList.add('hidden');
        document.getElementById('not-found').classList.remove('hidden');
        return;
    }
    
    grid.classList.remove('hidden');
    document.getElementById('not-found').classList.add('hidden');

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = "product-card bg-white rounded-xl overflow-hidden shadow-lg border border-transparent hover:border-brand-yellow hover:shadow-2xl transition-all duration-300 group flex flex-col";
        card.innerHTML = `
            <div class="relative overflow-hidden aspect-square bg-gray-100">
                <img src="${item.image}" alt="${item.name}" class="product-img w-full h-full object-cover">
                <div class="absolute top-3 right-3 bg-brand-black text-white text-xs font-bold px-2 py-1 rounded shadow-md uppercase tracking-wide">${item.category}</div>
            </div>
            <div class="p-5 flex flex-col flex-grow">
                <h3 class="font-bold text-lg text-gray-800 mb-1 line-clamp-1">${item.name}</h3>
                <p class="text-sm text-gray-500 mb-4">อุปกรณ์เกรด Fitness Center</p>
                <div class="mt-auto flex justify-between items-center">
                    <span class="text-2xl font-bold text-brand-black">฿${item.price.toLocaleString()}</span>
                    <button onclick="addToCart(${item.id})" class="btn-add bg-brand-yellow text-brand-black px-4 py-2 rounded-lg font-semibold hover:bg-black hover:text-white transition flex items-center gap-2 active:scale-95">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        ใส่ตะกร้า
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

/* =========================================
   4. FUNCTIONS: CART LOGIC (ระบบตะกร้า + Local Storage)
   ========================================= */

// เพิ่มสินค้า
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartUI();
    showToast();
    saveCart(); // <--- บันทึกลงเครื่องทันที
}

// ลบสินค้า
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    saveCart(); // <--- บันทึกลงเครื่องทันที
}

// อัปเดตหน้าจอ UI
function updateCartUI() {
    // 1. Badge ตัวเลข
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.innerText = totalQty;
    
    // Animation Badge
    cartBadge.parentElement.classList.add('animate-bounce-short');
    setTimeout(() => cartBadge.parentElement.classList.remove('animate-bounce-short'), 300);

    // 2. Sidebar Items
    cartItemsContainer.innerHTML = '';
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="flex flex-col items-center justify-center h-full text-gray-400 opacity-60">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                <p class="font-light">ไม่มีสินค้าในตะกร้า</p>
            </div>`;
    } else {
        cart.forEach(item => {
            totalPrice += item.price * item.qty;
            cartItemsContainer.innerHTML += `
                <div class="flex gap-4 items-start group">
                    <div class="w-20 h-20 flex-shrink-0 border border-gray-200 rounded-md overflow-hidden">
                        <img src="${item.image}" class="w-full h-full object-cover">
                    </div>
                    <div class="flex-grow flex flex-col justify-between min-h-[5rem]">
                        <div>
                            <h4 class="text-sm font-semibold text-gray-800 leading-tight mb-1 line-clamp-2">${item.name}</h4>
                            <div class="text-sm font-bold text-gray-900">THB ${item.price.toLocaleString()}</div>
                        </div>
                        <div class="flex justify-between items-center mt-2">
                            <div class="flex items-center border border-gray-300 rounded px-2 py-0.5 bg-gray-50">
                                <span class="text-xs text-gray-500 mr-2">ชิ้น:</span>
                                <span class="text-sm font-bold text-gray-800">${item.qty}</span>
                            </div>
                            <button onclick="removeFromCart(${item.id})" class="text-gray-400 hover:text-red-500 transition p-1">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="border-b border-gray-100 last:hidden"></div>
            `;
        });
    }

    // 3. ยอดรวม
    cartTotalPrice.innerText = `THB ${totalPrice.toLocaleString()}`;
}

// เปิด/ปิด Sidebar
function toggleCart() {
    cartSidebar.classList.toggle('translate-x-full');
    cartOverlay.classList.toggle('hidden');
}

/* =========================================
   5. FUNCTIONS: LOCAL STORAGE (จำข้อมูล)
   ========================================= */

// บันทึกลงเครื่อง
function saveCart() {
    localStorage.setItem('homefit_cart', JSON.stringify(cart));
}

// โหลดจากเครื่อง (เรียกตอนเปิดเว็บ)
function loadCart() {
    const savedCart = localStorage.getItem('homefit_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI(); // อัปเดตหน้าจอให้ตรงกับข้อมูลที่โหลดมา
    }
}

/* =========================================
   6. FUNCTIONS: SEARCH & FILTER
   ========================================= */
searchInput.addEventListener('input', (e) => {
    const text = e.target.value.toLowerCase();
    displayProducts(products.filter(p => p.name.toLowerCase().includes(text)));
});

function filterCategory(category) {
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
    
    // เปลี่ยนสีปุ่ม
    const buttons = document.querySelectorAll('#category-filters button');
    buttons.forEach(btn => {
        if (btn.textContent.includes(category === 'all' ? 'ทั้งหมด' : category)) {
             btn.className = "px-5 py-2 rounded-full bg-brand-black text-white text-sm font-medium hover:bg-brand-yellow hover:text-brand-black transition active-category ring-2 ring-offset-2 ring-brand-black shadow-sm";
        } else {
             btn.className = "px-5 py-2 rounded-full bg-white text-gray-600 border border-gray-200 text-sm font-medium hover:bg-brand-yellow hover:text-brand-black transition shadow-sm";
        }
    });
}

function resetSearch() {
    searchInput.value = '';
    displayProducts(products);
}

/* =========================================
   7. FUNCTIONS: TOAST
   ========================================= */
let toastTimeout;
function showToast() {
    const toast = document.getElementById('toast');
    clearTimeout(toastTimeout);
    toast.classList.remove('translate-y-20', 'opacity-0');
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}

/* =========================================
   8. INITIALIZATION (เริ่มทำงาน)
   ========================================= */
displayProducts(products); // 1. โชว์สินค้า
loadCart();                // 2. โหลดข้อมูลตะกร้าเก่า (ถ้ามี)