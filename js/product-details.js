// ---------------- قراءة الرابط ----------------
const params = new URLSearchParams(window.location.search);
const cat = params.get("cat");
const id = params.get("id");

// ---------------- مكان عرض التفاصيل ----------------
const container = document.getElementById("productDetails");

// ---------------- اختيار القائمة الصحيحة ----------------
let products = [];
if (cat === "pesticides") products = pesticides.pesticides;
if (cat === "fertilizers") products = fertilizers.fertilizers;
if (cat === "seeds") products = seeds.seeds;

// ---------------- عرض تفاصيل المنتج ----------------
if (cat && id !== null) {
  const product = products[parseInt(id)];
  if (!product) {
    container.innerHTML = "<p>❌ المنتج غير موجود</p>";
  } else {
    document.getElementById("productName").textContent =
  product.variety || product.trade_name || product.name_ar || product.name_en || "تفاصيل المنتج";

container.innerHTML = `
  <div class="product-details-card">
    <img src="${product.image || 'images/no-image.png'}" alt="${product.name_ar}">
    <h2>${product.variety || product.trade_name || product.name_ar || product.name_en}</h2>
    <p><strong>الاسم التجاري:</strong> ${product.trade_name || "غير محدد"}</p>
    <p><strong>الاسم العربي:</strong> ${product.name_ar || "غير محدد"}</p>
    <p><strong>الاسم الإنجليزي:</strong> ${product.name_en || "غير محدد"}</p>
    <p><strong>الشركة:</strong> ${product.company || "غير محدد"}</p>
    <p><strong>المنشأ:</strong> ${product.origin || "غير محدد"}</p>
    <p><strong>السعر:</strong> ${product.price || "غير محدد"}</p>
  </div>
`;


    document.getElementById("desc").innerHTML = `<p>${product.usage || "لا يوجد وصف"}</p>`;
    document.getElementById("specs").innerHTML = `
      <p><strong>المادة الفعالة:</strong> ${product.active || "غير متوفر"}</p>
      <p><strong>التركيز:</strong> ${product.concentration || "غير متوفر"}</p>
      <p><strong>ملاحظات السلامة:</strong> ${product.safety || "لا يوجد"}</p>
    `;
    document.getElementById("alt").innerHTML = `<p>لا توجد بدائل متاحة حالياً.</p>`;

    loadReviews();
  }
}

// ---------------- التقييم بالنجوم ----------------
const stars = document.querySelectorAll("#starRating span");
stars.forEach(star => {
  star.addEventListener("click", () => {
    const value = star.dataset.value;
    document.getElementById("reviewRating").value = value;
    stars.forEach(s => s.classList.remove("selected"));
    for (let i = 0; i < value; i++) {
      stars[i].classList.add("selected");
    }
  });
});

// ---------------- التقييمات والآراء ----------------
function loadReviews() {
  const reviewList = document.getElementById("reviewList");
  const key = `reviews_${cat}_${id}`;
  const reviews = JSON.parse(localStorage.getItem(key) || "[]");

  if (reviews.length === 0) {
    reviewList.innerHTML = "<p>لا توجد تقييمات بعد.</p>";
  } else {
    reviewList.innerHTML = reviews.map(r => `
      <div class="review">
        <p>⭐ ${r.rating}</p>
        <p>${r.text}</p>
      </div>
    `).join("");
  }
}

document.getElementById("reviewForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const rating = document.getElementById("reviewRating").value;
  const text = document.getElementById("reviewText").value;

  if (!rating || !text) return alert("الرجاء اختيار عدد النجوم وكتابة المراجعة");

  const key = `reviews_${cat}_${id}`;
  const reviews = JSON.parse(localStorage.getItem(key) || "[]");

  reviews.push({ rating, text });
  localStorage.setItem(key, JSON.stringify(reviews));

  document.getElementById("reviewForm").reset();
  document.getElementById("reviewRating").value = "";
  stars.forEach(s => s.classList.remove("selected"));
  loadReviews();
});

