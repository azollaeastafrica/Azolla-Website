/* Azolla East Africa – App JS */
const CURRENCY = "KSh ";
let WHATSAPP_NO = "254700123456"; // will be overridden by settings if set
const DEFAULT_ADMIN_PASSWORD = "azolla2025";

// Seed products (you can edit from the Admin dashboard)
const seedProducts = [
  {id:"p001", name:"Fresh Azolla Starter Culture (1 kg)", price:1200, tag:"Starter", img:"https://source.unsplash.com/800x600/?azolla,fresh", desc:"Healthy, fast-growing starter culture to seed your pond. Delivered in breathable packs."},
  {id:"p002", name:"Dried Azolla Meal (1 kg)", price:700, tag:"Feed", img:"https://source.unsplash.com/800x600/?dried,herb", desc:"Sun-dried Azolla for ration mixing. Great for poultry, pigs & rabbits."},
  {id:"p003", name:"Azolla Pellet Feed (25 kg)", price:4500, tag:"Feed", img:"https://source.unsplash.com/800x600/?pellets,feed", desc:"Protein-rich pelletized Azolla blend for easy storage and feeding."},
  {id:"p004", name:"Azolla Growing Kit (1 m² pond)", price:7500, tag:"Kit", img:"https://source.unsplash.com/800x600/?garden,kit", desc:"All-in-one starter kit: liner, nutrients, scoop net, guide and starter culture."},
  {id:"p005", name:"HDPE Pond Liner 6×4 m", price:8000, tag:"Liner", img:"https://source.unsplash.com/800x600/?pond,liner", desc:"Durable UV-stabilized HDPE liner – ideal for backyard Azolla ponds."},
  {id:"p006", name:"Bio-slurry Fertility Booster (5 L)", price:1800, tag:"Input", img:"https://source.unsplash.com/800x600/?fertilizer,organic", desc:"Organic nutrient solution to kickstart Azolla growth and maintain vigor."},
  {id:"p007", name:"Starter Pack + Onboarding Training", price:3500, tag:"Training", img:"https://source.unsplash.com/800x600/?training,farm", desc:"Remote onboarding via WhatsApp/phone plus starter culture included."},
  {id:"p008", name:"pH Test Strips (100)", price:1000, tag:"Tool", img:"https://source.unsplash.com/800x600/?ph,lab", desc:"Quick check pH range for healthy Azolla. 100 strips per pack."},
  {id:"p009", name:"Duckweed & Azolla Combo (1 kg each)", price:2000, tag:"Starter", img:"https://source.unsplash.com/800x600/?duckweed,pond", desc:"Boost protein diversity with a combo of Azolla and duckweed cultures."},
  {id:"p010", name:"Calcium Carbonate (1 kg)", price:500, tag:"Input", img:"https://source.unsplash.com/800x600/?lime,powder", desc:"Buffer water pH and maintain stable conditions for Azolla growth."},
  {id:"p011", name:"Water Dechlorinator (250 mL)", price:600, tag:"Input", img:"https://source.unsplash.com/800x600/?water,drop", desc:"Neutralizes chlorine for safe Azolla ponds when using tap water."},
  {id:"p012", name:"Shade Net 50% (3×6 m)", price:2800, tag:"Shade", img:"https://source.unsplash.com/800x600/?shade,net", desc:"Protects your pond from harsh sun to keep Azolla thriving."},
  {id:"p013", name:"Aeration Air Pump (15 W)", price:3200, tag:"Aeration", img:"https://source.unsplash.com/800x600/?air,pump", desc:"Low-power aerator for improved dissolved oxygen and health."},
  {id:"p014", name:"Solar Aerator Kit", price:12500, tag:"Solar", img:"https://source.unsplash.com/800x600/?solar,pump", desc:"Off-grid aeration kit with solar panel, controller and air stone."},
  {id:"p015", name:"Azolla Drying Rack (1×2 m)", price:3000, tag:"Tool", img:"https://source.unsplash.com/800x600/?drying,rack", desc:"Mesh rack for hygienic sun-drying of Azolla flakes."},
  {id:"p016", name:"Harvesting Scoop Net", price:850, tag:"Tool", img:"https://source.unsplash.com/800x600/?net,harvest", desc:"Wide-mouth net designed for quick Azolla harvesting."},
  {id:"p017", name:"Azolla Guide Book (PDF)", price:300, tag:"Guide", img:"https://source.unsplash.com/800x600/?ebook,guide", desc:"Step-by-step setup, care, troubleshooting and feed rations."},
  {id:"p018", name:"On-site Training (per visit)", price:5000, tag:"Training", img:"https://source.unsplash.com/800x600/?farmer,training", desc:"We visit your farm in-region to train your team and optimize ponds."},
  {id:"p019", name:"Farm Setup Package (5 m²)", price:18000, tag:"Service", img:"https://source.unsplash.com/800x600/?installation,pond", desc:"Turn-key installation with liner, starter culture and first harvest plan."},
  {id:"p020", name:"Organic Fish Feed Mix (10 kg)", price:2700, tag:"Feed", img:"https://source.unsplash.com/800x600/?fish,feed", desc:"Azolla-enriched feed mix formulated for tilapia and catfish."},
  {id:"p021", name:"Water Thermometer", price:350, tag:"Tool", img:"https://source.unsplash.com/800x600/?thermometer,water", desc:"Check optimal temperature range to keep growth steady."},
  {id:"p022", name:"EC/TDS Meter", price:2200, tag:"Tool", img:"https://source.unsplash.com/800x600/?tds,meter", desc:"Monitor nutrients and water quality for consistent yields."},
  {id:"p023", name:"Bulk Starter Culture (10 kg)", price:10000, tag:"Starter", img:"https://source.unsplash.com/800x600/?azolla,bulk", desc:"Perfect for large ponds and rapid scale-up."},
  {id:"p024", name:"Biosecurity Kit (boots + sanitizer)", price:2400, tag:"Safety", img:"https://source.unsplash.com/800x600/?biosecurity,boots", desc:"Protect ponds from contamination during routine work."},
  {id:"p025", name:"Azolla Briquettes (10 kg)", price:1900, tag:"Soil", img:"https://source.unsplash.com/800x600/?compost,soil", desc:"Slow-release soil amendment made from compressed Azolla."},
  {id:"p026", name:"Azolla Compost (50 kg)", price:3000, tag:"Soil", img:"https://source.unsplash.com/800x600/?compost,organic", desc:"Rich organic compost to boost garden beds and nurseries."},
  {id:"p027", name:"Micronutrient Premix (1 kg)", price:1300, tag:"Input", img:"https://source.unsplash.com/800x600/?minerals,trace", desc:"Balanced trace-mineral mix to sustain growth."},
  {id:"p028", name:"PVC Pond Assembly Kit", price:6800, tag:"Plumbing", img:"https://source.unsplash.com/800x600/?pvc,plumbing", desc:"Valves and pipes (10 m) for convenient water changes."},
  {id:"p029", name:"Floating Feed Tray", price:1100, tag:"Tool", img:"https://source.unsplash.com/800x600/?tray,water", desc:"Reduce feed waste with a floating tray for fish ponds."},
  {id:"p030", name:"Submersible Water Pump (35 W)", price:4800, tag:"Pump", img:"https://source.unsplash.com/800x600/?submersible,pump", desc:"Reliable pump for recirculation and filtration."},
  {id:"p031", name:"Shade Structure Poles (set)", price:5500, tag:"Shade", img:"https://source.unsplash.com/800x600/?shade,structure", desc:"Steel poles for a durable 50% shade structure over ponds."},
  {id:"p032", name:"Bulk Dried Azolla (25 kg)", price:15000, tag:"Feed", img:"https://source.unsplash.com/800x600/?sack,feed", desc:"Cost-effective bulk bag for feed mills & large farms."},
  {id:"p033", name:"Farm Management App – Annual", price:1500, tag:"Software", img:"https://source.unsplash.com/800x600/?app,mobile", desc:"Record ponds, harvests and feed conversion in one simple app."},
  {id:"p034", name:"Delivery – Nairobi Metro", price:350, tag:"Delivery", img:"https://source.unsplash.com/800x600/?delivery,van", desc:"Same-day delivery for orders placed before 1pm."},
  {id:"p035", name:"Cross‑border Delivery (TZ/UG/SSD)", price:1800, tag:"Delivery", img:"https://source.unsplash.com/800x600/?border,logistics", desc:"Weekly consolidated shipping to Tanzania, Uganda & South Sudan."}
];

