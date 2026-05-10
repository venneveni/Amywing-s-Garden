/* ═══════════════════════════════════════════════════════════
   AMYWING'S GARDEN v2 — script.js
   Complete E-Commerce + Admin with Logo Upload
═══════════════════════════════════════════════════════════ */

/* ── KEYS ── */
const ADMIN_PASSWORD_KEY = 'ag_admin_password';
const PRODUCTS_KEY       = 'ag_products';
const SETTINGS_KEY       = 'ag_settings';
const CART_KEY           = 'ag_cart';
const WISHLIST_KEY       = 'ag_wishlist';
const LOGO_KEY           = 'ag_logo';          // stores base64 logo

const DEFAULT_PASSWORD = 'amywing2024';

const DEFAULT_SETTINGS = {
  logoText:     "Amywing's Garden",
  logoUrl:      '',
  tagline:      'Luxury blooms, delivered with love.',
  heroTitle:    "Where Every Bloom Tells a Story",
  heroSub:      'Discover luxury flower bouquets curated for every occasion — romantic anniversaries, joyful graduations, and heartfelt celebrations.',
  heroEyebrow:  'Est. 2024 · Hand-crafted with love',
  aboutTitle:   'Born from a Love of Flowers',
  aboutBody:    "Amywing's Garden was founded with a single dream — to share the quiet magic of fresh blooms with the world. Every bouquet is hand-crafted by our passionate florists using only the freshest, ethically-sourced flowers.",
  phone:        '+63 912 345 6789',
  gcash:        '0912 345 6789',
  email:        'hello@amywingsgarden.com',
  address:      'Davao City, Philippines',
};

const DEFAULT_PRODUCTS = [
  { id:'p1', name:'Scarlet Romance',       category:'Romantic',    price:1450, description:'A passionate arrangement of deep red roses and lush greenery — the classic symbol of love and devotion.',               rating:4.9, reviews:48, stock:12, image:'', emoji:'🌹', isNew:true  },
  { id:'p2', name:'Blushing Tulip Garden', category:'Tulips',      price:980,  description:'A soft dreamy bouquet of mixed-color tulips wrapped in romantic blush tissue — perfect for birthdays or just because.', rating:4.8, reviews:35, stock:8,  image:'', emoji:'🌷', isNew:false },
  { id:'p3', name:'Golden Sunshine',       category:'Sunflowers',  price:850,  description:'Bright cheerful sunflowers bursting with warmth and joy. A beautiful gift to lift anyone\'s spirits.',                  rating:4.7, reviews:29, stock:15, image:'', emoji:'🌻', isNew:false },
  { id:'p4', name:'Graduate\'s Pride',     category:'Graduation',  price:1200, description:'Celebrate achievements with this stunning mixed bouquet of lilies, roses, and white blooms.',                           rating:4.9, reviews:62, stock:6,  image:'', emoji:'🎓', isNew:true  },
  { id:'p5', name:'Pink Petal Dream',      category:'Roses',       price:1300, description:'An enchanting collection of soft pink roses, baby\'s breath, and eucalyptus — delicate and absolutely romantic.',       rating:5.0, reviews:71, stock:10, image:'', emoji:'🌸', isNew:false },
  { id:'p6', name:'Amywing Signature',     category:'Custom',      price:2200, description:'Our signature custom bouquet — designed just for you. Tell us your vision and we\'ll make it bloom.',                   rating:4.9, reviews:44, stock:5,  image:'', emoji:'💐', isNew:true  },
  { id:'p7', name:'Sunrise Bliss',         category:'Sunflowers',  price:760,  description:'A cheerful mix of sunflowers and orange marigolds bringing the warmth of sunrise to your doorstep.',                   rating:4.6, reviews:18, stock:20, image:'', emoji:'🌼', isNew:false },
  { id:'p8', name:'Velvet Romance Bundle', category:'Romantic',    price:1850, description:'Deep red and magenta roses paired with white orchids in our signature velvet wrap.',                                     rating:4.8, reviews:53, stock:0,  image:'', emoji:'🌺', isNew:false },
];

/* ── STATE ── */
let products  = [];
let settings  = {};
let cart      = [];
let wishlist  = [];
let logoData  = '';          // base64 or URL of current logo
let pendingLogoData = '';    // staged but not yet saved
let pendingProductImage = '';

let currentCategory  = 'All';
let currentSort      = 'default';
let searchQuery      = '';
let isAdminOpen      = false;
let editingProductId = null;

/* ── LOCALSTORAGE ── */
function lsGet(key, fallback) {
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback; }
  catch { return fallback; }
}
function lsSet(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch(e) {
    // quota exceeded (can happen with large base64 images)
    showToast('⚠ Storage full — try a smaller image.', 'error');
  }
}

/* ════════════════════════════════════════
   INIT
════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  runLoader();
  buildParticles();
  applySettings();
  applyLogo();
  renderProducts();
  updateBadges();
  initNav();
  initTheme();
  initSearch();
  initCategories();
  initCart();
  initWishlist();
  initCheckout();
  initContact();
  initAdminLogin();
  initAdminPanel();
  initReveal();
  initFab();
  initLogoUpload();
  initProductImageUpload();
});

/* ── LOAD DATA ── */
function loadData() {
  products = lsGet(PRODUCTS_KEY,  DEFAULT_PRODUCTS);
  settings = Object.assign({}, DEFAULT_SETTINGS, lsGet(SETTINGS_KEY, DEFAULT_SETTINGS));
  cart     = lsGet(CART_KEY,      []);
  wishlist = lsGet(WISHLIST_KEY,  []);
  logoData = lsGet(LOGO_KEY,      '');
}

/* ════════════════════════════════════════
   LOADER
════════════════════════════════════════ */
function runLoader() {
  const loader = document.getElementById('loader');
  const bar    = document.getElementById('loaderBar');
  let progress = 0;
  const iv = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      bar.style.width = '100%';
      clearInterval(iv);
      setTimeout(() => loader.classList.add('hidden'), 400);
    } else {
      bar.style.width = progress + '%';
    }
  }, 80);
}

