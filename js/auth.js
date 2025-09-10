const roleSelect = document.getElementById("role");
const extraFields = document.getElementById("extraFields");
const loginModal = document.getElementById("loginModal");

// أدوار لا تحتاج موافقة المدير
const directAccess = ["visitor", "farmer"];

// عند تحميل الصفحة
window.addEventListener("load", () => {
  const role = localStorage.getItem("userRole");

  if (!role) {
    loginModal.style.display = "flex";
  } else {
    setupUI(role);
    loginModal.style.display = "none";
  }
});

// تغيير الحقول حسب نوع الحساب
roleSelect.addEventListener("change", function () {
  const role = this.value;
  extraFields.innerHTML = "";

  switch (role) {
    case "farmer":
      extraFields.innerHTML = `
        <label>الاسم الثلاثي:</label><input type="text" required>
        <label>البريد أو الهاتف:</label><input type="text" required>
        <label>المنطقة/المحافظة:</label><input type="text" required>
      `;
      break;

    case "premium_farmer":
      extraFields.innerHTML = `
        <label>الاسم الثلاثي:</label><input type="text" required>
        <label>البريد أو الهاتف:</label><input type="text" required>
        <label>المنطقة/المحافظة:</label><input type="text" required>
        <label>وسيلة الدفع:</label><input type="text" required>
        <label>خطة الاشتراك:</label>
        <select required>
          <option value="monthly">شهري</option>
          <option value="yearly">سنوي</option>
        </select>
      `;
      break;

    case "retailer":
      extraFields.innerHTML = `
        <label>اسم المتجر:</label><input type="text" required>
        <label>الرخصة التجارية:</label><input type="text" required>
        <label>المنطقة:</label><input type="text" required>
        <label>نوع المنتجات:</label><input type="text" required>
      `;
      break;

    case "distributor":
      extraFields.innerHTML = `
        <label>اسم الشركة:</label><input type="text" required>
        <label>السجل التجاري:</label><input type="text" required>
        <label>نوع المنتجات:</label><input type="text" required>
        <label>المنطقة:</label><input type="text" required>
        <label>بيانات مسؤول الاتصال:</label><input type="text" required>
      `;
      break;

    case "wholesaler":
      extraFields.innerHTML = `
        <label>اسم الشركة:</label><input type="text" required>
        <label>الرخصة التجارية:</label><input type="text" required>
        <label>نطاق التوزيع:</label><input type="text" required>
        <label>عدد الفروع/المخازن:</label><input type="number" required>
      `;
      break;

    case "exclusive":
      extraFields.innerHTML = `
        <label>عقد وكالة:</label><input type="file" required>
        <label>اسم الشركة الأم:</label><input type="text" required>
        <label>الرخصة التجارية:</label><input type="text" required>
        <label>نطاق الحصرية:</label><input type="text" required>
      `;
      break;

    case "engineer":
      extraFields.innerHTML = `
        <label>الاسم الكامل:</label><input type="text" required>
        <label>الشهادة الجامعية:</label><input type="text" required>
        <label>التخصص:</label><input type="text" required>
        <label>سنوات الخبرة:</label><input type="number" required>
      `;
      break;

    case "expert":
      extraFields.innerHTML = `
        <label>الاسم الكامل:</label><input type="text" required>
        <label>الشهادة الجامعية:</label><input type="text" required>
        <label>التخصص:</label><input type="text" required>
        <label>سنوات الخبرة:</label><input type="number" required>
        <label>السيرة الذاتية:</label><input type="file" required>
        <label>شهادات خبرة:</label><input type="file" multiple required>
      `;
      break;

    case "consultant":
      extraFields.innerHTML = `
        <label>الاسم الكامل:</label><input type="text" required>
        <label>المجال:</label><input type="text" required>
        <label>أسعار الجلسات:</label><input type="text" required>
        <label>السيرة الذاتية:</label><input type="file" required>
        <label>شهادات خبرة:</label><input type="file" multiple required>
      `;
      break;
  }
});

// منطق تسجيل الدخول
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const role = roleSelect.value;
  const message = document.getElementById("message");

  if (!role) {
    message.textContent = "الرجاء اختيار نوع الحساب";
    message.style.color = "red";
    return;
  }

  if (directAccess.includes(role)) {
    localStorage.setItem("userRole", role);
    setupUI(role);
    loginModal.style.display = "none";
  } else {
    message.textContent =
      "حسابك قيد المراجعة من قبل مدير النظام. ستتلقى إشعارًا عند التفعيل.";
    message.style.color = "red";
  }
});

// تهيئة الواجهة
// تهيئة الواجهة
function setupUI(role) {
  // إظهار زر تسجيل الخروج
  document.getElementById("logoutBtn").style.display = "inline-flex";

  // إذا لم يكن زائر → أظهر رابط لوحة التحكم
  if (role !== "visitor") {
    document.getElementById("dashboardLink").style.display = "inline-block";
  }
}


// تسجيل الخروج
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("userRole");
  loginModal.style.display = "flex";
  document.getElementById("logoutBtn").style.display = "none";
  document.getElementById("dashboardLink").style.display = "none";
});
