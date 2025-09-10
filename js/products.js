// ---------------- قراءة الرابط ----------------
const params = new URLSearchParams(window.location.search);
const cat = params.get("cat"); // pesticides | fertilizers | seeds
let search = params.get("search") || "";

// ---------------- دوال مساعدة ----------------
function createCard(product, index, cat) {
  return `
    <div class="product-item">
      <div class="product-image">
        <img src="${product.image || 'https://via.placeholder.com/200'}" alt="${product.name_ar || product.trade_name || 'منتج زراعي'}">
      </div>
      <div class="product-details">
        <h3>${product.variety || product.trade_name || product.name_ar || product.name_en || "منتج"}</h3>
        <p class="product-company"><strong>الشركة:</strong> ${product.company || "غير محدد"}</p>
        <p class="product-origin"><strong>المنشأ:</strong> ${product.origin || "غير محدد"}</p>
        <div class="product-meta">
          <div class="product-rating">⭐ ${product.farmer_rating || "0"}</div>
          <div class="product-price">${product.price ? product.price + " ر.س" : "غير محدد"}</div>
        </div>
      </div>
      <button class="product-action" onclick="location.href='product-details.html?cat=${cat}&id=${index}'">عرض التفاصيل</button>
    </div>
  `;
}

function renderProducts(products, cat) {
  const container = document.getElementById("productGrid");
  const resultCount = document.getElementById("resultCount");

  if (!container) return;

  if (products.length === 0) {
    container.innerHTML = `<p class="no-results" style="text-align: center; padding: 30px; color: #666;">❌ لا توجد منتجات مطابقة</p>`;
    if (resultCount) resultCount.textContent = "0 نتيجة";
  } else {
    container.innerHTML = products.map((p, i) => createCard(p, i, cat)).join("");
    if (resultCount) resultCount.textContent = `${products.length} نتيجة`;
  }
}

// ---------------- اختيار المنتجات حسب الفئة ----------------
let products = [];
if (cat === "pesticides") products = pesticides.pesticides;
if (cat === "fertilizers") products = fertilizers.fertilizers;
if (cat === "seeds") products = seeds.seeds;

// ---------------- البحث الاحترافي ----------------
if (search && products.length > 0) {
  const key = search.toLowerCase();
  products = products.filter(p =>
    (p.trade_name && p.trade_name.toLowerCase().includes(key)) ||
    (p.name_ar && p.name_ar.toLowerCase().includes(key)) ||
    (p.name_en && p.name_en.toLowerCase().includes(key)) ||
    (p.variety && p.variety.toLowerCase().includes(key)) ||
    (p.active && p.active.toLowerCase().includes(key)) ||
    (p.company && p.company.toLowerCase().includes(key)) ||
    (p.origin && p.origin.toLowerCase().includes(key))
  );
}

// ---------------- الفلاتر ----------------
function applyFilters() {
  let filtered = [...products];

  const company = document.getElementById("filterCompany")?.value.toLowerCase();
  const origin = document.getElementById("filterOrigin")?.value.toLowerCase();
  const minPrice = parseFloat(document.getElementById("minPrice")?.value);
  const maxPrice = parseFloat(document.getElementById("maxPrice")?.value);
  const rating = parseInt(document.getElementById("filterRating")?.value);

  if (company) {
    filtered = filtered.filter(p => p.company && p.company.toLowerCase().includes(company));
  }
  if (origin) {
    filtered = filtered.filter(p => p.origin && p.origin.toLowerCase().includes(origin));
  }
  if (!isNaN(minPrice)) {
    filtered = filtered.filter(p => parseFloat(p.price) >= minPrice);
  }
  if (!isNaN(maxPrice)) {
    filtered = filtered.filter(p => parseFloat(p.price) <= maxPrice);
  }
  if (!isNaN(rating)) {
    filtered = filtered.filter(p => p.farmer_rating >= rating);
  }

  return filtered;
}

// ---------------- الترتيب ----------------
function applySort(list) {
  const sortOption = document.getElementById("sortOptions")?.value;
  if (!sortOption) return list;

  return [...list].sort((a, b) => {
    if (sortOption === "priceAsc") return parseFloat(a.price) - parseFloat(b.price);
    if (sortOption === "priceDesc") return parseFloat(b.price) - parseFloat(a.price);
    if (sortOption === "rating") return (b.farmer_rating || 0) - (a.farmer_rating || 0);
    return 0; // latest (افتراضي)
  });
}

// ---------------- الأحداث ----------------
document.getElementById("applyFilters")?.addEventListener("click", () => {
  const filtered = applyFilters();
  renderProducts(applySort(filtered), cat);
});

document.getElementById("sortOptions")?.addEventListener("change", () => {
  const filtered = applyFilters();
  renderProducts(applySort(filtered), cat);
});

document.getElementById("searchBtn")?.addEventListener("click", () => {
  const val = document.getElementById("searchInputList").value;
  if (val) {
    window.location.href = `product-list.html?cat=${cat}&search=${encodeURIComponent(val)}`;
  }
});

// ---------------- أول تحميل ----------------
renderProducts(applySort(products), cat);

// ---------------- دوال مساعدة ----------------
function createCard(product, index, cat) {
  return `
    <div class="product-item">
      <div class="product-image">
        <img src="${product.image || 'https://via.placeholder.com/200'}" alt="${product.name_ar || product.trade_name || 'منتج زراعي'}">
      </div>
      <div class="product-details">
        <h3>${product.variety || product.trade_name || product.name_ar || product.name_en || "منتج"}</h3>
        <p class="product-company"><strong>الشركة:</strong> ${product.company || "غير محدد"}</p>
        <p class="product-origin"><strong>المنشأ:</strong> ${product.origin || "غير محدد"}</p>
        <div class="product-meta">
          <div class="product-rating">⭐ ${product.farmer_rating || "0"}</div>
          <div class="product-price">${product.price ? product.price + " ر.س" : "غير محدد"}</div>
        </div>
      </div>
      <button class="product-action" onclick="location.href='product-details.html?cat=${cat}&id=${index}'">عرض التفاصيل</button>
    </div>
  `;
}