/* ════════════════════════════════════════
   PARTICLES
════════════════════════════════════════ */
function buildParticles() {
  const c = document.getElementById('particles');
  const colors = ['#ffc1d9','#ff8fb3','#f7618c','#fde4f0','#ffe0ec'];
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const s = Math.random() * 8 + 4;
    p.style.cssText = `left:${Math.random()*100}%;width:${s}px;height:${s}px;background:${colors[Math.floor(Math.random()*colors.length)]};animation-duration:${Math.random()*15+10}s;animation-delay:${Math.random()*12}s;`;
    c.appendChild(p);
  }
}

/* ════════════════════════════════════════
   LOGO — apply to DOM
════════════════════════════════════════ */
function applyLogo() {
  const src = logoData || settings.logoUrl || '';

  // Navbar logo
  const navImg      = document.getElementById('logoImg');
  const navFallback = document.getElementById('logoFallback');
  const logoText    = document.getElementById('logoText');

  // Footer logo
  const footerImg      = document.getElementById('footerLogoImg');
  const footerFallback = document.getElementById('footerLogoFallback');

  if (src) {
    // Show image, hide fallback
    navImg.src        = src;
    navImg.style.display = 'block';
    navFallback.style.display = 'none';

    footerImg.src        = src;
    footerImg.style.display = 'block';
    footerFallback.style.display = 'none';
  } else {
    // Show fallback text
    navImg.style.display     = 'none';
    navFallback.style.display = 'flex';
    if (logoText) logoText.textContent = settings.logoText;

    footerImg.style.display        = 'none';
    footerFallback.style.display   = 'flex';
  }

  // Update admin logo preview
  updateLogoPreviewBox();
}

function updateLogoPreviewBox() {
  const src         = logoData || settings.logoUrl || '';
  const previewBox  = document.getElementById('logoPreviewBox');
  const previewImg  = document.getElementById('logoPreviewImg');
  const previewText = document.getElementById('logoPreviewFallback');
  if (!previewBox) return;

  if (src) {
    previewImg.src         = src;
    previewImg.style.display = 'block';
    previewText.style.display = 'none';
  } else {
    previewImg.style.display  = 'none';
    previewText.style.display = 'inline';
    previewText.textContent   = `🌸 ${settings.logoText}`;
  }
}

/* ════════════════════════════════════════
   LOGO UPLOAD (Admin Settings)
════════════════════════════════════════ */
function initLogoUpload() {
  const uploadBox    = document.getElementById('logoUploadBox');
  const fileInput    = document.getElementById('logoFileInput');
  const uploadInner  = document.getElementById('logoUploadInner');
  const uploadPreview= document.getElementById('logoUploadPreview');
  const actionsDiv   = document.getElementById('logoUploadActions');
  const saveBtn      = document.getElementById('saveLogoBtn');
  const cancelBtn    = document.getElementById('cancelLogoBtn');
  const removeBtn    = document.getElementById('removeLogoBtn');

  if (!uploadBox) return;

  // Click upload box → open file picker
  uploadBox.addEventListener('click', () => fileInput.click());

  // File selected
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      showToast('⚠ Image too large. Max 2MB.', 'error');
      fileInput.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      pendingLogoData = ev.target.result;       // base64 string
      uploadPreview.src          = pendingLogoData;
      uploadPreview.style.display= 'block';
      uploadInner.style.display  = 'none';
      actionsDiv.style.display   = 'flex';
    };
    reader.readAsDataURL(file);
  });

  // Drag & drop
  uploadBox.addEventListener('dragover',  (e) => { e.preventDefault(); uploadBox.style.borderColor = 'var(--pink-400)'; });
  uploadBox.addEventListener('dragleave', ()  => { uploadBox.style.borderColor = ''; });
  uploadBox.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadBox.style.borderColor = '';
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      fileInput.files = e.dataTransfer.files;
      fileInput.dispatchEvent(new Event('change'));
    }
  });

  // Save logo
  saveBtn.addEventListener('click', () => {
    if (!pendingLogoData) return;
    logoData = pendingLogoData;
    lsSet(LOGO_KEY, logoData);
    applyLogo();
    resetLogoUploadUI();
    showToast('✅ Logo saved successfully!', 'success');
  });

  // Cancel
  cancelBtn.addEventListener('click', () => {
    pendingLogoData = '';
    fileInput.value = '';
    resetLogoUploadUI();
  });

  // Remove logo
  removeBtn.addEventListener('click', () => {
    if (!confirm('Remove the current logo? The text logo will be shown instead.')) return;
    logoData = '';
    settings.logoUrl = '';
    lsSet(LOGO_KEY, '');
    lsSet(SETTINGS_KEY, settings);
    applyLogo();
    resetLogoUploadUI();
    showToast('🗑 Logo removed.', 'info');
  });
}

function resetLogoUploadUI() {
  const fileInput     = document.getElementById('logoFileInput');
  const uploadInner   = document.getElementById('logoUploadInner');
  const uploadPreview = document.getElementById('logoUploadPreview');
  const actionsDiv    = document.getElementById('logoUploadActions');
  if (fileInput)     fileInput.value = '';
  if (uploadPreview) { uploadPreview.src = ''; uploadPreview.style.display = 'none'; }
  if (uploadInner)   uploadInner.style.display = 'flex';
  if (actionsDiv)    actionsDiv.style.display  = 'none';
  pendingLogoData = '';
  updateLogoPreviewBox();
}

