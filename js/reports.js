
document.addEventListener('DOMContentLoaded', function() {
  const root = document.getElementById('reports-app');
  root.innerHTML = `
    <div class="page-header"><a href="index.html" class="back-btn">⬅</a><h2>نظام البلاغات والمشكلات</h2></div>
    <div class="panel">
      <input id="title" placeholder="عنوان البلاغ (مثال: إصابة حفار ساق)"/>
      <textarea id="desc" rows="3" placeholder="وصف المشكلة"></textarea>
      <input id="place" placeholder="الموقع (مثال: إب - المنطقة الفلانية)"/>
      <button id="add">إرسال البلاغ</button>
    </div>
    <div class="search-bar"><input id="searchInput" placeholder="ابحث في البلاغات..."/><button id="searchBtn">🔍</button></div>
    <div class="list" id="list"></div>
  `;

  const reports = [
    {title:'ذبابة بيضاء', desc:'إصابة متوسطة في الطماطم', place:'تعز - الحصب', status:'قيد المراجعة'},
    {title:'جفاف جزء من الحقل', desc:'انسداد في خط الري', place:'صنعاء - همدان', status:'تمت المعالجة'},
    {title:'صدأ القمح', desc:'ظهور بثرات برتقالية على الأوراق', place:'ذمار', status:'جاري المتابعة'}
  ];

  function render(){
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    const list = reports.filter(r => !q || (r.title+' '+r.desc+' '+r.place).toLowerCase().includes(q));
    document.getElementById('list').innerHTML = list.map(r => `
      <div class="item">
        <strong>${r.title}</strong> — <em>${r.status}</em>
        <div>${r.desc}</div>
        <div>الموقع: ${r.place}</div>
      </div>
    `).join('');
  }

  document.getElementById('add').addEventListener('click', function(){
    const t = document.getElementById('title').value.trim();
    const d = document.getElementById('desc').value.trim();
    const p = document.getElementById('place').value.trim();
    if(!t || !d) return alert('أدخل عنوانًا ووصفًا');
    reports.unshift({title:t, desc:d, place:p||'—', status:'قيد المراجعة'});
    document.getElementById('title').value=''; document.getElementById('desc').value=''; document.getElementById('place').value='';
    render();
  });

  document.getElementById('searchBtn').addEventListener('click', render);
  document.getElementById('searchInput').addEventListener('input', render);
  render();
});
