
document.addEventListener('DOMContentLoaded', function() {
  const root = document.getElementById('tools-app');
  root.innerHTML = `
    <div class="page-header"><a href="index.html" class="back-btn">⬅</a><h2>الأدوات الزراعية الذكية</h2></div>
    <div class="search-bar"><input id="searchInput" placeholder="ابحث عن أداة..."/><button id="searchBtn">🔍</button></div>
    <div class="grid" id="toolsGrid">
      <div class="tool" data-name="معدل البذر">
        <h3>حاسبة معدل البذر</h3>
        <select id="crop">
          <option value="">— اختر محصول —</option>
          <option value="قمح">قمح</option>
          <option value="ذرة">ذرة</option>
          <option value="طماطم">طماطم</option>
        </select>
        <input id="rowSpacing" placeholder="المسافة بين الخطوط (سم)"/>
        <input id="seedSpacing" placeholder="المسافة بين البذور (سم)"/>
        <input id="germ" placeholder="نسبة الإنبات (%)"/>
        <button id="calcSeed">احسب</button>
        <div class="result" id="seedRes"></div>
      </div>
      <div class="tool" data-name="التسميد">
        <h3>حاسبة التسميد (N)</h3>
        <input id="area" placeholder="المساحة (هكتار)"/>
        <input id="targetN" placeholder="الجرعة N (كجم/هكتار)"/>
        <button id="calcFert">احسب</button>
        <div class="result" id="fertRes"></div>
      </div>
      <div class="tool" data-name="الري">
        <h3>احتياج الري اليومي التقريبي</h3>
        <select id="soil">
          <option value="خفيفة">تربة خفيفة</option>
          <option value="متوسطة">تربة متوسطة</option>
          <option value="ثقيلة">تربة ثقيلة</option>
        </select>
        <input id="temp" placeholder="درجة الحرارة العظمى (°C)"/>
        <input id="areaM2" placeholder="المساحة (م²)"/>
        <button id="calcIrr">احسب</button>
        <div class="result" id="irrRes"></div>
      </div>
    </div>
  `;

  // Seed rate
  document.getElementById('calcSeed').addEventListener('click', function() {
    const rw = parseFloat(document.getElementById('rowSpacing').value || 0);
    const sd = parseFloat(document.getElementById('seedSpacing').value || 0);
    const g  = parseFloat(document.getElementById('germ').value || 100);
    if (!rw || !sd) return document.getElementById('seedRes').textContent='أدخل قيمًا صحيحة';
    const seeds_m2 = (100 / rw) * (100 / sd);
    const adj = seeds_m2 * (100 / Math.max(g,1));
    const per_ha = adj * 10000;
    document.getElementById('seedRes').textContent = 'عدد البذور التقريبي/هكتار: ' + Math.round(per_ha).toLocaleString();
  });

  // Nitrogen
  document.getElementById('calcFert').addEventListener('click', function() {
    const area = parseFloat(document.getElementById('area').value || 0);
    const N = parseFloat(document.getElementById('targetN').value || 0);
    if (!area || !N) return document.getElementById('fertRes').textContent='أدخل قيمًا صحيحة';
    const totalN = area * N;
    document.getElementById('fertRes').textContent = 'إجمالي N المطلوب (كجم): ' + totalN.toFixed(1);
  });

  // Simple irrigation need approximation
  document.getElementById('calcIrr').addEventListener('click', function() {
    const soil = document.getElementById('soil').value;
    const T = parseFloat(document.getElementById('temp').value || 0);
    const A = parseFloat(document.getElementById('areaM2').value || 0);
    if(!T || !A) return document.getElementById('irrRes').textContent='أدخل قيمًا صحيحة';
    let coeff = soil==='خفيفة'?6: soil==='متوسطة'?5:4; // لتر/م² كنقطة بداية
    coeff += (T-25)*0.1; // زيادة بسيطة مع الحرارة
    const need = Math.max(0, coeff) * A; // لترات/يوم
    document.getElementById('irrRes').textContent = 'الري اليومي التقريبي: ' + Math.round(need).toLocaleString() + ' لتر/يوم';
  });

  // Filter tools by search
  document.getElementById('searchBtn').addEventListener('click', filterTools);
  document.getElementById('searchInput').addEventListener('input', filterTools);
  function filterTools(){
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    document.querySelectorAll('#toolsGrid .tool').forEach(t=>{ 
      const name = (t.getAttribute('data-name')||'').toLowerCase(); 
      t.style.display = name.includes(q)?'block':'none'; 
    });
  }
});