/* ════════════════════════════════════════
   PRODUCT IMAGE UPLOAD (Add Product)
════════════════════════════════════════ */
function initProductImageUpload() {
  const uploadBox    = document.getElementById('apImageUploadBox');
  const fileInput    = document.getElementById('ap-image-file');
  const uploadInner  = document.getElementById('apImageUploadInner');
  const preview      = document.getElementById('apImagePreview');
  const removeBtn    = document.getElementById('apRemoveImage');

  if (!uploadBox) return;

  uploadBox.addEventListener('click', (e) => {
    if (e.target === removeBtn || removeBtn.contains(e.target)) return;
    fileInput.click();
  });

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { showToast('⚠ Image too large. Max 2MB.', 'error'); return; }

    const reader = new FileReader();
    reader.onload = (ev) => {
      pendingProductImage       = ev.target.result;
      preview.src               = pendingProductImage;
      preview.style.display     = 'block';
      uploadInner.style.display = 'none';
      removeBtn.style.display   = 'inline-block';
    };
    reader.readAsDataURL(file);
  });

  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    pendingProductImage       = '';
    fileInput.value           = '';
    preview.src               = '';
    preview.style.display     = 'none';
    uploadInner.style.display = 'flex';
    removeBtn.style.display   = 'none';
  });
}

function resetProductImageUpload() {
  pendingProductImage = '';
  const fileInput  = document.getElementById('ap-image-file');
  const preview    = document.getElementById('apImagePreview');
  const inner      = document.getElementById('apImageUploadInner');
  const removeBtn  = document.getElementById('apRemoveImage');
  if (fileInput)  fileInput.value           = '';
  if (preview)  { preview.src = ''; preview.style.display = 'none'; }
  if (inner)      inner.style.display       = 'flex';
  if (removeBtn)  removeBtn.style.display   = 'none';
}

/* ════════════════════════════════════════
   APPLY SETTINGS TO DOM
════════════════════════════════════════ */
function applySettings() {
  const get = (id) => document.getElementById(id);

  const heroTitle   = get('heroTitle');
  const heroSub     = get('heroSubtitle');
  const heroEyebrow = get('heroEyebrow');
  if (heroTitle)   heroTitle.innerHTML  = settings.heroTitle.replace('Tells a Story', '<em>Tells a Story</em>');
  if (heroSub)     heroSub.textContent  = settings.heroSub;
  if (heroEyebrow) heroEyebrow.textContent = settings.heroEyebrow;

  const aboutTitle = get('aboutTitle');
  const aboutBody  = get('aboutBody');
  if (aboutTitle) aboutTitle.textContent = settings.aboutTitle;
  if (aboutBody)  aboutBody.textContent  = settings.aboutBody;

  const footerTagline = get('footerTagline');
  if (footerTagline) footerTagline.textContent = settings.tagline;

  const cPhone   = get('contactPhone');
  const cEmail   = get('contactEmail');
  const cAddress = get('contactAddress');
  if (cPhone)   cPhone.textContent   = settings.phone;
  if (cEmail)   cEmail.textContent   = settings.email;
  if (cAddress) cAddress.textContent = settings.address;

  const gcashNum = get('gcashNumber');
  if (gcashNum) gcashNum.textContent = settings.gcash;

  // Text logo
  const logoText = get('logoText');
  if (logoText) logoText.textContent = settings.logoText;
}

/* ════════════════════════════════════════
   NAVBAR
════════════════════════════════════════ */
function initNav() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
    highlightActiveLink();
  });

  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  document.querySelectorAll('.mobile-link').forEach(l => {
    l.addEventListener('click', () => { hamburger.classList.remove('open'); mobileMenu.classList.remove('open'); });
  });

  const adminTrigger = document.getElementById('adminTrigger');
  if (adminTrigger) adminTrigger.addEventListener('click', (e) => { e.preventDefault(); openAdminLogin(); });

  highlightActiveLink();
}

function highlightActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  let current    = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
}

/* ════════════════════════════════════════
   THEME
════════════════════════════════════════ */
function initTheme() {
  const saved = localStorage.getItem('ag_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  document.getElementById('themeToggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('ag_theme', next);
  });
}

/* ════════════════════════════════════════
   SEARCH
════════════════════════════════════════ */
function initSearch() {
  const toggleBtn = document.getElementById('searchToggleBtn');
  const dropdown  = document.getElementById('searchDropdown');
  const input     = document.getElementById('searchInput');
  const results   = document.getElementById('searchResults');

  toggleBtn.addEventListener('click', () => {
    dropdown.classList.toggle('open');
    if (dropdown.classList.contains('open')) input.focus();
  });
  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && e.target !== toggleBtn) dropdown.classList.remove('open');
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    searchQuery = q;
    if (!q) { results.innerHTML = ''; return; }

    const matches = products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    ).slice(0, 6);

    results.innerHTML = matches.length === 0
      ? '<div style="padding:.5rem;font-size:.8rem;color:var(--text-muted);">No results found.</div>'
      : matches.map(p => `
          <div class="search-result-item" data-id="${p.id}">
            <span style="font-size:1.2rem;">${p.emoji||'🌸'}</span>
            <div>
              <div style="font-weight:500;">${esc(p.name)}</div>
              <div style="font-size:.72rem;color:var(--text-muted);">₱${Number(p.price).toLocaleString()} · ${p.category}</div>
            </div>
          </div>`).join('');

    results.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        const p = products.find(pr => pr.id === item.dataset.id);
        if (p) { openProductModal(p); dropdown.classList.remove('open'); input.value = ''; }
      });
    });
  });
}

/* ════════════════════════════════════════
   CATEGORIES
════════════════════════════════════════ */
function initCategories() {
  document.querySelectorAll('.cat-card').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-card').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.dataset.cat;
      renderProducts();
      document.getElementById('products').scrollIntoView({ behavior:'smooth' });
    });
  });
}

/* ════════════════════════════════════════
   PRODUCTS
════════════════════════════════════════ */
function getFilteredProducts() {
  let list = [...products];
  if (currentCategory !== 'All') list = list.filter(p => p.category === currentCategory);
  if (searchQuery) list = list.filter(p =>
    p.name.toLowerCase().includes(searchQuery) ||
    p.category.toLowerCase().includes(searchQuery) ||
    p.description.toLowerCase().includes(searchQuery)
  );
  switch(currentSort) {
    case 'price-asc':  list.sort((a,b)=>a.price-b.price); break;
    case 'price-desc': list.sort((a,b)=>b.price-a.price); break;
    case 'rating':     list.sort((a,b)=>b.rating-a.rating); break;
    case 'name':       list.sort((a,b)=>a.name.localeCompare(b.name)); break;
  }
  return list;
}

