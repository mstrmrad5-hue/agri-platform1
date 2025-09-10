// ===========================
// search.js (كامل)
// ===========================

// دمج كل المنتجات + تحديد الفئة والفهرس داخل فئتها
function asArray(x){ return Array.isArray(x) ? x : (x ? [x] : []); }

const P = {
  pesticides: asArray(window.pesticides?.pesticides),
  fertilizers: asArray(window.fertilizers?.fertilizers),
  seeds: asArray(window.seeds?.seeds)
};

function buildIndex(){
  const all = [];
  (["pesticides","fertilizers","seeds"]).forEach(cat=>{
    P[cat].forEach((p,idx)=>{
      all.push({
        ...p,
        __cat: cat,
        __idx: idx,
        __title: p.variety || p.trade_name || p.name_ar || p.name_en || "منتج"
      });
    });
  });
  return all;
}
const ALL = buildIndex();

// تطابق البحث الاحترافي
function match(p, key){
  const k = key.toLowerCase();
  return (
    (p.trade_name && p.trade_name.toLowerCase().includes(k)) ||
    (p.name_ar && p.name_ar.toLowerCase().includes(k)) ||
    (p.name_en && p.name_en.toLowerCase().includes(k)) ||
    (p.variety && p.variety.toLowerCase().includes(k)) ||
    (p.active && p.active.toLowerCase().includes(k)) ||
    (p.company && p.company.toLowerCase().includes(k)) ||
    (p.origin && p.origin.toLowerCase().includes(k))
  );
}

// تهيئة أي شريط بحث موجود في الصفحة
function initSearchBar(root=document){
  const input = root.getElementById("searchInput");
  const suggestions = root.getElementById("suggestions");
  const cameraBtn = root.getElementById("cameraBtn");
  if (!input || !suggestions) return;

  // عرض/إخفاء القائمة
  function showList(){ suggestions.style.display="block"; }
  function hideList(){ suggestions.style.display="none"; }

  // كتابة حيّة
  input.addEventListener("input", ()=>{
    const q = input.value.trim();
    if (!q){ hideList(); return; }

    const results = ALL.filter(p => match(p, q)).slice(0, 12);

    suggestions.innerHTML = results.length
      ? results.map(p=>`
          <li data-cat="${p.__cat}" data-idx="${p.__idx}">
            <span>${p.__title}</span>
            <small>${p.__cat === "pesticides" ? "مبيدات" : p.__cat === "fertilizers" ? "أسمدة" : "بذور"}</small>
          </li>
        `).join("")
      : `<li>لا توجد نتائج</li>`;

    showList();
  });

  // اختيار عنصر
  suggestions.addEventListener("click", (e)=>{
    const li = e.target.closest("li");
    if (!li) return;
    const cat = li.getAttribute("data-cat");
    const idx = li.getAttribute("data-idx");
    location.href = `product-details.html?cat=${cat}&id=${idx}`;
  });

  // Enter يذهب إلى أول نتيجة
  input.addEventListener("keydown", (e)=>{
    if (e.key === "Enter"){
      const first = suggestions.querySelector("li[data-cat]");
      if (first){
        const cat = first.getAttribute("data-cat");
        const idx = first.getAttribute("data-idx");
        location.href = `product-details.html?cat=${cat}&id=${idx}`;
      }
    }
    if (e.key === "Escape"){ hideList(); }
  });

  // إغلاق عند الضغط خارج
  document.addEventListener("click", (e)=>{
    if (!e.target.closest(".search-bar")) hideList();
  });

  // زر الكاميرا (Placeholder)
  cameraBtn?.addEventListener("click", ()=>{
    alert("ميزة التعرف على المنتج من الصورة ستتوفر لاحقًا 📷");
  });

  // في الموبايل: إظهار القائمة عند التركيز
  input.addEventListener("focus", ()=> showList());
}

// تفعيل على الصفحة الحالية
document.addEventListener("DOMContentLoaded", ()=> initSearchBar(document));