// ---------------- نظام التقييمات المحسن ----------------
function initRatingSystem() {
    const stars = document.querySelectorAll('.star');
    const ratingInput = document.getElementById('reviewRating');
    
    if (stars.length && ratingInput) {
        stars.forEach(star => {
            star.addEventListener('click', () => {
                const value = star.getAttribute('data-value');
                ratingInput.value = value;
                
                // تحديث المظهر
                stars.forEach(s => {
                    s.classList.remove('active');
                    if (s.getAttribute('data-value') <= value) {
                        s.classList.add('active');
                    }
                });
            });
            
            star.addEventListener('mouseenter', () => {
                const value = star.getAttribute('data-value');
                stars.forEach(s => {
                    s.classList.remove('hover');
                    if (s.getAttribute('data-value') <= value) {
                        s.classList.add('hover');
                    }
                });
            });
            
            star.addEventListener('mouseleave', () => {
                stars.forEach(s => s.classList.remove('hover'));
            });
        });
    }
}

// ---------------- تحميل التقييمات من localStorage ----------------
function loadReviews() {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("cat");
    const id = params.get("id");
    const reviewList = document.getElementById("reviewList");
    
    if (!reviewList) return;
    
    const key = `reviews_${cat}_${id}`;
    const reviews = JSON.parse(localStorage.getItem(key) || "[]");
    
    if (reviews.length === 0) {
        reviewList.innerHTML = "<p class='no-reviews'>لا توجد تقييمات بعد. كن أول من يقيّم هذا المنتج!</p>";
    } else {
        reviewList.innerHTML = reviews.map((review, index) => `
            <div class="review-item">
                <div class="reviewer-info">
                    <span class="reviewer-name">مستخدم ${index + 1}</span>
                    <div class="star-rating">
                        ${getStarsHTML(review.rating)}
                    </div>
                </div>
                <p class="review-text">${review.text}</p>
                <div class="review-date">${review.date || new Date().toLocaleDateString('ar-SA')}</div>
            </div>
        `).join("");
    }
}

function getStarsHTML(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += i <= rating ? '⭐' : '☆';
    }
    return stars;
}

// ---------------- إرسال التقييم ----------------
function setupReviewForm() {
    const reviewForm = document.getElementById("reviewForm");
    
    if (reviewForm) {
        reviewForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const rating = document.getElementById("reviewRating").value;
            const text = document.getElementById("reviewText").value;
            
            if (!rating || !text) {
                showMessage("الرجاء اختيار عدد النجوم وكتابة المراجعة", "error");
                return;
            }
            
            const params = new URLSearchParams(window.location.search);
            const cat = params.get("cat");
            const id = params.get("id");
            
            const key = `reviews_${cat}_${id}`;
            const reviews = JSON.parse(localStorage.getItem(key) || "[]");
            
            reviews.push({
                rating: parseInt(rating),
                text: text,
                date: new Date().toLocaleDateString('ar-SA')
            });
            
            localStorage.setItem(key, JSON.stringify(reviews));
            
            reviewForm.reset();
            document.getElementById("reviewRating").value = "";
            document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
            
            loadReviews();
            showMessage("شكراً لك على تقييمك!", "success");
        });
    }
}

function showMessage(message, type) {
    // إزالة أي رسالة سابقة
    const existingMessage = document.querySelector('.message-banner');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-banner ${type}`;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    // إخفاء الرسالة بعد 3 ثوان
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 3000);
}

// ---------------- تهيئة كل شيء عند تحميل الصفحة ----------------
document.addEventListener('DOMContentLoaded', function() {
    initRatingSystem();
    loadReviews();
    setupReviewForm();
    
    // إضافة أنماط الرسائل
    const messageStyles = document.createElement('style');
    messageStyles.textContent = `
        .message-banner {
            position: fixed;
            top: 70px;
            left: 50%;
            transform: translateX(-50%);
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 2000;
            font-weight: 500;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            max-width: 90%;
            text-align: center;
        }
        
        .message-banner.success {
            background: #4caf50;
            color: white;
        }
        
        .message-banner.error {
            background: #f44336;
            color: white;
        }
        
        .no-reviews {
            text-align: center;
            padding: 20px;
            color: #666;
            font-style: italic;
        }
        
        .dark-theme .no-reviews {
            color: #b0b0b0;
        }
        
        .star {
            cursor: pointer;
            font-size: 1.5rem;
            transition: transform 0.2s;
        }
        
        .star:hover, .star.hover {
            transform: scale(1.2);
        }
        
        .star.active {
            color: #ffc107;
        }
    `;
    document.head.appendChild(messageStyles);
});