function renderProducts() {
  const grid       = document.getElementById('productsGrid');
  const emptyState = document.getElementById('emptyState');
  const countEl    = document.getElementById('productCount');
  const list       = getFilteredProducts();

  if (list.length === 0) {
    grid.innerHTML = '';
    emptyState.style.display = 'block';
    if (countEl) countEl.textContent = '0 bouquets';
    return;
  }
  emptyState.style.display = 'none';
  if (countEl) countEl.textContent = `${list.length} bouquet${list.length!==1?'s':''}`;

  grid.innerHTML = list.map(p => buildProductCard(p)).join('');

  grid.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.06}s`;
    setTimeout(() => card.classList.add('visible'), 60 * i + 50);
  });

  grid.querySelectorAll('.card-buy').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = products.find(pr => pr.id === btn.closest('.product-card').dataset.id);
      if (p && p.stock > 0) openCheckoutDirect(p);
    });
  });
  grid.querySelectorAll('.card-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = products.find(pr => pr.id === btn.closest('.product-card').dataset.id);
      if (p && p.stock > 0) addToCart(p);
    });
  });
  grid.querySelectorAll('.card-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWishlist(btn.closest('.product-card').dataset.id, btn);
    });
  });
  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const p = products.find(pr => pr.id === card.dataset.id);
      if (p) openProductModal(p);
    });
  });
}

function buildProductCard(p) {
  const inWishlist = wishlist.includes(p.id);
  const oos = p.stock === 0;
  const imgHtml = p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" /><div class="card-img-emoji" style="display:none;">${p.emoji||'🌸'}</div>`
    : `<div class="card-img-emoji">${p.emoji||'🌸'}</div>`;

  const badge = oos ? '<div class="oos-badge">Out of Stock</div>' : p.isNew ? '<div class="new-badge">New ✨</div>' : '';
  const stockText = oos ? '<div class="card-stock low">⚠ Out of stock</div>'
    : p.stock <= 5 ? `<div class="card-stock low">Only ${p.stock} left!</div>`
    : `<div class="card-stock">${p.stock} in stock</div>`;

  return `
    <article class="product-card reveal" data-id="${p.id}" tabindex="0">
      <div class="card-img-wrap">
        ${imgHtml}${badge}
        <button class="card-wishlist${inWishlist?' active':''}" aria-label="Wishlist">${inWishlist?'❤️':'🤍'}</button>
      </div>
      <div class="card-body">
        <div class="card-category">${esc(p.category)}</div>
        <h3 class="card-name">${esc(p.name)}</h3>
        <p class="card-desc">${esc(p.description)}</p>
        <div class="card-meta">
          <div class="card-price">₱${Number(p.price).toLocaleString()}</div>
          <div class="card-rating"><span class="stars">${renderStars(p.rating)}</span><span class="rating-count">(${p.reviews})</span></div>
        </div>
        ${stockText}
        <div class="card-actions">
          <button class="card-buy${oos?' disabled':''}"${oos?' disabled':''}>${oos?'Out of Stock':'Buy Now 🌸'}</button>
          <button class="card-cart" aria-label="Add to cart"${oos?' disabled style="opacity:.5;pointer-events:none;"':''}>🛒</button>
        </div>
      </div>
    </article>`;
}

function renderStars(r) {
  const full  = Math.floor(r);
  const half  = r % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return '★'.repeat(full) + (half?'½':'') + '☆'.repeat(empty);
}

document.addEventListener('change', (e) => {
  if (e.target.id === 'sortSelect') { currentSort = e.target.value; renderProducts(); }
});

/* ════════════════════════════════════════
   PRODUCT DETAIL MODAL
════════════════════════════════════════ */
function openProductModal(p) {
  const overlay = document.getElementById('productOverlay');
  const inner   = document.getElementById('productModalInner');
  const inWL    = wishlist.includes(p.id);
  const oos     = p.stock === 0;
  const imgHtml = p.image
    ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" style="width:100%;height:100%;object-fit:cover;" onerror="this.parentElement.innerHTML='<span style=font-size:5rem>${p.emoji||'🌸'}</span>'" />`
    : `<span style="font-size:5rem;">${p.emoji||'🌸'}</span>`;

  inner.innerHTML = `
    <div class="pm-img">${imgHtml}</div>
    <div class="pm-info">
      <div class="pm-category">${esc(p.category)}</div>
      <h2 class="pm-name">${esc(p.name)}</h2>
      <div class="pm-rating"><span class="stars" style="font-size:1rem;">${renderStars(p.rating)}</span><span style="font-size:.85rem;color:var(--text-muted);">${p.rating} (${p.reviews} reviews)</span></div>
      <p class="pm-desc">${esc(p.description)}</p>
      <div class="pm-price">₱${Number(p.price).toLocaleString()}</div>
      <div class="pm-actions">
        ${oos
          ? '<button class="btn-primary" disabled style="opacity:.6;cursor:not-allowed;">Out of Stock</button>'
          : `<button class="btn-primary" id="pmBuyBtn">Buy Now 🌸</button>
             <button class="btn-ghost"   id="pmCartBtn">Add to Cart 🛒</button>`}
        <button class="btn-ghost" id="pmWishBtn">${inWL?'❤️ Wishlisted':'🤍 Add to Wishlist'}</button>
      </div>
    </div>`;

  overlay.classList.add('open');

  document.getElementById('pmBuyBtn')?.addEventListener('click',  () => { closeProductModal(); openCheckoutDirect(p); });
  document.getElementById('pmCartBtn')?.addEventListener('click', () => { addToCart(p); closeProductModal(); });
  document.getElementById('pmWishBtn')?.addEventListener('click', () => {
    toggleWishlist(p.id, null);
    document.getElementById('pmWishBtn').textContent = wishlist.includes(p.id) ? '❤️ Wishlisted' : '🤍 Add to Wishlist';
  });
}
function closeProductModal() { document.getElementById('productOverlay').classList.remove('open'); }
document.getElementById('productClose').addEventListener('click', closeProductModal);
document.getElementById('productOverlay').addEventListener('click', (e) => { if (e.target === e.currentTarget) closeProductModal(); });

