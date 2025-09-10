// تمرير ناعم إلى الأقسام (موجود لديك)
function scrollToSections() {
  document.getElementById("mainSections").scrollIntoView({ behavior: "smooth" });
}

/* ===== تصغير الهيدر عند التمرير ===== */
const header = document.getElementById("siteHeader");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY || document.documentElement.scrollTop;
  header.classList.toggle("shrunk", y > 10);
  lastY = y;
});

/* ===== سنة التذييل ===== */
document.getElementById("yearSpan").textContent = new Date().getFullYear();

/* ===== تبديل الوضع الداكن/الفاتح (يحفظ في localStorage) ===== */
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;
(function initTheme(){
  const saved = localStorage.getItem("theme");
  if(saved === "dark"){ root.classList.add("dark"); }
})();
themeToggle.addEventListener("click", () => {
  root.classList.toggle("dark");
  localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
});

/* ===== بانر حالة الشبكة ===== */
const netBanner = document.getElementById("netBanner");
function showNetBanner(text, ok=false){
  netBanner.textContent = text;
  netBanner.style.background = ok ? "#dcfce7" : "#fee2e2";
  netBanner.style.color = ok ? "#065f46" : "#991b1b";
  netBanner.hidden = false;
  setTimeout(() => { netBanner.hidden = true; }, 3000);
}
window.addEventListener("offline", () => showNetBanner("انقطع الاتصال بالشبكة"));
window.addEventListener("online", () => showNetBanner("عاد الاتصال بالشبكة", true));

/* ===== شريط البحث الذكي ===== */
// محاولة تحميل فهرس المنتجات إن وُجد (products.json). إن لم يوجد، نستخدم فهرسًا فارغًا.
let SEARCH_INDEX = { products: [], guides: [], questions: [], companies: [] };
fetch("products.json")
  .then(r => r.ok ? r.json() : Promise.resolve(null))
  .then(json => { if(json && (json.pesticides || json.fertilizers || json.seeds)){
      // نحول الفئات الثلاثة إلى مصفوفة products موحدة لنتيجة البحث
      const pickName = p => p.name_ar || p.variety || p.crop || "منتج";
      const toItem = (p, cat) => ({ type:"product", cat, title: pickName(p), company: p.company || "", origin: p.origin || "", href: `product-list.html?cat=${cat}&q=${encodeURIComponent(pickName(p))}` });
      const prods = []
        .concat((json.pesticides||[]).map(p => toItem(p,"pesticides")))
        .concat((json.fertilizers||[]).map(p => toItem(p,"fertilizers")))
        .concat((json.seeds||[]).map(p => toItem(p,"seeds")));
      SEARCH_INDEX.products = prods.slice(0, 500); // حد معقول للأداء
    }
  }).catch(()=>{ /* تجاهل الأخطاء بصمت */ });

const search = document.getElementById("searchInput");
const results = document.getElementById("searchResults");
const clearBtn = document.getElementById("searchClear");
const combo = document.querySelector(".search");

const debounce = (fn, d=250) => {
  let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), d); };
};

const icons = { product:"📦", guide:"📖", question:"❓", company:"🏢" };
function renderResults(items){
  results.innerHTML = "";
  if(items.length === 0){
    const li = document.createElement("li");
    li.className = "search-item";
    li.textContent = "لم نعثر على ما تبحث عنه. جرّب كلمات أخرى أو تصفّح الأقسام.";
    results.appendChild(li);
    return;
  }
  items.forEach((it, i) => {
    const li = document.createElement("li");
    li.id = `res-${i}`;
    li.className = "search-item";
    li.setAttribute("role","option");
    li.innerHTML = `
      <span>${icons[it.type]||"🔎"}</span>
      <div>
        <div><strong>${it.title}</strong></div>
        ${it.company ? `<small>${it.company}${it.origin? " • "+it.origin:""}</small>` : ""}
      </div>
      <span class="badge">${it.type === "product" ? "منتجات" : it.type}</span>
    `;
    li.addEventListener("click", () => { if(it.href){ location.href = it.href; } });
    results.appendChild(li);
  });
}

