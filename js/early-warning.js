
document.addEventListener('DOMContentLoaded', function() {
  const root = document.getElementById('early-warning-app');
  root.innerHTML = `
    <div class="page-header"><a href="index.html" class="back-btn">⬅</a><h2>نظام الإنذار المبكر</h2></div>
    <div class="search-bar"><input id="searchInput" placeholder="ابحث عن محصول أو تحذير..."/><button id="searchBtn">🔍</button></div>
    <div class="filters">
      <select id="severity"><option value="">كل الشدّات</option><option>مرتفع</option><option>متوسط</option><option>منخفض</option></select>
      <select id="type"><option value="">كل الأنواع</option><option>جوي</option><option>حشري</option><option>مرضي</option><option>ري</option></select>
    </div>
    <div class="alerts" id="alerts"></div>
  `;

  // بيانات أكثر واقعية على مستوى أسبوع مع توصيات عملية
  const data = [
    {type:'جوي', title:'موجة صقيع فجرًا', crop:'بطاطس', date:'2025-09-12', action:'تشغيل الري الضبابي وتغطية النباتات', severity:'مرتفع', region:'إب'},
    {type:'مرضي', title:'احتمال ظهور صدأ القمح', crop:'قمح', date:'2025-09-13', action:'فحص بقع برتقالية؛ رش فطري وقائي (ترايازول) عند اللزوم', severity:'متوسط', region:'ذمار'},
    {type:'حشري', title:'نشاط المنّ على الخضروات', crop:'خس/كوسة', date:'2025-09-13', action:'استخدام صابون زراعي أو زيت نيّم؛ مصائد لاصقة صفراء', severity:'منخفض', region:'تعز'},
    {type:'ري', title:'نقص رطوبة التربة (جفاف)', crop:'ذرة', date:'2025-09-14', action:'زيادة الري 15% ومراقبة تصريف المياه', severity:'متوسط', region:'الحديدة'},
    {type:'مرضي', title:'بياض دقيقي على العنب', crop:'عنب', date:'2025-09-15', action:'رش كبريت ميكروني صباحًا وتباعد في الري', severity:'متوسط', region:'صنعاء'},
    {type:'حشري', title:'حفار ساق الذرة', crop:'ذرة', date:'2025-09-16', action:'إزالة الأعشاب؛ مراقبة ثقوب السيقان؛ معاملة موضعية', severity:'مرتفع', region:'إب'}
  ];

  function badgeColor(s){ if(s==='مرتفع')return'red'; if(s==='متوسط')return'orange'; return'yellow'; }

  function render() {
    const sev = document.getElementById('severity').value;
    const typ = document.getElementById('type').value;
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    const list = data.filter(a => (!sev || a.severity===sev) && (!typ || a.type===typ) &&
      (!q || (a.crop+' '+a.title+' '+a.region).toLowerCase().includes(q)));
    document.getElementById('alerts').innerHTML = list.map(a => `
      <div class="alert">
        <div class="meta">المنطقة: ${a.region} · التاريخ: ${a.date} · النوع: ${a.type}</div>
        <h3>${a.title} <span class="badge ${badgeColor(a.severity)}">${a.severity}</span></h3>
        <p>المحصول المستهدف: <strong>${a.crop}</strong></p>
        <p>الإجراء المقترح: ${a.action}</p>
      </div>
    `).join('');
  }
  document.getElementById('severity').addEventListener('change', render);
  document.getElementById('type').addEventListener('change', render);
  document.getElementById('searchBtn').addEventListener('click', render);
  document.getElementById('searchInput').addEventListener('input', render);
  render();
});