/* ════════════════════════════════════════
   CART
════════════════════════════════════════ */
function initCart() {
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', closeCart);
  document.getElementById('checkoutBtn').addEventListener('click', () => { closeCart(); openCheckout(); });
  renderCart();
}
function openCart()  { document.getElementById('cartSidebar').classList.add('open'); document.getElementById('cartOverlay').classList.add('open'); }
function closeCart() { document.getElementById('cartSidebar').classList.remove('open'); document.getElementById('cartOverlay').classList.remove('open'); }

function addToCart(product) {
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    if (existing.qty < product.stock) existing.qty++;
    else { showToast('⚠ Maximum stock reached!', 'error'); return; }
  } else {
    cart.push({ id:product.id, qty:1 });
  }
  lsSet(CART_KEY, cart);
  updateBadges(); renderCart();
  showToast(`🌸 ${product.name} added to cart!`, 'success');
  const btn = document.getElementById('cartBtn');
  btn.classList.add('cart-bounce');
  setTimeout(() => btn.classList.remove('cart-bounce'), 600);
}

function removeFromCart(id) { cart = cart.filter(i => i.id !== id); lsSet(CART_KEY, cart); updateBadges(); renderCart(); }

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  const p    = products.find(pr => pr.id === id);
  if (!item || !p) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else if (item.qty > p.stock) { showToast('⚠ Not enough stock!','error'); item.qty = p.stock; }
  lsSet(CART_KEY, cart); updateBadges(); renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="empty-sidebar"><div class="empty-icon">🛒</div><p>Your cart is empty.<br/>Add some lovely bouquets!</p></div>`;
    totalEl.textContent = '₱0.00'; return;
  }
  let total = 0;
  itemsEl.innerHTML = cart.map(item => {
    const p = products.find(pr => pr.id === item.id);
    if (!p) return '';
    const sub = p.price * item.qty; total += sub;
    const imgHtml = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.parentElement.innerHTML='<span style=font-size:2rem>${p.emoji}</span>'" />` : `<span style="font-size:2rem;">${p.emoji||'🌸'}</span>`;
    return `
      <div class="cart-item">
        <div class="cart-item-img">${imgHtml}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${esc(p.name)}</div>
          <div class="cart-item-price">₱${sub.toLocaleString()}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" data-action="minus" data-id="${p.id}">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" data-action="plus"  data-id="${p.id}">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-id="${p.id}">✕</button>
      </div>`;
  }).join('');
  totalEl.textContent = `₱${total.toLocaleString()}`;
  itemsEl.querySelectorAll('.qty-btn').forEach(btn => btn.addEventListener('click', () => changeQty(btn.dataset.id, btn.dataset.action==='plus'?1:-1)));
  itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => btn.addEventListener('click', () => removeFromCart(btn.dataset.id)));
}

function getCartTotal() {
  return cart.reduce((s,i) => { const p=products.find(pr=>pr.id===i.id); return s+(p?p.price*i.qty:0); }, 0);
}

/* ════════════════════════════════════════
   WISHLIST
════════════════════════════════════════ */
function initWishlist() {
  document.getElementById('wishlistBtn').addEventListener('click', openWishlist);
  document.getElementById('wishlistClose').addEventListener('click', closeWishlist);
  document.getElementById('wishlistOverlay').addEventListener('click', closeWishlist);
  document.getElementById('footerWishlist')?.addEventListener('click', (e) => { e.preventDefault(); openWishlist(); });
  renderWishlist();
}
function openWishlist()  { document.getElementById('wishlistSidebar').classList.add('open'); document.getElementById('wishlistOverlay').classList.add('open'); }
function closeWishlist() { document.getElementById('wishlistSidebar').classList.remove('open'); document.getElementById('wishlistOverlay').classList.remove('open'); }

function toggleWishlist(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) { wishlist.push(id); showToast('❤️ Added to wishlist!','success'); }
  else            { wishlist.splice(idx,1); showToast('🤍 Removed from wishlist.','info'); }
  lsSet(WISHLIST_KEY, wishlist); updateBadges(); renderWishlist(); renderProducts();
  if (btn) { btn.textContent = wishlist.includes(id)?'❤️':'🤍'; btn.classList.toggle('active', wishlist.includes(id)); }
}

function renderWishlist() {
  const el = document.getElementById('wishlistItems');
  if (wishlist.length === 0) { el.innerHTML = `<div class="empty-sidebar"><div class="empty-icon">💕</div><p>Your wishlist is empty.</p></div>`; return; }
  el.innerHTML = wishlist.map(id => {
    const p = products.find(pr=>pr.id===id);
    if (!p) return '';
    const imgHtml = p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.parentElement.innerHTML='<span style=font-size:2rem>${p.emoji}</span>'" />` : `<span style="font-size:2rem;">${p.emoji||'🌸'}</span>`;
    return `
      <div class="cart-item">
        <div class="cart-item-img">${imgHtml}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${esc(p.name)}</div>
          <div class="cart-item-price">₱${Number(p.price).toLocaleString()}</div>
          <button class="btn-primary" style="margin-top:.4rem;padding:.4rem .8rem;font-size:.75rem;" data-wl-buy="${p.id}">Buy Now</button>
        </div>
        <button class="cart-item-remove" data-wl-id="${p.id}">✕</button>
      </div>`;
  }).join('');
  el.querySelectorAll('[data-wl-buy]').forEach(btn => btn.addEventListener('click', () => { const p=products.find(pr=>pr.id===btn.dataset.wlBuy); if(p){closeWishlist();openCheckoutDirect(p);} }));
  el.querySelectorAll('[data-wl-id]').forEach(btn => btn.addEventListener('click', () => toggleWishlist(btn.dataset.wlId, null)));
}

