// تطبيق JavaScript مخصص للهواتف فقط
document.addEventListener('DOMContentLoaded', function() {
  // تحديث سنة حقوق النشر
  document.getElementById('yearSpan').textContent = new Date().getFullYear();
  
  // تحكم في القائمة الجانبية للهاتف
  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.querySelector('.main-nav');
  
  menuToggle.addEventListener('click', function() {
    mainNav.classList.toggle('active');
  });
  
  // إغلاق القائمة عند النقر خارجها
  document.addEventListener('click', function(e) {
    if (!e.target.closest('.main-nav') && !e.target.closest('.menu-toggle')) {
      mainNav.classList.remove('active');
    }
  });
  
  // تمرير سلسل إلى الأقسام
  window.scrollToSections = function() {
    document.getElementById('mainSections').scrollIntoView({ 
      behavior: 'smooth' 
    });
  };
  
  // تحسين تجربة اللمس
  document.addEventListener('touchstart', function() {
    // تحسين الاستجابة لللمس
  }, { passive: true });
  
  // منع التكبير على النقر المزدوج
  let lastTouchEnd = 0;
  document.addEventListener('touchend', function(event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
      event.preventDefault();
    }
    lastTouchEnd = now;
  }, false);
  
  // تحسين شريط البحث للهاتف
  const searchInput = document.getElementById('searchInput');
  const searchClear = document.getElementById('searchClear');
  
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      searchClear.hidden = !this.value;
    });
    
    searchClear.addEventListener('click', function() {
      searchInput.value = '';
      searchClear.hidden = true;
      searchInput.focus();
    });
  }
  
  // زر الكاميرا للبحث بالصورة
  const cameraBtn = document.getElementById('cameraBtn');
  if (cameraBtn) {
    cameraBtn.addEventListener('click', function() {
      alert('ميزة البحث بالصورة ستكون متاحة قريباً');
    });
  }
  
  // إدارة حالة الشبكة
  window.addEventListener('online', function() {
    const banner = document.getElementById('netBanner');
    banner.textContent = 'اتصالك بالإنترنت فعال الآن';
    banner.style.background = '#2a7a2e';
    banner.hidden = false;
    
    setTimeout(() => {
      banner.hidden = true;
    }, 3000);
  });
  
  window.addEventListener('offline', function() {
    const banner = document.getElementById('netBanner');
    banner.textContent = 'أنت غير متصل بالإنترنت حالياً';
    banner.style.background = '#ff4444';
    banner.hidden = false;
  });
  
  // تبديل الوضع الداكن/الفاتح
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      document.body.classList.toggle('dark-theme');
      
      if (document.body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
      } else {
        localStorage.setItem('theme', 'light');
      }
    });
    
    // تحميل النسق المحفوظ
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-theme');
    }
  }
});

// تحسين البحث والكاميرا
document.addEventListener('DOMContentLoaded', function() {
    // ... الكود الحالي ...
    
    // تحسين البحث
    const initSearch = () => {
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        const searchInputList = document.getElementById('searchInputList');
        
        if (searchBtn && searchInput) {
            searchBtn.addEventListener('click', handleSearch);
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleSearch();
            });
        }
        
        if (searchInputList) {
            searchInputList.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleProductListSearch();
            });
        }
    };
    
    const handleSearch = () => {
        const searchInput = document.getElementById('searchInput');
        if (searchInput && searchInput.value.trim()) {
            window.location.href = `product-list.html?search=${encodeURIComponent(searchInput.value.trim())}`;
        }
    };
    
    const handleProductListSearch = () => {
        const searchInput = document.getElementById('searchInputList');
        if (searchInput && searchInput.value.trim()) {
            const urlParams = new URLSearchParams(window.location.search);
            const cat = urlParams.get('cat') || 'all';
            window.location.href = `product-list.html?cat=${cat}&search=${encodeURIComponent(searchInput.value.trim())}`;
        }
    };
    
    // تحسين كاميرا البحث (وهمي للتوضيح)
    const improveCameraSearch = () => {
        const cameraBtn = document.getElementById('cameraBtn');
        if (cameraBtn) {
            cameraBtn.addEventListener('click', function() {
                // محاكاة عمل الكاميرا
                const modal = document.createElement('div');
                modal.className = 'camera-modal';
                modal.innerHTML = `
                    <div class="camera-modal-content">
                        <h3>البحث بالصورة</h3>
                        <p>هذه الميزة قيد التطوير حالياً</p>
                        <p>سيتم إضافتها في التحديثات القادمة</p>
                        <button class="close-camera">موافق</button>
                    </div>
                `;
                document.body.appendChild(modal);
                
                document.querySelector('.close-camera').addEventListener('click', function() {
                    document.body.removeChild(modal);
                });
            });
        }
    };
    
    // تحميل المكونات
    initSearch();
    improveCameraSearch();
});

// إضافة أنماط الكاميرا المؤقتة
const cameraStyles = document.createElement('style');
cameraStyles.textContent = `
    .camera-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 3000;
    }
    
    .camera-modal-content {
        background: white;
        padding: 20px;
        border-radius: 15px;
        text-align: center;
        max-width: 300px;
        width: 80%;
    }
    
    .camera-modal-content h3 {
        color: #2a7a2e;
        margin-bottom: 15px;
    }
    
    .camera-modal-content p {
        margin-bottom: 10px;
        color: #666;
    }
    
    .close-camera {
        background: #2a7a2e;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 20px;
        margin-top: 15px;
        cursor: pointer;
    }
    
    .dark-theme .camera-modal-content {
        background: #2a2a2a;
        color: #e0e0e0;
    }
    
    .dark-theme .camera-modal-content p {
        color: #b0b0b0;
    }
`;
document.head.appendChild(cameraStyles);