// State
let products = [];
let cart = [];
let isAdmin = false;

// Utilities
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];
const fmt = v => v.toLocaleString('en-KE');

function loadState(){
  loadSettings();
  products = JSON.parse(localStorage.getItem("azolla_products") || "null") || seedProducts;
  cart = JSON.parse(localStorage.getItem("azolla_cart") || "[]");
  renderProducts();
  renderCart();
}

function saveProducts(){
  localStorage.setItem("azolla_products", JSON.stringify(products));
}

function saveCart(){
  localStorage.setItem("azolla_cart", JSON.stringify(cart));
}

// Products UI
function renderProducts(){
  const grid = $("#productGrid");
  grid.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="p-body">
        <div class="tag">${p.tag || "Product"}</div>
        <h3>${p.name}</h3>
        <p class="muted">${p.desc || ""}</p>
        <div class="price">${CURRENCY}<span>${fmt(p.price)}</span></div>
        <div class="p-actions">
          <button class="btn addBtn">Add to cart</button>
          <button class="btn ghost moreBtn">Details</button>
        </div>
      </div>
    `;
    card.querySelector(".addBtn").addEventListener("click", () => addToCart(p.id));
    card.querySelector(".moreBtn").addEventListener("click", () => alert(p.desc || p.name));
    grid.appendChild(card);
  });
}

// Cart
function addToCart(productId){
  const item = cart.find(i => i.id === productId);
  if(item){ item.qty += 1; }
  else{ cart.push({id:productId, qty:1}); }
  renderCart();
  saveCart();
  openCart();
}

function cartItemsDetailed(){
  return cart.map(ci => {
    const p = products.find(p => p.id === ci.id);
    return {...p, qty: ci.qty};
  });
}

function renderCart(){
  const itemsWrap = $("#cartItems");
  const countEl = $("#cartCount");
  itemsWrap.innerHTML = "";
  let total = 0;
  cartItemsDetailed().forEach(item => {
    total += item.qty * item.price;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div>
        <div style="font-weight:600">${item.name}</div>
        <div class="muted">${CURRENCY}${fmt(item.price)}</div>
        <div class="qty" style="margin-top:.3rem">
          <button aria-label="Decrease">-</button>
          <span>${item.qty}</span>
          <button aria-label="Increase">+</button>
          <button class="icon-btn" title="Remove" style="margin-left:.4rem">×</button>
        </div>
      </div>
      <div style="font-weight:700">${CURRENCY}${fmt(item.price*item.qty)}</div>
    `;
    const [decBtn, , incBtn, removeBtn] = row.querySelectorAll(".qty button, .icon-btn");
    decBtn.addEventListener("click", () => changeQty(item.id, -1));
    incBtn.addEventListener("click", () => changeQty(item.id, +1));
    removeBtn.addEventListener("click", () => removeFromCart(item.id));
    itemsWrap.appendChild(row);
  });
  $("#cartTotal").textContent = fmt(total);
  countEl.textContent = cart.reduce((a,b)=>a+b.qty,0);
}

