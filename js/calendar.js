
document.addEventListener('DOMContentLoaded', function() {
  const root = document.getElementById('calendar-app');
  root.innerHTML = `
    <div class="page-header"><a href="index.html" class="back-btn">⬅</a><h2>الرزنامة الزراعية الذكية</h2></div>
    <div class="controls">
      <select id="crop"><option>قمح</option><option>طماطم</option><option>ذرة</option></select>
      <select id="region"><option>مرتفعات</option><option>ساحل</option></select>
    </div>
    <div class="search-bar"><input id="searchInput" placeholder="ابحث في المهام..."/><button id="searchBtn">🔍</button></div>
    <div class="week" id="week"></div>
  `;

  const plans = {
    'قمح': [
      {day:'السبت', task:'تهيئة الأرض والحراثة'},
      {day:'الأحد', task:'إضافة سماد فوسفاتي قبل الزراعة'},
      {day:'الإثنين', task:'زراعة وبذار'},
      {day:'الثلاثاء', task:'ريّ أول بعد الزراعة'},
      {day:'الأربعاء', task:'تفقد إنبات ومعايرة كثافة'},
      {day:'الخميس', task:'إزالة أعشاب'}, {day:'الجمعة', task:'راحة/مراقبة'}],
    'طماطم': [
      {day:'السبت', task:'إعداد شتلات وتجهيز خطوط'},
      {day:'الأحد', task:'زراعة شتلات'},
      {day:'الإثنين', task:'ري بالتنقيط ومراقبة رطوبة'},
      {day:'الثلاثاء', task:'تعقيم وقائي فطري خفيف'},
      {day:'الأربعاء', task:'تدعيم وربط النباتات'},
      {day:'الخميس', task:'تسميد NPK'},
      {day:'الجمعة', task:'مكافحة حشرية عند الحاجة'}],
    'ذرة': [
      {day:'السبت', task:'تنعيم تربة وخطوط'},
      {day:'الأحد', task:'بذار الذرة'},
      {day:'الإثنين', task:'ري خفيف'},
      {day:'الثلاثاء', task:'فحص آفات مبكرة'},
      {day:'الأربعاء', task:'تسميد نيتروجيني'},
      {day:'الخميس', task:'إزالة أعشاب'},
      {day:'الجمعة', task:'متابعة عامة'}]
  };

  let current = plans['قمح'].map(x=>Object.assign({}, x, {done:false}));

  function render(){
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    const show = current.filter(t=>!q || (t.day+' '+t.task).toLowerCase().includes(q));
    document.getElementById('week').innerHTML = show.map((t,i)=>`
      <div class="task ${t.done?'done':''}">
        <span>${t.day}: ${t.task}</span>
        <button onclick="toggleTask(${i})">${t.done?'تراجع':'تم'}</button>
      </div>
    `).join('');
  }

  window.toggleTask = function(i){ current[i].done = !current[i].done; render(); }

  document.getElementById('crop').addEventListener('change', function(e){
    current = plans[e.target.value].map(x=>Object.assign({}, x, {done:false}));
    render();
  });

  document.getElementById('searchBtn').addEventListener('click', render);
  document.getElementById('searchInput').addEventListener('input', render);

  render();
});