/* ════════════════════════════════════════
   CHECKOUT
════════════════════════════════════════ */
function initCheckout() {
  document.getElementById('checkoutClose').addEventListener('click', closeCheckout);
  document.getElementById('checkoutOverlay').addEventListener('click', (e) => { if (e.target===document.getElementById('checkoutOverlay')) closeCheckout(); });
  document.querySelectorAll('input[name="payment"]').forEach(r => {
    r.addEventListener('change', () => {
      document.getElementById('gcashInfo').style.display = r.value==='GCash'?'block':'none';
    });
  });
  document.getElementById('checkoutForm').addEventListener('submit', handleCheckoutSubmit);
}
function openCheckout() {
  if (cart.length===0) { showToast('🛒 Your cart is empty!','error'); return; }
  populateOrderSummary();
  document.getElementById('checkoutOverlay').classList.add('open');
}
function openCheckoutDirect(p) {
  if (!cart.find(i=>i.id===p.id)) cart.push({id:p.id,qty:1});
  lsSet(CART_KEY,cart); updateBadges(); renderCart();
  populateOrderSummary();
  const coOrder = document.getElementById('co-order');
  if (coOrder) coOrder.value = p.name;
  document.getElementById('checkoutOverlay').classList.add('open');
}
function closeCheckout() { document.getElementById('checkoutOverlay').classList.remove('open'); }

function populateOrderSummary() {
  const items = document.getElementById('summaryItems');
  const total = document.getElementById('summaryTotal');
  let t = 0, rows = '';
  cart.forEach(item => {
    const p = products.find(pr=>pr.id===item.id);
    if (!p) return;
    const sub = p.price*item.qty; t += sub;
    rows += `<div class="summary-item"><span>${esc(p.name)} × ${item.qty}</span><span>₱${sub.toLocaleString()}</span></div>`;
  });
  items.innerHTML = rows || '<div class="summary-item"><span style="color:var(--text-muted);">No items</span><span></span></div>';
  total.textContent = `₱${t.toLocaleString()}`;
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const name    = document.getElementById('co-name').value.trim();
  const address = document.getElementById('co-address').value.trim();
  const phone   = document.getElementById('co-phone').value.trim();
  const order   = document.getElementById('co-order').value.trim();
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const total   = getCartTotal();

  if (!name||!address||!phone) { showToast('⚠ Please fill all required fields.','error'); return; }

  const orderLines = cart.map(item => {
    const p = products.find(pr=>pr.id===item.id);
    return p ? `• ${p.name} × ${item.qty} = ₱${(p.price*item.qty).toLocaleString()}` : '';
  }).filter(Boolean).join('\n');

  const message = encodeURIComponent(
    `🌸 *New Order — Amywing's Garden* 🌸\n\n` +
    `👤 Name: ${name}\n📍 Address: ${address}\n📱 Contact: ${phone}\n💳 Payment: ${payment}\n\n` +
    `🛒 *Order:*\n${orderLines||order}\n\n💰 *Total: ₱${total.toLocaleString()}*\n\nThank you! 🌹`
  );

  const adminPhone = (settings.phone||'+63 912 345 6789').replace(/\D/g,'');
  closeCheckout();
  showToast('✅ Order placed! Contacting seller…','success');

  setTimeout(() => {
    const choice = confirm(`Total: ₱${total.toLocaleString()}\n\nOK → Messenger\nCancel → SMS`);
    window.open(choice ? `https://m.me/${adminPhone}` : `sms:${adminPhone}?body=${message}`, '_blank');
  }, 800);

  cart = []; lsSet(CART_KEY,cart); updateBadges(); renderCart();
  document.getElementById('checkoutForm').reset();
}

/* ════════════════════════════════════════
   CONTACT
════════════════════════════════════════ */
function initContact() {
  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("💌 Message sent! We'll reply soon.",'success');
    e.target.reset();
  });
}

/* ════════════════════════════════════════
   BADGES
════════════════════════════════════════ */
function updateBadges() {
  const ct = cart.reduce((s,i)=>s+i.qty,0);
  const wt = wishlist.length;
  const cb = document.getElementById('cartCount');
  const wb = document.getElementById('wishlistCount');
  cb.textContent = ct; wb.textContent = wt;
  [cb,wb].forEach(b => { b.classList.add('bump'); setTimeout(()=>b.classList.remove('bump'),400); });
}

/* ════════════════════════════════════════
   FAB
════════════════════════════════════════ */
function initFab() {
  document.getElementById('chatFab').addEventListener('click', () => {
    const ph = (settings.phone||'+63 912 345 6789').replace(/\D/g,'');
    window.open(`https://m.me/${ph}`, '_blank');
  });
}

