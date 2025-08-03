// گرفتن المنت های html از صفحه با id های مشخص
const contactForm = document.getElementById("contactForm");  // فرم ورود مخاطب
const nameInput = document.getElementById("nameInput");      // ورودی نام
const emailInput = document.getElementById("emailInput");    // ورودی ایمیل
const phoneInput = document.getElementById("phoneInput");    // ورودی شماره تلفن
const addContactBtn = document.getElementById("addContactBtn"); // دکمه افزودن مخاطب (داخل فرم)
const contactList = document.getElementById("contactList");  // لیست مخاطبین برای نمایش
const searchInput = document.getElementById("searchInput");  // ورودی جستجو

// آرایه‌ای برای نگهداری تمام مخاطبین، هر مخاطب به صورت یک شیء ذخیره می‌شود
let contacts = [];

// تابع بارگذاری مخاطبین از Local Storage (حافظه مرورگر)
// اگر مخاطبی ذخیره شده باشد، آن را بارگذاری و به آرایه contacts اختصاص می‌دهد
function loadContacts() {
  const data = localStorage.getItem("contacts");  // گرفتن رشته ذخیره شده
  if (data) contacts = JSON.parse(data);          // تبدیل رشته JSON به آرایه و ذخیره در contacts
}

// تابع ذخیره مخاطبین در Local Storage
// آرایه contacts را به رشته JSON تبدیل و ذخیره می‌کند
function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

// تابع رندر کردن (نمایش) مخاطبین در صفحه با امکان فیلتر کردن بر اساس متن جستجو
function renderContacts(filter = "") {
  contactList.innerHTML = ""; // پاک کردن محتوای قبلی لیست مخاطبین

  // فیلتر کردن مخاطبین بر اساس متن وارد شده در جستجو
  // اگر نام، ایمیل یا شماره تلفن مخاطب شامل متن جستجو باشد، آن را نمایش می‌دهیم
  const filteredContacts = contacts.filter(c => 
    c.name.includes(filter) || c.email.includes(filter) || c.phone.includes(filter)
  );

  // برای هر مخاطب فیلتر شده یک عنصر لیست (li) می‌سازیم و به صفحه اضافه می‌کنیم
  filteredContacts.forEach(contact => {
    const li = document.createElement("li"); // ایجاد یک عنصر li جدید
    li.className = "list-group-item d-flex justify-content-between align-items-center"; // کلاس‌های بوت استرپ برای استایل

    // تنظیم محتویات لیست شامل نام، ایمیل، شماره و دکمه‌های ویرایش و حذف
    li.innerHTML = `
      <div>
        <strong>${contact.name}</strong><br/>
        <small>${contact.email} | ${contact.phone}</small>
      </div>
      <div>
        <button class="btn btn-sm btn-warning me-1" onclick="editContact(${contact.id})">ویرایش</button>
        <button class="btn btn-sm btn-danger" onclick="deleteContact(${contact.id})">حذف</button>
      </div>
    `;

    // اضافه کردن این آیتم به لیست کلی
    contactList.appendChild(li);
  });
}


// افزودن مخاطب جدید هنگام ارسال فرم
contactForm.addEventListener("submit", function(e) {
  e.preventDefault();  // جلوگیری از رفتار پیش‌فرض فرم (رفرش صفحه)

  // اعتبارسنجی فرم (اگر فیلدها خالی یا نادرست باشند)
  if (!contactForm.checkValidity()) {
    contactForm.classList.add("was-validated"); // نمایش پیام‌های اعتبارسنجی بوت‌استرپ
    return; // اگر فرم معتبر نباشد، ادامه اجرا را متوقف کن
  }

  // ساخت شیء مخاطب جدید با اطلاعات وارد شده در فرم
  const newContact = {
    id: Date.now(),             // شناسه یکتا با استفاده از زمان فعلی (میلی‌ثانیه)
    name: nameInput.value.trim(),  // نام مخاطب (با حذف فاصله اضافی)
    email: emailInput.value.trim(),// ایمیل مخاطب
    phone: phoneInput.value.trim() // شماره تلفن مخاطب
  };

  contacts.push(newContact); // اضافه کردن مخاطب جدید به آرایه
  saveContacts();            // ذخیره آرایه بروزرسانی شده در لوکال استورج
  renderContacts();          // رندر دوباره لیست مخاطبین برای نمایش تغییرات

  contactForm.reset();       // خالی کردن فرم بعد از اضافه شدن مخاطب
  contactForm.classList.remove("was-validated"); // حذف کلاس اعتبارسنجی برای فرم
});

// جستجوی مخاطبین هنگام تایپ در فیلد جستجو
searchInput.addEventListener("input", function() {
  // رندر کردن مخاطبین فیلتر شده بر اساس مقدار ورودی
  renderContacts(this.value.trim());
});

// تابع ویرایش مخاطب با شناسه مشخص
function editContact(id) {
  const contact = contacts.find(c => c.id === id); // پیدا کردن مخاطب مورد نظر با id
  if (!contact) return; // اگر مخاطب پیدا نشد، هیچ کاری نکن

  // گرفتن نام جدید از کاربر
  const newName = prompt("نام جدید:", contact.name);
  if (newName === null || newName.trim() === "") return; // اگر لغو شد یا خالی بود، خروج

  // گرفتن ایمیل جدید از کاربر
  const newEmail = prompt("ایمیل جدید:", contact.email);
  if (newEmail === null || newEmail.trim() === "") return;

  // گرفتن شماره تلفن جدید از کاربر
  const newPhone = prompt("شماره تلفن جدید:", contact.phone);
  if (newPhone === null || newPhone.trim() === "") return;

  // ذخیره اطلاعات جدید در آرایه مخاطبین
  contact.name = newName.trim();
  contact.email = newEmail.trim();
  contact.phone = newPhone.trim();

  saveContacts();   // ذخیره تغییرات در لوکال استورج
  renderContacts(); // نمایش بروزرسانی شده
}

// حذف مخاطب با شناسه مشخص
function deleteContact(id) {
  // فیلتر کردن آرایه مخاطبین و حذف مخاطبی که id آن برابر id داده شده است
  contacts = contacts.filter(c => c.id !== id);
  saveContacts();   // ذخیره آرایه جدید بدون مخاطب حذف شده
  renderContacts(); // رندر مجدد لیست مخاطبین
}

// بارگذاری مخاطبین و رندر اولیه هنگام باز شدن صفحه
loadContacts();
renderContacts();