function changeQty(id, d){
  const it = cart.find(i => i.id === id);
  if(!it) return;
  it.qty += d;
  if(it.qty <= 0){ cart = cart.filter(i => i.id !== id); }
  saveCart(); renderCart();
}
function removeFromCart(id){
  cart = cart.filter(i => i.id !== id);
  saveCart(); renderCart();
}

function openCart(){ $("#cartDrawer").classList.add("open"); $("#overlay").hidden = false; }
function closeCart(){ $("#cartDrawer").classList.remove("open"); $("#overlay").hidden = true; }

// Checkout to WhatsApp
function checkoutWhatsApp(){
  if(cart.length === 0){ alert("Your cart is empty"); return; }
  const lines = cartItemsDetailed().map(i => `• ${i.name} x${i.qty} — ${CURRENCY}${fmt(i.qty*i.price)}`);
  const total = cartItemsDetailed().reduce((s,i)=>s+i.qty*i.price,0);
  const msg = encodeURIComponent(`Hello Azolla East Africa,%0A%0AI'd like to order:%0A${lines.join("%0A")}%0A%0ATotal: ${CURRENCY}${fmt(total)}.%0A%0AName:%0ALocation:%0APreferred delivery (pickup / delivery):`);
  window.open(`https://wa.me/${WHATSAPP_NO}?text=${msg}`,'_blank');
}

