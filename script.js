const YOUR_TELEGRAM_USERNAME = "PaulHolliday";

const menuData = [
    { id: 1, img: "https://wikimedia.org", name: "Оливье классический с говядиной", category: "salads", weight: "1 кг", price: 1150, weight500: "500 г", price500: 620, emoji: "🥗", desc: "Отварная говядина, домашний майонез, свежий и маринованный огурчик, зелёный горошек, яйцо." },
    { id: 2, img: "https://wikimedia.org", name: "Сельдь под шубой", category: "salads", weight: "1 кг", price: 950, weight500: "500 г", price500: 520, emoji: "🐟", desc: "Слабосолёная сельдь, сладкая запечённая свёкла, морковь, картофель и нежная прослойка." },
    { id: 3, img: "https://wikimedia.org", name: "Мимоза нежная с горбушей", category: "salads", weight: "1 кг", price: 1050, weight500: "500 г", price500: 570, emoji: "🐠", desc: "Сочная горбуша, тёртый сыр, отварной картофель, морковь, яйцо и воздушная заправка." },
    { id: 4, img: "https://wikimedia.org", name: "Гранатовый браслет с курицей и орехом", category: "salads", weight: "1 кг", price: 1250, weight500: "500 г", price500: 670, emoji: "💎", desc: "Копчёная или запечённая курица, грецкий орех, сладкая свёкла, сыр и зёрна спелого граната." },
    { id: 5, img: "https://wikimedia.org", name: "Салат «Царский» с говяжьим языком", category: "salads", weight: "1 кг", price: 1590, weight500: "500 г", price500: 850, emoji: "👑", desc: "Нежный отварной говяжий язык, шампиньоны, сыр, свежий огурец, яйцо и фирменный соус." },
    { id: 6, img: "https://wikimedia.org", name: "Крабовый салат с кукурузой", category: "salads", weight: "1 кг", price: 890, weight500: "500 г", price500: 490, emoji: "🦀", desc: "Сочные крабовые палочки, сладкая кукуруза, свежий огурец, яйцо и лёгкая заправка." },
    { id: 7, img: "https://wikimedia.org", name: "Цезарь с курицей гриль", category: "salads", weight: "1 кг", price: 1350, weight500: "500 г", price500: 720, emoji: "🥬", desc: "Хрустящий айсберг, филе грудки на гриле, черри, пармезан, сухарики и фирменный соус отдельно." },
    { id: 8, img: "https://wikimedia.org", name: "Рулетики из баклажанов с орехом", category: "hot", weight: "12 шт (600 г)", price: 950, emoji: "🍆", desc: "Румяные слайсы баклажанов с творожным сыром, чесноком, грецким орехом и кинзой." },
    { id: 9, img: "https://wikimedia.org", name: "Тарталетки с красной рыбой и сыром", category: "hot", weight: "10 шт", price: 1290, emoji: "🍣", desc: "Хрустящие песочные тарталетки со сливочным творожным сыром, слабосолёным лососем и зеленью." },
    { id: 10, img: "https://wikimedia.org", name: "Жульен с курицей и грибами в тарталетках", category: "hot", weight: "10 шт", price: 1150, emoji: "🥧", desc: "Нежное куриное филе с жареными шампиньонами в сливочном соусе под румяной сырной корочкой." },
    { id: 11, img: "https://wikimedia.org", name: "Куриные рулетики с грибами и сыром", category: "hot", weight: "1 кг", price: 1490, emoji: "🍗", desc: "Запечённое куриное филе с ароматными шампиньонами и тянущимся сыром." },
    { id: 12, img: "https://wikimedia.org", name: "Сет «Семейный» (3–4 чел)", category: "sets", weight: "2.2 кг", price: 2490, emoji: "🎄", desc: "Оливье (500 г), Сельдь под шубой (500 г), Мимоза (500 г), Рулетики из баклажанов (12 шт) + приборы." },
    { id: 13, img: "https://wikimedia.org", name: "Сет «Корпоративный Мини» (6–8 чел)", category: "sets", weight: "3.5 кг", price: 3690, emoji: "🎉", desc: "Оливье (1 кг), Шуба (1 кг), Крабовый (500 г), Тарталетки с рыбой (10 шт), Баклажаны (12 шт) + приборы." },
    { id: 14, img: "https://wikimedia.org", name: "Сет «Новогодний Макси» (12–15 чел)", category: "sets", weight: "6.2 кг", price: 6490, emoji: "🥂", desc: "Оливье (1.5 кг), Шуба (1.5 кг), Цезарь (1 кг), Куриные рулетики (1 кг), Жульен (10 шт), Тарталетки (10 шт)." }
];

const selectedWeights = {}; function selectWeight(id, m) { selectedWeights[id] = String(m); const b = document.querySelector(".filter-btn.active"); renderMenu(b ? b.dataset.filter : "all"); }
let cart = JSON.parse(localStorage.getItem("ny_cart_2027") || "[]");
const menuGrid = document.getElementById("menuGrid");
const cartCount = document.getElementById("cartCount");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartOverlay = document.getElementById("cartOverlay");

