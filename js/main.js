/* ملف جافاسكربت واحد لكل الصفحات. كل سطر عليه شرح. */

/* ===== 1) قائمة التنقل المنسدلة في الجوال ===== */
var navToggle = document.getElementById("nav-toggle"); // نجيب زر القائمة من الصفحة بواسطة الـ id
var mainNav = document.getElementById("main-nav"); // نجيب عنصر القائمة نفسه

if (navToggle && mainNav) { // نتأكد أن العنصرين موجودين حتى لا يحدث خطأ
  navToggle.addEventListener("click", function () { // نراقب الضغط على الزر
    var isOpen = mainNav.classList.toggle("open"); // نضيف الصنف open أو نشيله، والنتيجة true إذا انفتحت
    navToggle.setAttribute("aria-expanded", isOpen); // نخبر قارئ الشاشة هل القائمة مفتوحة
  }); // نهاية دالة الضغط
} // نهاية الشرط

/* ===== 2) حاسبة سعر الباقة (صفحة About) ===== */
var calc = document.getElementById("calc"); // نجيب صندوق الحاسبة
var totalText = document.getElementById("calc-total"); // نجيب الفقرة التي تعرض المجموع

if (calc && totalText) { // نكمل فقط إذا الصفحة فيها الحاسبة
  var boxes = calc.querySelectorAll("input[type='checkbox']"); // نجيب كل مربعات الاختيار

  boxes.forEach(function (box) { // نمر على كل مربع
    box.addEventListener("change", function () { // نراقب تغيير الاختيار (تحديد أو إلغاء)
      var total = 0; // نبدأ المجموع من صفر
      boxes.forEach(function (b) { // نمر على كل المربعات من جديد
        if (b.checked) { // إذا المربع محدد
          total = total + Number(b.getAttribute("data-price")); // نقرأ السعر من data-price ونجمعه
        } // نهاية الشرط
      }); // نهاية الحلقة
      totalText.textContent = "المجموع: " + total.toLocaleString("en-US") + " دينار"; // نعرض المجموع مع فواصل الآلاف
    }); // نهاية دالة التغيير
  }); // نهاية حلقة المربعات
} // نهاية شرط وجود الحاسبة

/* ===== 3) التحقق من نموذج التواصل (صفحة Contact) ===== */
var form = document.getElementById("contact-form"); // نجيب النموذج

function showError(fieldId, text) { // دالة تعرض رسالة خطأ تحت الحقل
  document.getElementById(fieldId + "-error").textContent = text; // نكتب النص داخل فقرة الخطأ
} // نهاية الدالة

if (form) { // نكمل فقط إذا الصفحة فيها النموذج
  form.addEventListener("submit", function (event) { // نراقب إرسال النموذج
    event.preventDefault(); // نمنع الإرسال الفعلي لأن الموقع بدون سيرفر
    var valid = true; // نفترض أن كل شيء صحيح في البداية

    var name = document.getElementById("name").value.trim(); // نقرأ الاسم ونشيل الفراغات
    var email = document.getElementById("email").value.trim(); // نقرأ البريد
    var subject = document.getElementById("subject").value.trim(); // نقرأ الموضوع
    var message = document.getElementById("message").value.trim(); // نقرأ الرسالة

    showError("name", ""); // نمسح رسالة خطأ الاسم القديمة
    showError("email", ""); // نمسح رسالة خطأ البريد القديمة
    showError("subject", ""); // نمسح رسالة خطأ الموضوع القديمة
    showError("message", ""); // نمسح رسالة خطأ الرسالة القديمة
    document.getElementById("form-success").classList.add("hidden"); // نخفي رسالة النجاح القديمة

    if (name.length < 2) { // إذا الاسم أقل من حرفين
      showError("name", "اكتبي اسمك (حرفان على الأقل)."); // نعرض الخطأ
      valid = false; // النموذج غير صحيح
    } // نهاية شرط الاسم

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // نمط بسيط للبريد: نص@نص.نص
    if (!emailPattern.test(email)) { // إذا البريد لا يطابق النمط
      showError("email", "اكتبي بريداً صحيحاً مثل name@example.com"); // نعرض الخطأ
      valid = false; // النموذج غير صحيح
    } // نهاية شرط البريد

    if (subject.length < 3) { // إذا الموضوع قصير
      showError("subject", "اكتبي موضوع الرسالة (3 أحرف على الأقل)."); // نعرض الخطأ
      valid = false; // النموذج غير صحيح
    } // نهاية شرط الموضوع

    if (message.length < 10) { // إذا الرسالة قصيرة
      showError("message", "اكتبي رسالتك (10 أحرف على الأقل)."); // نعرض الخطأ
      valid = false; // النموذج غير صحيح
    } // نهاية شرط الرسالة

    if (valid) { // إذا كل الحقول صحيحة
      document.getElementById("form-success").classList.remove("hidden"); // نظهر رسالة النجاح
      form.reset(); // نفرغ الحقول
    } // نهاية شرط النجاح
  }); // نهاية دالة الإرسال
} // نهاية شرط وجود النموذج