// Admin
function adminUI(){
  const modalBody = document.createElement("div");
  modalBody.className = "modal-body";

  const grid = document.createElement("div");
  grid.className = "admin-grid";
  modalBody.appendChild(grid);

  // table
  const tableWrap = document.createElement("div");
  tableWrap.innerHTML = `
    <table class="table">
      <thead><tr><th>Image</th><th>Name</th><th>Price</th><th>Tag</th><th></th></tr></thead>
      <tbody id="adminTbody"></tbody>
    </table>
    <div class="actions" style="margin-top:.5rem;display:flex;gap:.5rem">
      <button id="exportBtn" class="btn ghost">Export JSON</button>
      <label class="btn ghost" style="cursor:pointer">
        Import JSON <input id="importInput" type="file" accept=".json" style="display:none">
      </label>
    </div>
  `;
  grid.appendChild(tableWrap);

  function renderAdminTable(){
    const tb = $("#adminTbody");
    tb.innerHTML = "";
    products.forEach((p, idx) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td><img src="${p.img}" alt=""></td>
        <td>${p.name}</td>
        <td>${CURRENCY}${fmt(p.price)}</td>
        <td>${p.tag || ""}</td>
        <td>
          <button data-i="${idx}" class="btn ghost smallBtn">Edit</button>
          <button data-i="${idx}" class="btn smallBtn" style="background:#ef4444">Delete</button>
        </td>
      `;
      const [editBtn, delBtn] = tr.querySelectorAll("button");
      editBtn.addEventListener("click", () => fillFormForEdit(idx));
      delBtn.addEventListener("click", () => { if(confirm("Delete product?")){ products.splice(idx,1); saveProducts(); renderProducts(); renderAdminTable(); } });
      tb.appendChild(tr);
    });
  }

  // form
  const formWrap = document.createElement("div");
  formWrap.innerHTML = `
    <form id="productForm" class="form">
      <h4 style="margin:.2rem 0 0">Add / Edit Product</h4>
      <label>Name</label>
      <input name="name" required placeholder="Product name">
      <div class="row">
        <div>
          <label>Price (KSh)</label>
          <input name="price" type="number" min="0" step="1" required placeholder="0">
        </div>
        <div>
          <label>Tag</label>
          <input name="tag" placeholder="e.g., Feed, Tool">
        </div>
      </div>
      <label>Image URL</label>
      <input name="img" placeholder="https://...">
      <label>Description</label>
      <textarea name="desc" placeholder="Short description"></textarea>
      <div class="actions">
        <button class="btn" id="saveProductBtn">Save product</button>
        <button class="btn ghost" id="resetFormBtn" type="button">Reset</button>
        <button class="btn ghost" id="changePwBtn" type="button">Change password</button>
      </div>
      <input type="hidden" name="id">
    </form>
  `;
  grid.appendChild(formWrap);

  let editingIndex = -1;
  function fillFormForEdit(i){
    editingIndex = i;
    const p = products[i];
    const f = $("#productForm");
    f.name.value = p.name;
    f.price.value = p.price;
    f.tag.value = p.tag || "";
    f.img.value = p.img;
    f.desc.value = p.desc || "";
    f.id.value = p.id;
  }

  $("#productForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target;
    const data = {
      id: f.id.value || "p" + (Math.random()+1).toString(36).slice(2,8),
      name: f.name.value,
      price: parseInt(f.price.value || "0",10),
      tag: f.tag.value,
      img: f.img.value || "https://source.unsplash.com/800x600/?azolla",
      desc: f.desc.value
    };
    if(editingIndex >= 0){ products[editingIndex] = data; } else { products.unshift(data); }
    editingIndex = -1;
    f.reset();
    saveProducts(); renderProducts(); renderAdminTable();
    alert("Saved!");
  });
  $("#resetFormBtn").addEventListener("click", () => { editingIndex = -1; $("#productForm").reset(); });
  $("#changePwBtn").addEventListener("click", () => {
    const newPw = prompt("Set new admin password:");
    if(newPw){ localStorage.setItem("azolla_admin_pw", newPw); alert("Password updated."); }
  });
  $("#exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(products,null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "azolla-products.json"; a.click();
    URL.revokeObjectURL(url);
  });
  $("#importInput").addEventListener("change", async (e) => {
    const file = e.target.files[0]; if(!file) return;
    const text = await file.text();
    try{
      const arr = JSON.parse(text);
      if(Array.isArray(arr)){ products = arr; saveProducts(); renderProducts(); renderAdminTable(); alert("Import successful"); }
      else alert("Invalid JSON");
    }catch(err){ alert("Invalid JSON"); }
  });

  renderAdminTable();
  return modalBody;
}

// Event bindings
window.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();

  // mobile menu
  const nav = $(".main-nav");
  $("#menuToggle").addEventListener("click", () => {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  });

  // cart
  $("#openCartBtn").addEventListener("click", openCart);
  $("#closeCartBtn").addEventListener("click", closeCart);
  $("#overlay").addEventListener("click", () => { closeCart(); closeAdmin(); });
  $("#checkoutBtn").addEventListener("click", checkoutWhatsApp);

  // admin open
  $("#openAdminBtn").addEventListener("click", openAdmin);
  $("#openAdminFooter").addEventListener("click", (e)=>{ e.preventDefault(); openAdmin(); });

  // load any saved state
  loadState();
});

// Admin modal logic
function openAdmin(){
  $("#adminModal").style.display = "flex";
  $("#adminModal").setAttribute("aria-hidden","false");
  $("#overlay").hidden = false;
  const adminContent = $("#adminContent");
  const pw = localStorage.getItem("azolla_admin_pw") || DEFAULT_ADMIN_PASSWORD;
  // Show login form
  adminContent.innerHTML = `
    <form id="adminLoginForm" class="admin-login">
      <label for="adminPassword">Enter password</label>
      <input id="adminPassword" type="password" placeholder="••••••••" required/>
      <button class="btn">Login</button>
      <p class="muted small">Default: <code>${DEFAULT_ADMIN_PASSWORD}</code></p>
    </form>
  `;
  $("#adminLoginForm").addEventListener("submit", (e)=>{
    e.preventDefault();
    if($("#adminPassword").value === pw){
      isAdmin = true;
      adminContent.innerHTML = "";
      adminContent.appendChild(adminUI());
    } else {
      alert("Wrong password");
    }
  });
  $("#closeAdminBtn").addEventListener("click", closeAdmin);
}

function closeAdmin(){
  $("#adminModal").style.display = "none";
  $("#adminModal").setAttribute("aria-hidden","true");
  $("#overlay").hidden = true;
}


// ---- Site Settings (editable in Admin) ----
const defaultSettings = {
  siteTitle: "Azolla East Africa",
  heroTitle: "Grow more, feed better with Azolla",
  heroSub: "We help farmers across Kenya, Tanzania, Uganda and South Sudan produce high-protein Azolla for livestock & fish, improve soils, and cut feed costs.",
  heroImage: "https://source.unsplash.com/1000x700/?azolla,pond,green",
  countries: "Kenya • Tanzania • Uganda • South Sudan",
  email: "info@azollaeastafrica.com",
  whatsapp: "254700123456",
  phones: { KE:"+254 700 123 456", TZ:"+255 682 123 456", UG:"+256 782 123 456", SSD:"+211 922 123 456" }
};

let settings = {};

function loadSettings(){
  settings = JSON.parse(localStorage.getItem("azolla_settings") || "null") || defaultSettings;
  applySettingsToUI();
}
function saveSettings(){
  localStorage.setItem("azolla_settings", JSON.stringify(settings));
}
function applySettingsToUI(){
  if(settings.whatsapp){ WHATSAPP_NO = settings.whatsapp; }
  // Header title
  const siteTitleEl = document.getElementById("siteTitle");
  if(siteTitleEl) siteTitleEl.textContent = settings.siteTitle;
  // Hero
  const heroTitleEl = document.getElementById("heroTitle");
  const heroSubEl = document.getElementById("heroSub");
  const heroImgEl = document.getElementById("heroImage");
  const servedEl = document.getElementById("servedCountries");
  if(heroTitleEl) heroTitleEl.innerHTML = `<span class="accent">${settings.heroTitle.split(" ").slice(0,3).join(" ")}</span> ${settings.heroTitle.split(" ").slice(3).join(" ")}` || settings.heroTitle;
  if(heroSubEl) heroSubEl.textContent = settings.heroSub;
  if(heroImgEl) heroImgEl.src = settings.heroImage;
  if(servedEl) servedEl.textContent = settings.countries;
  // Contacts
  const emailLink = document.getElementById("emailLink");
  if(emailLink){ emailLink.textContent = settings.email; emailLink.href = `mailto:${settings.email}`; }
  const ke = document.getElementById("phoneKE"); if(ke){ ke.textContent=settings.phones.KE; ke.href=`tel:${settings.phones.KE.replace(/\\s+/g,'')}`; }
  const tz = document.getElementById("phoneTZ"); if(tz){ tz.textContent=settings.phones.TZ; tz.href=`tel:${settings.phones.TZ.replace(/\\s+/g,'')}`; }
  const ug = document.getElementById("phoneUG"); if(ug){ ug.textContent=settings.phones.UG; ug.href=`tel:${settings.phones.UG.replace(/\\s+/g,'')}`; }
  const ssd = document.getElementById("phoneSSD"); if(ssd){ ssd.textContent=settings.phones.SSD; ssd.href=`tel:${settings.phones.SSD.replace(/\\s+/g,'')}`; }
  // WhatsApp
  const waL = document.getElementById("waLink"); if(waL){ waL.textContent = settings.phones.KE || settings.whatsapp; waL.href=`https://wa.me/${settings.whatsapp}`; }
  const waF = document.getElementById("waFloat"); if(waF){ waF.href = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent("Hi Azolla East Africa, I am interested in your Azolla products.")}`; }
}

// ---- Enhance product browsing ----
let currentSearch = "", currentTag = "", currentSort = "";

function filteredProducts(){
  let arr = [...products];
  if(currentSearch){
    const q = currentSearch.toLowerCase();
    arr = arr.filter(p => (p.name+p.desc+(p.tag||"")).toLowerCase().includes(q));
  }
  if(currentTag){ arr = arr.filter(p => (p.tag||"").toLowerCase() === currentTag.toLowerCase()); }
  if(currentSort === "price-asc"){ arr.sort((a,b)=>a.price-b.price); }
  if(currentSort === "price-desc"){ arr.sort((a,b)=>b.price-a.price); }
  if(currentSort === "name-asc"){ arr.sort((a,b)=>a.name.localeCompare(b.name)); }
  return arr;
}

function uniqueTags(){ return [...new Set(products.map(p=>p.tag).filter(Boolean))]; }

function renderTagFilterOptions(){
  const sel = document.getElementById("tagFilter");
  if(!sel) return;
  const tagSel = sel.value;
  sel.innerHTML = `<option value="">All tags</option>` + uniqueTags().map(t=>`<option ${t===tagSel?"selected":""} value="${t}">${t}</option>`).join("");
}

function renderProducts(){
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  const list = filteredProducts();
  list.forEach(p => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="p-body">
        <div class="tag">${p.tag || "Product"}</div>
        <h3>${p.name}</h3>
        <p class="muted">${p.desc || ""}</p>
        <div class="price">${CURRENCY}<span>${fmt(p.price)}</span></div>
        <div class="p-actions">
          <button class="btn addBtn">Add to cart</button>
          <button class="btn ghost moreBtn">Details</button>
        </div>
      </div>
    `;
    card.querySelector(".addBtn").addEventListener("click", () => addToCart(p.id));
    card.querySelector(".moreBtn").addEventListener("click", () => alert(p.desc || p.name));
    grid.appendChild(card);
  });
  renderTagFilterOptions();
}

