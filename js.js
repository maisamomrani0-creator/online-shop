const SAMPLE_PRODUCTS_KEY = 'mahak_products_v1';
const CART_KEY = 'mahak_cart_v1';

const SAMPLE_PRODUCTS = [
  { id: "p1", title: "جعبه هدیهٔ گل‌دار", price: 800, img: "https://images.unsplash.com/photo-1519974719765-e6559eac2575?q=80&w=800&auto=format&fit=crop", type: ["women", "occasions"], desc: "بسته‌بندی شیک با گل‌های مصنوعی" },
  { id: "p2", title: "ساعت چرم مردانه", price: 500, img: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?q=80&w=800&auto=format&fit=crop", type: ["men", "best"], desc: "ساعتی با بند چرم و طراحی مینیمال" },
  { id: "p3", title: "ماگ با چاپ اختصاصی", price: 50, img: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?q=80&w=800&auto=format&fit=crop", type: ["budget", "best"], desc: "ماگ سفارشی برای روزهای خاص" },
  { id: "p4", title: "ست عطر جیبی", price: 300, img: "https://images.unsplash.com/photo-1543349684-7d7d1e8f7f3d?q=80&w=800&auto=format&fit=crop", type: ["women", "occasions"], desc: "رایحهٔ ملایم و مناسب هدیه" },
  { id: "p5", title: "کادو لاکچری", price: 1500, img: "https://images.unsplash.com/photo-1518444020726-71629b48a6a6?q=80&w=800&auto=format&fit=crop", type: ["best", "occasions"], desc: "کادوئی پرزرق و برق برای لحظات ویژه" },
  { id: "p6", title: "گردنبند مینیمال", price: 3000, img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800&auto=format&fit=crop", type: ["women", "best"], desc: "طراحی ساده برای استفاده روزمره" }
];

function currency(n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ' افغانی'; }
function loadProducts() {
  try {
    const raw = localStorage.getItem(SAMPLE_PRODUCTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  localStorage.setItem(SAMPLE_PRODUCTS_KEY, JSON.stringify(SAMPLE_PRODUCTS));
  return SAMPLE_PRODUCTS;
}
function saveProducts(list) {
  localStorage.setItem(SAMPLE_PRODUCTS_KEY, JSON.stringify(list));
}

function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) { return {}; }
}
function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function clearCart() { localStorage.removeItem(CART_KEY); }

/*  کارت‌ها    */
function renderHomeGrids() {

  function renderHomeGrids() {
    const products = loadProducts();
  
    const occ = products.filter(p => p.type.includes('occasions')).slice(0, 3);
    const best = products.filter(p => p.type.includes('best')).slice(0, 3);
    const men = products.filter(p => p.type.includes('men')).slice(0, 3);
    const women = products.filter(p => p.type.includes('women')).slice(0, 3);
    const plants = products.filter(p => p.type.includes('plants')).slice(0, 3);
    const romantic = products.filter(p => p.type.includes('romantic')).slice(0, 3);
  
    const occEl = document.getElementById('occasionsGrid');
    const bestEl = document.getElementById('bestGrid');
    const menEl = document.getElementById('menGrid');
    const womenEl = document.getElementById('womenGrid');
    const plantsEl = document.getElementById('plantsGrid');
    const romanticEl = document.getElementById('romanticGrid');
  
    if (occEl) occEl.innerHTML = occ.map(cardHTML).join('');
    if (bestEl) bestEl.innerHTML = best.map(cardHTML).join('');
    if (menEl) menEl.innerHTML = men.map(cardHTML).join('');
    if (womenEl) womenEl.innerHTML = women.map(cardHTML).join('');
    if (plantsEl) plantsEl.innerHTML = plants.map(cardHTML).join('');
    if (romanticEl) romanticEl.innerHTML = romantic.map(cardHTML).join('');
  
    attachCardListeners();
  }
  
  function renderHomeGrids() {
    const products = loadProducts();
  
    const occ = products.filter(p => p.type.includes('occasions')).slice(0, 3);
    const best = products.filter(p => p.type.includes('best')).slice(0, 3);
    const men = products.filter(p => p.type.includes('men')).slice(0, 3);
    const women = products.filter(p => p.type.includes('women')).slice(0, 3);
  
    const occEl = document.getElementById('occasionsGrid');
    const bestEl = document.getElementById('bestGrid');
    const menEl = document.getElementById('menGrid');
    const womenEl = document.getElementById('womenGrid');
  
    if (occEl) occEl.innerHTML = occ.map(cardHTML).join('');
    if (bestEl) bestEl.innerHTML = best.map(cardHTML).join('');
    if (menEl) menEl.innerHTML = men.map(cardHTML).join('');
    if (womenEl) womenEl.innerHTML = women.map(cardHTML).join('');
  
    attachCardListeners();
  }
  
  const products = loadProducts();
  const occ = products.filter(p => p.type.includes('occasions')).slice(0, 3);
  const best = products.filter(p => p.type.includes('best')).slice(0, 3);

  const occEl = document.getElementById('occasionsGrid');
  const bestEl = document.getElementById('bestGrid');

  if (occEl) occEl.innerHTML = occ.map(cardHTML).join('');
  if (bestEl) bestEl.innerHTML = best.map(cardHTML).join('');
  attachCardListeners();
}

function cardHTML(p) {
  return `
    <article class="card">
      <img src="${p.img}" alt="${p.title}" />
      <h4>${p.title}</h4>
      <div class="muted">${p.desc}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
        <div class="price">${currency(p.price)}</div>
        <div>
          <a class="btn" href="product.html?id=${p.id}">مشاهده</a>
          <button class="btn ghost add-now" data-id="${p.id}">افزودن</button>
        </div>
      </div>
    </article>
  `;
}

function attachCardListeners() {
  document.querySelectorAll('.add-now').forEach(btn => {
    btn.addEventListener('mousedown', () => {
      addToCart(btn.dataset.id, 1);
      syncCartBadge();
      alert('کالا به سبد اضافه شد');
    });
  });
}

function renderCategoryProducts(type) {
  const products = loadProducts();
  let filtered = products;
  if (type && type !== 'all') {
    filtered = products.filter(p => p.type.includes(type));
  }
  const container = document.getElementById('categoryProducts');
  if (!container) return;
  container.innerHTML = filtered.map(cardHTML).join('');
  attachCardListeners();
}

function renderProductDetail(id) {
  const products = loadProducts();
  const p = products.find(x => x.id === id) || products[0];
  document.getElementById('prodImg').src = p.img;
  document.getElementById('prodTitle').textContent = p.title;
  document.getElementById('prodDesc').textContent = p.desc;
  document.getElementById('prodPrice').textContent = currency(p.price);
  document.getElementById('addToCartBtn').addEventListener('mousedown', () => {
    const qty = Math.max(1, parseInt(document.getElementById('qty').value || 1));
    addToCart(p.id, qty);
    syncCartBadge();
    alert('محصول به سبد اضافه شد');
  });
  // related
  const rel = document.getElementById('relatedGrid');
  if (rel) {
    const related = products.filter(x => x.id !== p.id).slice(0, 4);
    rel.innerHTML = related.map(cardHTML).join('');
    attachCardListeners();
  }
}

function addToCart(id, qty = 1) {
  const products = loadProducts();
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  const cart = getCart();
  if (cart[id]) cart[id].qty += qty;
  else cart[id] = { product: prod, qty: qty };
  saveCart(cart);
}
function renderCartPage() {
  const cart = getCart();
  const container = document.getElementById('cartItemsList');
  if (!container) return;
  const items = Object.values(cart);
  if (items.length === 0) {
    container.innerHTML = '<div class="muted">سبد خرید شما خالی است.</div>';
    document.getElementById('cartSum').textContent = currency(0);
    return;
  }
  container.innerHTML = items.map(it => {
    return `<div class="cart-item">
      <img src="${it.product.img}" alt="${it.product.title}">
      <div style="flex:1">
        <h4>${it.product.title}</h4>
        <div class="muted">${currency(it.product.price)} × ${it.qty}</div>
      </div>
      <div style="text-align:left">
        <button class="btn ghost cart-minus" data-id="${it.product.id}">−</button>
        <button class="btn ghost cart-plus" data-id="${it.product.id}">+</button>
        <button class="btn ghost cart-remove" data-id="${it.product.id}">حذف</button>
      </div>
    </div>`;
  }).join('');
  document.querySelectorAll('.cart-plus').forEach(b => b.addEventListener('click', e => { changeQty(e.target.dataset.id, 1); renderCartPage(); syncCartBadge(); }));
  document.querySelectorAll('.cart-minus').forEach(b => b.addEventListener('click', e => { changeQty(e.target.dataset.id, -1); renderCartPage(); syncCartBadge(); }));
  document.querySelectorAll('.cart-remove').forEach(b => b.addEventListener('click', e => { removeFromCart(e.target.dataset.id); renderCartPage(); syncCartBadge(); }));
  document.getElementById('cartSum').textContent = currency(calcTotal());
}
function changeQty(id, delta) {
  const cart = getCart();
  if (!cart[id]) return;
  cart[id].qty += delta;
  if (cart[id].qty <= 0) delete cart[id];
  saveCart(cart);
}
function removeFromCart(id) { const cart = getCart(); delete cart[id]; saveCart(cart); }
function calcTotal() { const cart = getCart(); return Object.values(cart).reduce((s, it) => s + it.product.price * it.qty, 0); }

function renderCheckoutSummary() {
  const container = document.getElementById('checkoutItems');
  const totalEl = document.getElementById('checkoutTotal');
  if (!container) return;
  const cart = getCart();
  const items = Object.values(cart);
  if (items.length === 0) { container.innerHTML = '<div class="muted">سبد خرید خالی است.</div>'; totalEl.textContent = currency(0); return; }
  container.innerHTML = items.map(it => `<div style="display:flex;justify-content:space-between;margin-bottom:6px"><div>${it.product.title} × ${it.qty}</div><div>${currency(it.product.price * it.qty)}</div></div>`).join('');
  totalEl.textContent = currency(calcTotal());
}

/* صفحه admin: مدیریت محصولات در localStorage */
function initAdmin() {

  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
  
    const types = fd.getAll('type');
    
    const newP = { 
      id: fd.get('id'),
      title: fd.get('title'),
      price: Number(fd.get('price')),
      img: fd.get('img') || '',
      desc: fd.get('desc') || '',
      type: types.length > 0 ? types : ['other']  // اگر انتخاب نکرده بود، نوع other
    };
  
    let products = loadProducts().filter(p => p.id !== newP.id);
    products.unshift(newP);
    saveProducts(products);
    form.reset();
    refreshList();
    alert('ذخیره شد');
  });
  


  const form = document.getElementById('productForm');
  const listEl = document.getElementById('adminProducts');
  if (!form) return;
  function refreshList() {
    const products = loadProducts();
    listEl.innerHTML = products.map(p => `<div style="padding:8px;border-bottom:1px solid #eee;display:flex;justify-content:space-between;align-items:center">
      <div><strong>${p.title}</strong><div class="muted">${p.id} • ${currency(p.price)}</div></div>
      <div>
        <button class="btn ghost admin-edit" data-id="${p.id}">ویرایش</button>
        <button class="btn ghost admin-delete" data-id="${p.id}">حذف</button>
      </div>
    </div>`).join('');
    document.querySelectorAll('.admin-delete').forEach(b => b.addEventListener('click', e => {
      const id = e.target.dataset.id;
      const products = loadProducts().filter(p => p.id !== id);
      saveProducts(products); refreshList(); alert('حذف شد');
    }));
    document.querySelectorAll('.admin-edit').forEach(b => b.addEventListener('click', e => {
      const id = e.target.dataset.id;
      const p = loadProducts().find(x => x.id === id);
      const f = form;
      f.id.value = p.id; f.title.value = p.title; f.price.value = p.price; f.img.value = p.img; f.desc.value = p.desc;
    }));
  }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    const newP = { id: fd.get('id'), title: fd.get('title'), price: Number(fd.get('price')), img: fd.get('img') || '', desc: fd.get('desc') || '', type: ['best'] };
    let products = loadProducts().filter(p => p.id !== newP.id);
    products.unshift(newP);
    saveProducts(products);
    form.reset();
    refreshList();
    alert('ذخیره شد');
  });
  document.getElementById('resetProducts').addEventListener('mousedown', () => {
    if (confirm('پاک کردن و بازگردانی نمونه‌ها؟')) { localStorage.removeItem(SAMPLE_PRODUCTS_KEY); loadProducts(); refreshList(); }
  });
  refreshList();
}

function getProductById(id) {
  return loadProducts().find(p => p.id === id);
}

function syncCartBadge() {
  const all = document.querySelectorAll('#topCartCount, #catTopCartCount, #prodTopCartCount, #cartPageTop, #checkoutTop');
  const cart = getCart();
  const count = Object.values(cart).reduce((s, it) => s + it.qty, 0);
  all.forEach(el => { if (el) el.textContent = count; });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('occasionsGrid')) renderHomeGrids();

  const gs = document.getElementById('globalSearch');
  if (gs) {
    document.getElementById('searchBtn').addEventListener('click', () => {
      const q = gs.value.trim();
      if (!q) return alert('کلمه جستجو را وارد کنید');
      location.href = `category.html?q=${encodeURIComponent(q)}`;
    });
  }

  syncCartBadge();

  const params = new URLSearchParams(location.search);
  if (params.get('q')) {
    const q = params.get('q').toLowerCase();
    const products = loadProducts().filter(p => (p.title + ' ' + p.desc).toLowerCase().includes(q));
    const container = document.getElementById('categoryProducts');
    if  (container) container.innerHTML = products.map(cardHTML).join(''), attachCardListeners();
  }

});
