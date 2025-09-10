
document.addEventListener('DOMContentLoaded', function() {
  const root = document.getElementById('mixing-app');
  root.innerHTML = `
    <div class="page-header"><a href="index.html" class="back-btn">⬅</a><h2>دليل خلط المبيدات والأسمدة</h2></div>
    <div class="search-bar"><input id="searchInput" placeholder="ابحث عن منتج..."/><button id="searchBtn">🔍</button></div>
    <div class="panel">
      <div class="form">
        <select id="a"></select>
        <select id="b"></select>
      </div>
      <div class="result" id="res"></div>
      <button id="check">تحقق من التوافق</button>
      <p id="note"></p>
    </div>
  `;

  const PRODUCTS = ['مبيد A (نظامي)','مبيد B (ملامسة)','مبيد C (فطري)','سماد ورقي 20-20-20','كالسيوم بورون','نحاس مخلّب','زيت صيفي'];
  const MATRIX = {
    'مبيد A (نظامي)': {'مبيد B (ملامسة)':'متوافق','مبيد C (فطري)':'بشروط','سماد ورقي 20-20-20':'غير متوافق','كالسيوم بورون':'غير متوافق','نحاس مخلّب':'غير متوافق','زيت صيفي':'بشروط'},
    'مبيد B (ملامسة)': {'مبيد C (فطري)':'متوافق','سماد ورقي 20-20-20':'بشروط','كالسيوم بورون':'غير متوافق','نحاس مخلّب':'غير متوافق','زيت صيفي':'بشروط'},
    'مبيد C (فطري)': {'سماد ورقي 20-20-20':'متوافق','كالسيوم بورون':'بشروط','نحاس مخلّب':'غير متوافق','زيت صيفي':'غير متوافق'},
    'سماد ورقي 20-20-20': {'كالسيوم بورون':'غير متوافق','نحاس مخلّب':'غير متوافق','زيت صيفي':'غير متوافق'},
    'كالسيوم بورون': {'نحاس مخلّب':'غير متوافق','زيت صيفي':'غير متوافق'},
    'نحاس مخلّب': {'زيت صيفي':'غير متوافق'}
  };

  const selA = document.getElementById('a');
  const selB = document.getElementById('b');
  function fill(opts){ selA.innerHTML=''; selB.innerHTML=''; opts.forEach(p=>{ selA.add(new Option(p,p)); selB.add(new Option(p,p)); }); }
  fill(PRODUCTS);

  function explain(res) {
    if (res==='متوافق') return 'يمكن الخلط مباشرة مع التحريك المستمر.';
    if (res==='بشروط') return 'اختبار جرة، ترتيب الإضافة: ماء → مساحيق → مستحلبات/معلقات → أسمدة.';
    if (res==='غير معروف') return 'لا توجد بيانات كافية؛ يُنصح باختبار جرة.';
    return 'محظور: قد يحدث ترسيب/تفكك مستحلب أو سمية للمحصول.';
  }

  document.getElementById('check').addEventListener('click', function() {
    const a = selA.value, b = selB.value;
    if (a===b) { document.getElementById('res').textContent='اختر مادتين مختلفتين'; document.getElementById('note').textContent=''; return; }
    const res = (MATRIX[a] && MATRIX[a][b]) || (MATRIX[b] && MATRIX[b][a]) || 'غير معروف';
    document.getElementById('res').textContent = 'النتيجة: ' + res;
    document.getElementById('note').textContent = explain(res);
  });

  document.getElementById('searchBtn').addEventListener('click', function(){
    const q = document.getElementById('searchInput').value.trim();
    const filtered = PRODUCTS.filter(p => p.includes(q));
    if(filtered.length) fill(filtered); else fill(PRODUCTS);
  });
});