// controls listeners
window.addEventListener("DOMContentLoaded", () => {
  const sInput = document.getElementById("searchInput");
  const tSel = document.getElementById("tagFilter");
  const sortSel = document.getElementById("sortSelect");
  const catBtn = document.getElementById("catalogBtn");
  if(sInput){ sInput.addEventListener("input", e=>{ currentSearch = e.target.value; renderProducts(); }); }
  if(tSel){ tSel.addEventListener("change", e=>{ currentTag = e.target.value; renderProducts(); }); }
  if(sortSel){ sortSel.addEventListener("change", e=>{ currentSort = e.target.value; renderProducts(); }); }
  if(catBtn){ catBtn.addEventListener("click", openPrintableCatalogue); }
});

// ---- Printable Catalogue ----
function openPrintableCatalogue(){
  const win = window.open("", "_blank");
  const rows = products.map(p=>`
    <tr>
      <td style="width:120px"><img src="${p.img}" style="width:110px;height:80px;object-fit:cover;border-radius:8px"/></td>
      <td><div style="font-weight:600">${p.name}</div><div style="color:#6b7280">${p.desc||""}</div><div style="margin-top:4px"><span style="background:#e6f3ea;color:#0f5e2a;padding:2px 6px;border-radius:999px;font-size:12px">${p.tag||"Product"}</span></div></td>
      <td style="font-weight:700">${CURRENCY}${fmt(p.price)}</td>
    </tr>
  `).join("");
  const html = `
  <html><head><title>${settings.siteTitle} – Catalogue</title>
  <style>body{font-family:Poppins,Arial,sans-serif;padding:20px}
  h1{margin:0 0 10px}.muted{color:#6b7280}
  table{border-collapse:collapse;width:100%} td,th{border-bottom:1px solid #e5e7eb;padding:8px 6px;text-align:left}
  @media print {.no-print{display:none}}</style></head>
  <body>
    <h1>${settings.siteTitle} – Product Catalogue</h1>
    <div class="muted">${settings.countries} • WhatsApp: ${settings.whatsapp} • Email: ${settings.email}</div>
    <table style="margin-top:10px"><thead><tr><th>Image</th><th>Product</th><th>Price</th></tr></thead><tbody>${rows}</tbody></table>
    <button class="no-print" onclick="window.print()" style="margin-top:14px;padding:10px 14px;border:1px solid #e5e7eb;border-radius:8px">Print / Save as PDF</button>
  </body></html>`;
  win.document.write(html);
  win.document.close();
}

