const products = [
  {id:1,name:"Combo Sakura",category:"Combos",price:59.90,description:"16 peças variadas: sushi, sashimi e hot roll.",image:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700"},
  {id:2,name:"Sushi Salmão",category:"Sushi",price:32.90,description:"Deliciosos sushis de salmão preparados na hora.",image:"https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=700"},
  {id:3,name:"Temaki Filadélfia",category:"Temaki",price:29.90,description:"Salmão fresco, cream cheese e cebolinha.",image:"https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=700"},
  {id:4,name:"Hot Roll Especial",category:"Sushi",price:34.90,description:"Sushi empanado e crocante com molho especial.",image:"https://images.unsplash.com/photo-1553621042-f6e147245754?w=700"},
  {id:5,name:"Combo Família",category:"Combos",price:99.90,description:"30 peças para compartilhar com quem você ama.",image:"https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=700"},
  {id:6,name:"Sashimi Salmão",category:"Sushi",price:39.90,description:"Fatias de salmão fresco e selecionado.",image:"https://images.unsplash.com/photo-1534482421-64566f976cfa?w=700"},
  {id:7,name:"Yakisoba",category:"Quentes",price:36.90,description:"Macarrão oriental com legumes e molho especial.",image:"https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700"},
  {id:8,name:"Guioza",category:"Quentes",price:24.90,description:"Pastéis orientais recheados e douradinhos.",image:"https://images.unsplash.com/photo-1563245372-f21724e3856d?w=700"},
  {id:9,name:"Hot Philadelphia",category:"Sushi",price:31.90,description:"Salmão, cream cheese e cobertura crocante.",image:"https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=700"},
  {id:10,name:"Temaki Skin",category:"Temaki",price:27.90,description:"Alga crocante, arroz japonês e skin.",image:"https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=700"},
  {id:11,name:"Mochi Japonês",category:"Sobremesas",price:16.90,description:"Doce japonês macio e delicado.",image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700"},
  {id:12,name:"Dorayaki",category:"Sobremesas",price:18.90,description:"Doce japonês recheado e delicioso.",image:"https://images.unsplash.com/photo-1582716401301-b2407dc7563d?w=700"},
  {id:13,name:"Refrigerante",category:"Bebidas",price:7.00,description:"Lata gelada de refrigerante.",image:"https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=700"},
  {id:14,name:"Chá Gelado",category:"Bebidas",price:9.90,description:"Chá refrescante servido gelado.",image:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=700"},
  {id:15,name:"Combo Mini",category:"Combos",price:44.90,description:"10 peças selecionadas para matar sua vontade.",image:"https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=700"}
];

let cart = JSON.parse(localStorage.getItem("sakuraCart")) || [];
let favorites = JSON.parse(localStorage.getItem("sakuraFavorites")) || [];
let orders = JSON.parse(localStorage.getItem("sakuraOrders")) || [];
let selectedCategory = "Todos";
let coupon = "";
let currentProduct = null;

const $ = id => document.getElementById(id);

function money(value) {
  return value.toLocaleString("pt-BR", {style:"currency",currency:"BRL"});
}

function saveData() {
  localStorage.setItem("sakuraCart", JSON.stringify(cart));
  localStorage.setItem("sakuraFavorites", JSON.stringify(favorites));
  localStorage.setItem("sakuraOrders", JSON.stringify(orders));
}

function showPage(page) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  $(page).classList.add("active");

  window.scrollTo({top:0,behavior:"smooth"});

  if(page === "favoritos") renderFavorites();
  if(page === "pedidos") renderOrders();

  closePanels();
}

function renderProducts() {
  const search = $("search").value.toLowerCase();

  const filtered = products.filter(p => {
    const categoryMatch = selectedCategory === "Todos" || p.category === selectedCategory;
    const searchMatch = p.name.toLowerCase().includes(search) ||
      p.description.toLowerCase().includes(search);

    return categoryMatch && searchMatch;
  });

  $("productGrid").innerHTML = filtered.length
    ? filtered.map(productCard).join("")
    : `<div class="empty"><span>🍣</span><h3>Nenhum prato encontrado</h3><p>Tente outra busca ou categoria.</p></div>`;
}

function productCard(p) {
  const liked = favorites.includes(p.id);

  return `
    <article class="product-card">
      <div class="product-photo">
        <img class="product-image" src="${p.image}" alt="${p.name}">
        <button class="fav-btn" onclick="toggleFavorite(${p.id})">${liked ? "♥" : "♡"}</button>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="product-bottom">
          <span class="price">${money(p.price)}</span>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Adicionar</button>
        </div>
        <button class="details-link" onclick="openProduct(${p.id})" style="border:0;background:none;color:#c92743;font-size:11px;margin-top:12px;padding:0;">Ver detalhes</button>
      </div>
    </article>
  `;
}

function renderFavorites() {
  const items = products.filter(p => favorites.includes(p.id));

  $("favoritesGrid").innerHTML = items.length
    ? items.map(productCard).join("")
    : `<div class="empty"><span>♡</span><h3>Você ainda não tem favoritos</h3><p>Toque no coração dos seus pratos preferidos.</p><button class="btn-primary" onclick="showPage('inicio')">Explorar cardápio</button></div>`;
}

function toggleFavorite(id) {
  if(favorites.includes(id)) {
    favorites = favorites.filter(item => item !== id);
  } else {
    favorites.push(id);
  }

  saveData();
  renderProducts();

  if($("favoritos").classList.contains("active")) renderFavorites();
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if(existing) {
    existing.quantity++;
  } else {
    cart.push({...product,quantity:1});
  }

  saveData();
  updateCart();
  showToast("Produto adicionado ao carrinho!");
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if(!item) return;

  item.quantity += amount;

  if(item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveData();
  updateCart();
}

function updateCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity,0);

  $("cartCount").textContent = count;
  $("floatingCount").textContent = count;

  if(cart.length === 0) {
    $("cartItems").innerHTML = `<div class="empty"><span>🛒</span><h3>Seu carrinho está vazio</h3><p>Escolha seus pratos favoritos!</p></div>`;
  } else {
    $("cartItems").innerHTML = cart.map(item => `
      <div class="cart-row">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-row-info">
          <b>${item.name}</b>
          <small>${money(item.price)}</small>
        </div>
        <div class="quantity">
          <button onclick="changeQuantity(${item.id},-1)">−</button>
          <b>${item.quantity}</b>
          <button onclick="changeQuantity(${item.id},1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const subtotal = cart.reduce((sum,item) => sum + item.price * item.quantity,0);
  const delivery = cart.length ? 5 : 0;
  let discount = 0;

  if(coupon === "SAKURA10") discount = subtotal * .10;
  if(coupon === "SUSHI15") discount = subtotal * .15;

  $("subtotal").textContent = money(subtotal);
  $("delivery").textContent = money(delivery);
  $("discount").textContent = money(discount);
  $("total").textContent = money(subtotal + delivery - discount);
  $("checkoutTotal").textContent = money(subtotal + delivery - discount);
}

function applyCoupon() {
  const code = $("couponInput").value.trim().toUpperCase();

  if(code === "SAKURA10" || code === "SUSHI15") {
    coupon = code;
    $("couponMessage").textContent = "Cupom aplicado com sucesso! 🌸";
  } else {
    coupon = "";
    $("couponMessage").textContent = "Cupom inválido. Tente SAKURA10.";
  }

  updateCart();
}

function openCart() {
  $("overlay").classList.add("show");
  $("cartDrawer").classList.add("open");
}

function openCheckout() {
  if(cart.length === 0) {
    showToast("Adicione algum produto ao carrinho primeiro.");
    return;
  }

  $("cartDrawer").classList.remove("open");
  $("checkoutModal").classList.add("show");

  $("customerName").value = $("profileName").value;
  $("customerAddress").value = $("profileAddress").value;
}

function openProduct(id) {
  currentProduct = products.find(p => p.id === id);

  $("productModalTitle").textContent = currentProduct.name;

  $("productModalBody").innerHTML = `
    <img src="${currentProduct.image}" alt="${currentProduct.name}">
    <h2>${currentProduct.name}</h2>
    <p>${currentProduct.description}</p>
    <div class="product-bottom">
      <span class="price">${money(currentProduct.price)}</span>
      <button class="btn-primary" onclick="addToCart(${currentProduct.id});closePanels();">Adicionar ao carrinho</button>
    </div>
  `;

  $("overlay").classList.add("show");
  $("productModal").classList.add("show");
}

$("checkoutForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const subtotal = cart.reduce((sum,item) => sum + item.price * item.quantity,0);
  const delivery = 5;
  const discount = coupon === "SAKURA10" ? subtotal * .10 :
                   coupon === "SUSHI15" ? subtotal * .15 : 0;

  const order = {
    id: Date.now(),
    date: new Date().toLocaleString("pt-BR"),
    items: [...cart],
    total: subtotal + delivery - discount,
    address: $("customerAddress").value,
    name: $("customerName").value,
    payment: $("payment").value,
    status: "Pedido recebido"
  };

  orders.unshift(order);
  saveData();

  const payment = $("payment").value;

  $("checkoutModal").classList.remove("show");

  if(payment === "Pix") {
    $("pixModal").classList.add("show");
  } else {
    finishOrder();
  }
});

function finishOrder() {
  cart = [];
  coupon = "";
  saveData();
  updateCart();

  $("pixModal").classList.remove("show");
  $("checkoutModal").classList.remove("show");
  $("successModal").classList.add("show");
}

function renderOrders() {
  if(orders.length === 0) {
    $("ordersList").innerHTML = `
      <div class="empty">
        <span>📦</span>
        <h3>Você ainda não fez pedidos</h3>
        <p>Quando fizer seu primeiro pedido, ele aparecerá aqui.</p>
        <button class="btn-primary" onclick="showPage('inicio')">Ver cardápio</button>
      </div>`;
    return;
  }

  $("ordersList").innerHTML = orders.map(order => `
    <article class="order-card">
      <div class="order-head">
        <div><b>Pedido #${String(order.id).slice(-6)}</b><p style="font-size:11px;color:#8e817c">${order.date}</p></div>
        <span class="order-status">${order.status}</span>
      </div>
      <div class="fake-map">📍</div>
      <div class="order-steps">
        <span class="done">✓ Pedido recebido</span>
        <span>◉ Preparando</span>
        <span>🚴 A caminho</span>
        <span>✓ Entregue</span>
      </div>
      <p style="font-size:12px">Entrega em: ${order.address}</p>
      <p style="font-size:12px">Pagamento: ${order.payment}</p>
      <div class="total-line grand"><span>Total</span><b>${money(order.total)}</b></div>
      <details><summary>Ver itens do pedido</summary>
        ${order.items.map(item => `<p style="font-size:12px">${item.quantity}x ${item.name} — ${money(item.price * item.quantity)}</p>`).join("")}
      </details>
    </article>
  `).join("");
}

function openChat() {
  $("overlay").classList.add("show");
  $("chatModal").classList.add("show");
}

$("chatForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const message = $("chatInput").value.trim();
  if(!message) return;

  $("chatMessages").innerHTML += `<div class="chat-reply"><b>Você:</b> ${escapeHTML(message)}</div>`;
  $("chatMessages").innerHTML += `<div class="chat-reply"><b>Sakura:</b> Obrigado pela mensagem! Nossa equipe está à disposição para ajudar. 🌸</div>`;

  $("chatInput").value = "";
});

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#039;"
  })[char]);
}

$("profileForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const profile = {
    name: $("profileName").value,
    email: $("profileEmail").value,
    phone: $("profilePhone").value,
    address: $("profileAddress").value
  };

  localStorage.setItem("sakuraProfile", JSON.stringify(profile));
  $("profileMessage").textContent = "Informações salvas com sucesso! 🌸";
});

function loadProfile() {
  const profile = JSON.parse(localStorage.getItem("sakuraProfile") || "{}");

  $("profileName").value = profile.name || "";
  $("profileEmail").value = profile.email || "";
  $("profilePhone").value = profile.phone || "";
  $("profileAddress").value = profile.address || "";
}

function closePanels() {
  $("overlay").classList.remove("show");
  document.querySelectorAll(".modal").forEach(modal => modal.classList.remove("show"));
  $("cartDrawer").classList.remove("open");
}

function showToast(message) {
  const toast = document.createElement("div");

  toast.textContent = message;
  toast.style.cssText = `
    position:fixed;bottom:25px;left:50%;transform:translateX(-50%);
    background:#302522;color:white;padding:13px 20px;border-radius:25px;
    z-index:50;font-size:13px;box-shadow:0 5px 20px #0002;
  `;

  document.body.appendChild(toast);
  setTimeout(() => toast.remove(),2500);
}

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(b => b.classList.remove("active"));
    button.classList.add("active");

    selectedCategory = button.dataset.category;
    renderProducts();
  });
});

$("search").addEventListener("input", renderProducts);

$("overlay").addEventListener("click", closePanels);

document.addEventListener("keydown", event => {
  if(event.key === "Escape") closePanels();
});

renderProducts();
updateCart();
loadProfile();