function renderMenu(filter = "all") {
    menuGrid.innerHTML = "";
    const filtered = filter === "all" ? menuData : menuData.filter(item => item.category === filter);
    filtered.forEach(item => {
        const hasHalf = Boolean(item.weight500);
        const mode = String(selectedWeights[item.id] || "1000");
        const curW = (hasHalf && mode === "500") ? item.weight500 : item.weight;
        const curP = (hasHalf && mode === "500") ? item.price500 : item.price;
        const sw = hasHalf ? `<div class="weight-switch"><button type="button" class="w-btn ${mode==="500"?"active":""}" onclick="selectWeight(${item.id}, 500)">500 г</button><button type="button" class="w-btn ${mode==="1000"?"active":""}" onclick="selectWeight(${item.id}, 1000)">1 кг</button></div>` : "";
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `<div class="card-img">${item.img ? `<img src="${item.img}" alt="${item.emoji}" data-w="${curW}" loading="lazy" onerror="this.parentNode.innerHTML=this.alt + '<span class=card-weight>' + this.dataset.w + '</span>'">` : item.emoji}<span class="card-weight">${curW}</span></div><div class="card-body"><h3 class="card-title">${item.name}</h3><p class="card-desc">${item.desc}</p>${sw}<div class="card-bottom"><span class="card-price">${curP} ₽</span><button class="add-btn" onclick="addToCart(${item.id})">+ В корзину</button></div></div>`;
        menuGrid.appendChild(card);
    });
}

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderMenu(btn.dataset.filter);
    });
});

function scrollToMenuSets() {
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
    document.querySelector('[data-filter="sets"]').click();
}

function addToCart(id) {
    const product = menuData.find(p => p.id === id);
    const hasHalf = Boolean(product.weight500); const mode = selectedWeights[id] || '1000'; const w = (hasHalf && mode === '500') ? product.weight500 : product.weight; const p = (hasHalf && mode === '500') ? product.price500 : product.price; const existing = cart.find(item => item.id === id && item.weight === w);
    if (existing) existing.qty += 1;
    else cart.push({ ...product, weight: w, price: p, qty: 1 });
    updateCartUI();
}

function changeQty(id, w, delta) {
    const index = cart.findIndex(item => item.id === id && item.weight === w);
    if (index !== -1) {
        cart[index].qty += delta;
        if (cart[index].qty <= 0) cart.splice(index, 1);
    }
    updateCartUI();
}

function updateCartUI() {
    localStorage.setItem("ny_cart_2027", JSON.stringify(cart));
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartCount.textContent = totalCount;
    cartTotalEl.textContent = totalPrice + " ₽";
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="color: #cbd5e1; text-align: center; margin-top: 40px;">Корзина пока пуста. Добавьте блюда из меню!</p>`;
        return;
    }
    cartItemsContainer.innerHTML = "";
    cart.forEach(item => {
        const el = document.createElement("div");
        el.className = "cart-item";
        el.innerHTML = `<div class="cart-item-info"><h4>${item.name} (${item.weight})</h4><span>${item.price * item.qty} ₽ (${item.price} ₽ × ${item.qty})</span></div><div class="qty-controls"><button class="qty-btn" onclick="changeQty(${item.id}, '${item.weight}', -1)">−</button><span>${item.qty}</span><button class="qty-btn" onclick="changeQty(${item.id}, '${item.weight}', 1)">+</button></div>`;
        cartItemsContainer.appendChild(el);
    });
}

document.getElementById("openCartBtn").addEventListener("click", () => cartOverlay.classList.add("open"));
document.getElementById("closeCartBtn").addEventListener("click", () => cartOverlay.classList.remove("open"));
cartOverlay.addEventListener("click", (e) => { if (e.target === cartOverlay) cartOverlay.classList.remove("open"); });

document.getElementById("orderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) { alert("Сначала добавьте хотя бы одно блюдо в корзину!"); return; }
    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const date = document.getElementById("deliveryDate").value;
    const address = document.getElementById("clientAddress").value.trim();
    const comment = document.getElementById("clientComment").value.trim();
    let orderText = `🐐 НОВЫЙ ЗАКАЗ НА 2027 ГОД!\n\n👤 Имя: ${name}\n📞 Телефон: ${phone}\n📅 Дата: ${date}\n📍 Адрес: ${address}\n`;
    if (comment) orderText += `💬 Комментарий: ${comment}\n`;
    orderText += `\n🛒 Состав заказа:\n`;
    let total = 0;
    cart.forEach((item, i) => {
        const sum = item.price * item.qty;
        total += sum;
        orderText += `${i + 1}. ${item.name} (${item.weight}) × ${item.qty} = ${sum} ₽\n`;
    });
    orderText += `\n💰 ИТОГО: ${total} ₽`;
    const sl = String.fromCharCode(47);
    window.location.href = "https:" + sl + sl + "t.me" + sl + YOUR_TELEGRAM_USERNAME + "?text=" + encodeURIComponent(orderText);
});

const canvas = document.getElementById("snowCanvas");
const ctx = canvas.getContext("2d");
let w = canvas.width = window.innerWidth, h = canvas.height = window.innerHeight;
window.addEventListener("resize", () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; });
const snowflakes = Array.from({ length: 85 }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 3 + 1.2, speedY: Math.random() * 1.4 + 0.6, speedX: Math.random() * 0.8 - 0.4 }));
function animateSnow() {
    ctx.clearRect(0, 0, w, h); ctx.fillStyle = "rgba(255, 255, 255, 0.78)"; ctx.beginPath();
    snowflakes.forEach(s => { ctx.moveTo(s.x, s.y); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); s.y += s.speedY; s.x += s.speedX + Math.sin(s.y * 0.015) * 0.3; if (s.y > h) { s.y = -5; s.x = Math.random() * w; } if (s.x > w) s.x = 0; if (s.x < 0) s.x = w; });
    ctx.fill(); requestAnimationFrame(animateSnow);
}
animateSnow(); renderMenu(); updateCartUI();