function doSearch(q){
  const term = q.trim();
  const open = term.length > 0;
  combo.setAttribute("aria-expanded", open ? "true" : "false");
  results.hidden = !open;
  clearBtn.hidden = !open;
  if(!open){ results.innerHTML = ""; search.setAttribute("aria-activedescendant",""); return; }

  const norm = s => s.toLowerCase();
  const inText = (t) => norm(t||"").includes(norm(term));
  const items = [];

  // منتجات
  items.push(...SEARCH_INDEX.products.filter(p => inText(p.title) || inText(p.company) || inText(p.origin)).slice(0,8));

  // يمكن لاحقًا إضافة guides/questions/companies عند توفّر مصدرها
  renderResults(items);
  activeIndex = items.length ? 0 : -1;
  highlightActive();
}

const handleInput = debounce(()=> doSearch(search.value), 250);
search.addEventListener("input", handleInput);
search.addEventListener("focus", () => search.value && doSearch(search.value));
clearBtn.addEventListener("click", () => {
  search.value = ""; doSearch(""); search.focus();
});

/* تنقل لوحة المفاتيح ↑ ↓ Enter Esc */
let activeIndex = -1;
function highlightActive(){
  const items = [...results.querySelectorAll(".search-item")];
  items.forEach((el,i)=> el.classList.toggle("active", i===activeIndex));
  if(activeIndex>=0 && items[activeIndex]) {
    const id = items[activeIndex].id;
    search.setAttribute("aria-activedescendant", id);
    items[activeIndex].scrollIntoView({block:"nearest"});
  }else{
    search.setAttribute("aria-activedescendant","");
  }
}
search.addEventListener("keydown", (e)=>{
  const items = results.querySelectorAll(".search-item");
  if(results.hidden || !items.length) return;
  if(e.key === "ArrowDown"){ e.preventDefault(); activeIndex = Math.min(activeIndex+1, items.length-1); highlightActive(); }
  else if(e.key === "ArrowUp"){ e.preventDefault(); activeIndex = Math.max(activeIndex-1, 0); highlightActive(); }
  else if(e.key === "Enter"){ e.preventDefault(); items[activeIndex]?.click(); }
  else if(e.key === "Escape"){ results.hidden = true; combo.setAttribute("aria-expanded","false"); }
});

/* إغلاق القائمة عند النقر خارج البحث */
document.addEventListener("click", (e)=>{
  if(!document.querySelector(".search").contains(e.target)){
    results.hidden = true; combo.setAttribute("aria-expanded","false"); clearBtn.hidden = !search.value;
  }
});

/* نشرة بريدية (واجهة فقط) */
document.getElementById("newsletterForm")?.addEventListener("submit", (e)=>{
  e.preventDefault();
  const email = document.getElementById("newsletterEmail").value.trim();
  if(!email){ return; }
  alert("تم الاشتراك بالنشرة البريدية بنجاح.");
  e.target.reset();
});


/* ===== تسجيل الدخول والخروج ===== */
const logoutBtn = document.getElementById("logoutBtn");

// هذه تستدعى بعد نجاح تسجيل الدخول
function handleLoginSuccess() {
  // إظهار زر تسجيل الخروج
  logoutBtn.style.display = "inline-flex";
}

// تسجيل الخروج
logoutBtn.addEventListener("click", () => {
  // إخفاء زر الخروج مرة أخرى
  logoutBtn.style.display = "none";

  // إزالة بيانات المستخدم (لو فيه localStorage أو session)
  localStorage.removeItem("user");

  // إعادة التوجيه لصفحة تسجيل الدخول
  window.location.href = "login.html";
});

// ===========================
// main.js
// ===========================

// زر القائمة في الموبايل
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.createElement("div");
  menuToggle.className = "menu-toggle";
  menuToggle.textContent = "☰";

  const header = document.querySelector(".site-header");
  if (header) header.prepend(menuToggle);

  menuToggle.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.toggle("active");
  });
});