/* ════════════════════════════════════════
   TOAST
════════════════════════════════════════ */
function showToast(message, type='info') {
  const icons = {success:'✅',error:'❌',info:'🌸'};
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]||'🌸'}</span>${esc(message)}`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('out'); setTimeout(()=>toast.remove(),400); }, 3200);
}

/* ════════════════════════════════════════
   SCROLL REVEAL
════════════════════════════════════════ */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold:0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ════════════════════════════════════════
   ADMIN LOGIN
════════════════════════════════════════ */
function initAdminLogin() {
  const input   = document.getElementById('adminPasswordInput');
  const errorEl = document.getElementById('adminLoginError');

  document.getElementById('adminLoginClose').addEventListener('click', closeAdminLogin);
  document.getElementById('adminLoginOverlay').addEventListener('click', (e) => { if(e.target===document.getElementById('adminLoginOverlay')) closeAdminLogin(); });
  document.getElementById('adminLoginBtn').addEventListener('click', attempt);
  input.addEventListener('keydown', (e) => { if(e.key==='Enter') attempt(); });

  function attempt() {
    const correct = lsGet(ADMIN_PASSWORD_KEY, DEFAULT_PASSWORD);
    if (input.value === correct) {
      closeAdminLogin(); openAdminPanel(); input.value=''; errorEl.style.display='none';
    } else {
      errorEl.style.display='block'; input.value=''; input.focus();
    }
  }
}
function openAdminLogin()  { document.getElementById('adminLoginOverlay').classList.add('open'); setTimeout(()=>document.getElementById('adminPasswordInput').focus(),300); }
function closeAdminLogin() { document.getElementById('adminLoginOverlay').classList.remove('open'); document.getElementById('adminLoginError').style.display='none'; document.getElementById('adminPasswordInput').value=''; }

/* ════════════════════════════════════════
   ADMIN PANEL
════════════════════════════════════════ */
function initAdminPanel() {
  document.querySelectorAll('.admin-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-nav-btn').forEach(b=>b.classList.remove('active'));
      document.querySelectorAll('.admin-tab').forEach(t=>t.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
      if (btn.dataset.tab==='products')  renderAdminProducts();
      if (btn.dataset.tab==='dashboard') { updateDashboard(); initBarChart(); }
      if (btn.dataset.tab==='settings')  populateSettings();
    });
  });

  document.getElementById('adminLogout').addEventListener('click', () => { closeAdminPanel(); showToast('👋 Logged out.','info'); });
  document.getElementById('adminProductForm').addEventListener('submit', handleProductSave);
  document.getElementById('cancelEditBtn').addEventListener('click', () => {
    editingProductId=null;
    document.getElementById('adminProductForm').reset();
    document.getElementById('editProductId').value='';
    document.getElementById('addProductTabTitle').textContent='Add New Product';
    document.getElementById('cancelEditBtn').style.display='none';
    resetProductImageUpload();
  });
  document.getElementById('saveSettingsBtn').addEventListener('click', saveSettings);
  document.getElementById('adminPanelOverlay').addEventListener('click', (e) => { if(e.target===document.getElementById('adminPanelOverlay')) closeAdminPanel(); });
}

function openAdminPanel() {
  const overlay = document.getElementById('adminPanelOverlay');
  overlay.style.display='flex';
  requestAnimationFrame(()=>overlay.classList.add('open'));
  updateDashboard(); populateSettings(); isAdminOpen=true;
}
function closeAdminPanel() {
  const overlay = document.getElementById('adminPanelOverlay');
  overlay.classList.remove('open');
  setTimeout(()=>{overlay.style.display='none';},400);
  isAdminOpen=false;
}

function updateDashboard() {
  document.getElementById('an-products').textContent = products.length;
  document.getElementById('an-wishlist').textContent = wishlist.length;
  document.getElementById('an-cart').textContent     = cart.reduce((s,i)=>s+i.qty,0);
  const avg = products.length ? (products.reduce((s,p)=>s+p.rating,0)/products.length).toFixed(1) : '–';
  document.getElementById('an-rating').textContent   = `${avg} ★`;
}

function initBarChart() {
  const chart = document.getElementById('barChart'); if (!chart) return;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const vals   = [24,38,31,52,44,63,58,75,69,82,71,90];
  const max    = Math.max(...vals);
  chart.innerHTML = months.map((m,i) =>
    `<div class="bar-col"><div class="bar" style="height:${(vals[i]/max*100).toFixed(0)}%;"></div><span class="bar-month">${m}</span></div>`
  ).join('');
}

function renderAdminProducts() {
  const list = document.getElementById('adminProductList');
  if (!products.length) { list.innerHTML='<p style="color:var(--text-muted);padding:1rem;">No products yet.</p>'; return; }
  list.innerHTML = products.map(p => `
    <div class="admin-product-item">
      <div class="ap-emoji">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}" style="width:100%;height:100%;object-fit:cover;" />`:p.emoji||'🌸'}</div>
      <div class="ap-info"><div class="ap-name">${esc(p.name)}</div><div class="ap-meta">${p.category} · Stock: ${p.stock} · ${p.rating}★</div></div>
      <div class="ap-price">₱${Number(p.price).toLocaleString()}</div>
      <div class="ap-actions">
        <button class="ap-edit-btn" data-id="${p.id}">✏ Edit</button>
        <button class="ap-del-btn"  data-id="${p.id}">🗑 Delete</button>
      </div>
    </div>`).join('');
  list.querySelectorAll('.ap-edit-btn').forEach(btn=>btn.addEventListener('click',()=>startEditProduct(btn.dataset.id)));
  list.querySelectorAll('.ap-del-btn').forEach(btn=>btn.addEventListener('click',()=>deleteProduct(btn.dataset.id)));
}

function handleProductSave(e) {
  e.preventDefault();
  const name     = document.getElementById('ap-name').value.trim();
  const category = document.getElementById('ap-category').value;
  const price    = parseFloat(document.getElementById('ap-price').value)||0;
  const stock    = parseInt(document.getElementById('ap-stock').value)||0;
  const rating   = parseFloat(document.getElementById('ap-rating').value)||4.5;
  const reviews  = parseInt(document.getElementById('ap-reviews').value)||0;
  const desc     = document.getElementById('ap-desc').value.trim();
  const imageUrl = document.getElementById('ap-image').value.trim();
  const emoji    = document.getElementById('ap-emoji').value.trim()||'🌸';
  // Use uploaded image (base64) if available, otherwise URL
  const image    = pendingProductImage || imageUrl;

  if (!name) { showToast('⚠ Enter a product name.','error'); return; }

  if (editingProductId) {
    const idx = products.findIndex(p=>p.id===editingProductId);
    if (idx!==-1) products[idx]={...products[idx],name,category,price,stock,rating,reviews,description:desc,image,emoji};
    showToast('✅ Product updated!','success');
    editingProductId=null;
    document.getElementById('editProductId').value='';
    document.getElementById('addProductTabTitle').textContent='Add New Product';
    document.getElementById('cancelEditBtn').style.display='none';
  } else {
    products.push({id:'p_'+Date.now(),name,category,price,stock,rating,reviews,description:desc,image,emoji,isNew:true});
    showToast('🌸 New bouquet added!','success');
  }

  lsSet(PRODUCTS_KEY,products);
  document.getElementById('adminProductForm').reset();
  resetProductImageUpload();
  renderProducts(); renderAdminProducts(); updateDashboard();
}

function startEditProduct(id) {
  const p = products.find(pr=>pr.id===id); if(!p) return;
  editingProductId=id;
  document.getElementById('editProductId').value=id;
  document.getElementById('ap-name').value     =p.name;
  document.getElementById('ap-category').value =p.category;
  document.getElementById('ap-price').value    =p.price;
  document.getElementById('ap-stock').value    =p.stock;
  document.getElementById('ap-rating').value   =p.rating;
  document.getElementById('ap-reviews').value  =p.reviews;
  document.getElementById('ap-desc').value     =p.description;
  document.getElementById('ap-image').value    =p.image||'';
  document.getElementById('ap-emoji').value    =p.emoji||'🌸';
  document.getElementById('addProductTabTitle').textContent='Edit Product';
  document.getElementById('cancelEditBtn').style.display='inline-flex';

  // If product has a base64/url image show it in upload preview
  if (p.image) {
    pendingProductImage='';
    const preview = document.getElementById('apImagePreview');
    const inner   = document.getElementById('apImageUploadInner');
    const remove  = document.getElementById('apRemoveImage');
    preview.src=p.image; preview.style.display='block'; inner.style.display='none'; if(remove) remove.style.display='inline-block';
  }

  document.querySelectorAll('.admin-nav-btn').forEach(b=>b.classList.remove('active'));
  document.querySelectorAll('.admin-tab').forEach(t=>t.classList.remove('active'));
  document.querySelector('[data-tab="addProduct"]').classList.add('active');
  document.getElementById('tab-addProduct').classList.add('active');
}

function deleteProduct(id) {
  if (!confirm('Delete this product? Cannot be undone.')) return;
  products  = products.filter(p=>p.id!==id);
  cart      = cart.filter(i=>i.id!==id);
  wishlist  = wishlist.filter(w=>w!==id);
  lsSet(PRODUCTS_KEY,products); lsSet(CART_KEY,cart); lsSet(WISHLIST_KEY,wishlist);
  updateBadges(); renderCart(); renderWishlist(); renderProducts(); renderAdminProducts(); updateDashboard();
  showToast('🗑 Product deleted.','info');
}

/* ── Settings ── */
function populateSettings() {
  document.getElementById('s-logoText').value    = settings.logoText||'';
  document.getElementById('s-logoUrl').value     = settings.logoUrl||'';
  document.getElementById('s-tagline').value     = settings.tagline||'';
  document.getElementById('s-heroEyebrow').value = settings.heroEyebrow||'';
  document.getElementById('s-heroTitle').value   = settings.heroTitle||'';
  document.getElementById('s-heroSub').value     = settings.heroSub||'';
  document.getElementById('s-aboutTitle').value  = settings.aboutTitle||'';
  document.getElementById('s-aboutBody').value   = settings.aboutBody||'';
  document.getElementById('s-phone').value       = settings.phone||'';
  document.getElementById('s-gcash').value       = settings.gcash||'';
  document.getElementById('s-email').value       = settings.email||'';
  document.getElementById('s-address').value     = settings.address||'';
  updateLogoPreviewBox();
}

function saveSettings() {
  settings.logoText    = document.getElementById('s-logoText').value.trim()    || settings.logoText;
  settings.logoUrl     = document.getElementById('s-logoUrl').value.trim();
  settings.tagline     = document.getElementById('s-tagline').value.trim()     || settings.tagline;
  settings.heroEyebrow = document.getElementById('s-heroEyebrow').value.trim() || settings.heroEyebrow;
  settings.heroTitle   = document.getElementById('s-heroTitle').value.trim()   || settings.heroTitle;
  settings.heroSub     = document.getElementById('s-heroSub').value.trim()     || settings.heroSub;
  settings.aboutTitle  = document.getElementById('s-aboutTitle').value.trim()  || settings.aboutTitle;
  settings.aboutBody   = document.getElementById('s-aboutBody').value.trim()   || settings.aboutBody;
  settings.phone       = document.getElementById('s-phone').value.trim()       || settings.phone;
  settings.gcash       = document.getElementById('s-gcash').value.trim()       || settings.gcash;
  settings.email       = document.getElementById('s-email').value.trim()       || settings.email;
  settings.address     = document.getElementById('s-address').value.trim()     || settings.address;

  // If a logo URL was entered and no base64 logo uploaded, use the URL
  if (settings.logoUrl && !logoData) { /* logoUrl takes effect via applyLogo */ }

  const newPw  = document.getElementById('s-newPassword').value;
  const confPw = document.getElementById('s-confirmPassword').value;
  if (newPw||confPw) {
    if (newPw!==confPw) { showToast('⚠ Passwords do not match!','error'); return; }
    if (newPw.length<6) { showToast('⚠ Password must be at least 6 characters.','error'); return; }
    lsSet(ADMIN_PASSWORD_KEY,newPw);
    document.getElementById('s-newPassword').value='';
    document.getElementById('s-confirmPassword').value='';
    showToast('🔐 Password updated!','success');
  }

  lsSet(SETTINGS_KEY,settings);
  applySettings();
  applyLogo();
  showToast('✅ Settings saved!','success');
}

/* ════════════════════════════════════════
   UTILITY
════════════════════════════════════════ */
function esc(str) {
  if (typeof str !== 'string') return String(str??'');
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}

/* ════════════════════════════════════════
   KEYBOARD SHORTCUTS
════════════════════════════════════════ */
document.addEventListener('keydown', (e) => {
  if (e.key==='Escape') { closeProductModal(); closeCheckout(); closeCart(); closeWishlist(); if(isAdminOpen) closeAdminPanel(); }
  if (e.ctrlKey&&e.shiftKey&&e.key==='A') { e.preventDefault(); openAdminLogin(); }
});