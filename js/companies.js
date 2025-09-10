
document.addEventListener('DOMContentLoaded', function() {
  const root = document.getElementById('companies-app');
  root.innerHTML = `
    <div class="page-header"><a href="index.html" class="back-btn">⬅</a><h2>دليل الشركات والوكالات</h2></div>
    <div class="search-bar"><input id="q" placeholder="ابحث باسم الشركة، الخدمة أو المدينة..."/><button id="searchBtn">🔍</button></div>
    <div class="toolbar">
      <select id="type"><option value="">كل الأنواع</option><option>أسمدة</option><option>مبيدات</option><option>بذور</option><option>معدات</option><option>تحليل تربة</option></select>
      <select id="city"><option value="">كل المدن</option><option>صنعاء</option><option>تعز</option><option>إب</option><option>الحديدة</option><option>ذمار</option><option>عدن</option></select>
    </div>
    <div class="grid" id="grid"></div>
  `;

  const DATA = [
    {name:'شركة الخيرات الزراعية', type:'أسمدة', city:'صنعاء', phone:'777000111', address:'شارع الزراعة', rating:4.6, tags:['يوريا','NPK']},
    {name:'وكالة بذور اليمن', type:'بذور', city:'تعز', phone:'777222333', address:'الحصب', rating:4.2, tags:['طماطم','قمح']},
    {name:'مختبر التربة المتقدم', type:'تحليل تربة', city:'إب', phone:'777444555', address:'الجامعة', rating:4.8, tags:['pH','EC']},
    {name:'معدات الري الشامل', type:'معدات', city:'الحديدة', phone:'777666777', address:'الميناء', rating:3.9, tags:['تنقيط','رش']},
    {name:'مبيدات الأمان', type:'مبيدات', city:'صنعاء', phone:'777888999', address:'هائل', rating:4.1, tags:['فطري','حشري']},
    {name:'أسمدة الوحدة', type:'أسمدة', city:'ذمار', phone:'770111222', address:'شارع صنعاء', rating:4.3, tags:['بوتاسيوم','فسفور']},
    {name:'بذور المحاصيل الذهبية', type:'بذور', city:'عدن', phone:'773333444', address:'المنصورة', rating:4.0, tags:['ذرة','خضار']},
    {name:'الري الحديث', type:'معدات', city:'تعز', phone:'775555666', address:'القاهرة', rating:4.5, tags:['بيفوت','تنقيط']},
    {name:'مركز المبيدات المتخصص', type:'مبيدات', city:'إب', phone:'776666777', address:'المدينة', rating:4.4, tags:['دودة ورقية','حفار']},
    {name:'تحليل تربة برو', type:'تحليل تربة', city:'صنعاء', phone:'779999000', address:'حدة', rating:4.7, tags:['عينات','توصيات']}
  ];

  function stars(x) { return '⭐'.repeat(Math.round(x)); }

  function render() {
    const query = document.getElementById('q').value.toLowerCase();
    const t = document.getElementById('type').value;
    const c = document.getElementById('city').value;
    const list = DATA.filter(it => (!t || it.type===t) && (!c || it.city===c) && (!query || (it.name+' '+it.city+' '+it.type+' '+it.tags.join(' ')).toLowerCase().includes(query)));
    document.getElementById('grid').innerHTML = list.map(it => `
      <div class="company">
        <h3>${it.name}</h3>
        <div class="rating">${stars(it.rating)} (${it.rating})</div>
        <p>النوع: ${it.type} · المدينة: ${it.city}</p>
        <p>العنوان: ${it.address}</p>
        <p>الهاتف: <a href="tel:${it.phone}">${it.phone}</a></p>
        <div class="tags">${it.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      </div>
    `).join('');
  }
  document.getElementById('searchBtn').addEventListener('click', render);
  document.getElementById('q').addEventListener('input', render);
  document.getElementById('type').addEventListener('change', render);
  document.getElementById('city').addEventListener('change', render);
  render();
});