// ---- Extend Admin with Settings tab ----
function adminUI(){
  const modalBody = document.createElement("div");
  modalBody.className = "modal-body";

  const tabs = document.createElement("div");
  tabs.innerHTML = `
    <div style="display:flex;gap:.5rem;border-bottom:1px solid #eef0f2;margin-bottom:.6rem">
      <button class="btn ghost" id="tabProducts">Products</button>
      <button class="btn ghost" id="tabSettings">Site Settings</button>
      <button class="btn ghost" id="tabCatalogue">Catalogue</button>
    </div>
  `;
  modalBody.appendChild(tabs);

  const content = document.createElement("div");
  modalBody.appendChild(content);

  function showProducts(){
    content.innerHTML = "";
    const grid = document.createElement("div");
    grid.className = "admin-grid";
    content.appendChild(grid);

    // table + export/import (same as before, but recreated)
    const tableWrap = document.createElement("div");
    tableWrap.innerHTML = `
      <table class="table">
        <thead><tr><th>Image</th><th>Name</th><th>Price</th><th>Tag</th><th></th></tr></thead>
        <tbody id="adminTbody"></tbody>
      </table>
      <div class="actions" style="margin-top:.5rem;display:flex;gap:.5rem;flex-wrap:wrap">
        <button id="exportBtn" class="btn ghost">Export JSON</button>
        <label class="btn ghost" style="cursor:pointer">
          Import JSON <input id="importInput" type="file" accept=".json" style="display:none">
        </label>
      </div>
    `;
    grid.appendChild(tableWrap);

    function renderAdminTable(){
      const tb = grid.querySelector("#adminTbody");
      tb.innerHTML = "";
      products.forEach((p, idx) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><img src="${p.img}" alt=""></td>
          <td>${p.name}</td>
          <td>${CURRENCY}${fmt(p.price)}</td>
          <td>${p.tag || ""}</td>
          <td>
            <button data-i="${idx}" class="btn ghost smallBtn">Edit</button>
            <button data-i="${idx}" class="btn smallBtn" style="background:#ef4444">Delete</button>
          </td>
        `;
        const [editBtn, delBtn] = tr.querySelectorAll("button");
        editBtn.addEventListener("click", () => fillFormForEdit(idx));
        delBtn.addEventListener("click", () => { if(confirm("Delete product?")){ products.splice(idx,1); saveProducts(); renderProducts(); renderAdminTable(); } });
        tb.appendChild(tr);
      });
    }

    const formWrap = document.createElement("div");
    formWrap.innerHTML = `
      <form id="productForm" class="form">
        <h4 style="margin:.2rem 0 0">Add / Edit Product</h4>
        <label>Name</label>
        <input name="name" required placeholder="Product name">
        <div class="row">
          <div>
            <label>Price (KSh)</label>
            <input name="price" type="number" min="0" step="1" required placeholder="0">
          </div>
          <div>
            <label>Tag</label>
            <input name="tag" placeholder="e.g., Feed, Tool">
          </div>
        </div>
        <label>Image URL</label>
        <input name="img" placeholder="https://...">
        <label>Description</label>
        <textarea name="desc" placeholder="Short description"></textarea>
        <div class="actions">
          <button class="btn" id="saveProductBtn">Save product</button>
          <button class="btn ghost" id="resetFormBtn" type="button">Reset</button>
        </div>
        <input type="hidden" name="id">
      </form>
    `;
    grid.appendChild(formWrap);

    let editingIndex = -1;
    function fillFormForEdit(i){
      editingIndex = i;
      const p = products[i];
      const f = formWrap.querySelector("#productForm");
      f.name.value = p.name;
      f.price.value = p.price;
      f.tag.value = p.tag || "";
      f.img.value = p.img;
      f.desc.value = p.desc || "";
      f.id.value = p.id;
    }

    formWrap.querySelector("#productForm").addEventListener("submit", e => {
      e.preventDefault();
      const f = e.target;
      const data = {
        id: f.id.value || "p" + (Math.random()+1).toString(36).slice(2,8),
        name: f.name.value,
        price: parseInt(f.price.value || "0",10),
        tag: f.tag.value,
        img: f.img.value || "https://source.unsplash.com/800x600/?azolla",
        desc: f.desc.value
      };
      if(editingIndex >= 0){ products[editingIndex] = data; } else { products.unshift(data); }
      editingIndex = -1;
      f.reset();
      saveProducts(); renderProducts(); renderAdminTable();
      alert("Saved!");
    });
    formWrap.querySelector("#resetFormBtn").addEventListener("click", () => { editingIndex = -1; formWrap.querySelector("#productForm").reset(); });

    // Export/Import
    tableWrap.querySelector("#exportBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(products,null,2)],{type:"application/json"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "azolla-products.json"; a.click();
      URL.revokeObjectURL(url);
    });
    tableWrap.querySelector("#importInput").addEventListener("change", async (e) => {
      const file = e.target.files[0]; if(!file) return;
      const text = await file.text();
      try{
        const arr = JSON.parse(text);
        if(Array.isArray(arr)){ products = arr; saveProducts(); renderProducts(); renderAdminTable(); alert("Import successful"); }
        else alert("Invalid JSON");
      }catch(err){ alert("Invalid JSON"); }
    });

    renderAdminTable();
  }

  function showSettings(){
    content.innerHTML = "";
    const form = document.createElement("form");
    form.className = "form";
    form.innerHTML = `
      <h4>Site Settings</h4>
      <label>Site title</label>
      <input name="siteTitle" value="${settings.siteTitle}">
      <label>Hero title</label>
      <input name="heroTitle" value="${settings.heroTitle}">
      <label>Hero subtitle</label>
      <textarea name="heroSub">${settings.heroSub}</textarea>
      <label>Hero image URL</label>
      <input name="heroImage" value="${settings.heroImage}">
      <label>Countries served</label>
      <input name="countries" value="${settings.countries}">
      <div class="row">
        <div>
          <label>Email</label>
          <input name="email" value="${settings.email}">
        </div>
        <div>
          <label>WhatsApp number (international, digits only)</label>
          <input name="whatsapp" value="${settings.whatsapp}">
        </div>
      </div>
      <h4 style="margin-top:.6rem">Phone numbers</h4>
      <div class="row">
        <div><label>Kenya (KE)</label><input name="KE" value="${settings.phones.KE}"></div>
        <div><label>Tanzania (TZ)</label><input name="TZ" value="${settings.phones.TZ}"></div>
      </div>
      <div class="row">
        <div><label>Uganda (UG)</label><input name="UG" value="${settings.phones.UG}"></div>
        <div><label>South Sudan (SSD)</label><input name="SSD" value="${settings.phones.SSD}"></div>
      </div>
      <div class="actions">
        <button class="btn">Save settings</button>
        <button class="btn ghost" id="resetPwBtn" type="button">Change admin password</button>
      </div>
    `;
    content.appendChild(form);
    form.addEventListener("submit", e => {
      e.preventDefault();
      const f = e.target;
      settings.siteTitle = f.siteTitle.value;
      settings.heroTitle = f.heroTitle.value;
      settings.heroSub = f.heroSub.value;
      settings.heroImage = f.heroImage.value;
      settings.countries = f.countries.value;
      settings.email = f.email.value;
      settings.whatsapp = f.whatsapp.value.replace(/\D/g,'');
      settings.phones = { KE: f.KE.value, TZ: f.TZ.value, UG: f.UG.value, SSD: f.SSD.value };
      saveSettings();
      applySettingsToUI();
      alert("Settings saved");
    });
    form.querySelector("#resetPwBtn").addEventListener("click", () => {
      const newPw = prompt("Set new admin password:");
      if(newPw){ localStorage.setItem("azolla_admin_pw", newPw); alert("Password updated."); }
    });
  }

  function showCatalogue(){
    content.innerHTML = `
      <div class="card" style="padding:1rem">
        <h4 style="margin-top:0">Printable Catalogue</h4>
        <p>Click the button below to open a clean, printer-friendly catalogue. Use your browser’s “Save as PDF” to download it.</p>
        <button class="btn" id="openPrintCat">Open printable catalogue</button>
      </div>
    `;
    content.querySelector("#openPrintCat").addEventListener("click", openPrintableCatalogue);
  }

  tabs.querySelector("#tabProducts").addEventListener("click", showProducts);
  tabs.querySelector("#tabSettings").addEventListener("click", showSettings);
  tabs.querySelector("#tabCatalogue").addEventListener("click", showCatalogue);

  showProducts(); // default tab
  return modalBody;
}

// Override openAdmin to use new adminUI (keeps login flow)
