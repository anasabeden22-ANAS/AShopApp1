

//--------------------------------- offcanvas --------------------------------------------------------
// إضافة تأثيرات إضافية للـ offcanvas
document.addEventListener('DOMContentLoaded', function () {
    const offcanvasElement = document.getElementById('offcanvasMenu');
    const offcanvas = new bootstrap.Offcanvas(offcanvasElement);

    // إضافة تأثير عند فتح الـ offcanvas
    offcanvasElement.addEventListener('show.bs.offcanvas', function () {
        console.log('تم فتح القائمة الجانبية');
    });

    // إضافة تأثير عند إغلاق الـ offcanvas
    offcanvasElement.addEventListener('hide.bs.offcanvas', function () {
        console.log('تم إغلاق القائمة الجانبية');
    });

    // إضافة تأثير hover للعناصر
    const menuItems = document.querySelectorAll('.offcanvas-menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateX(-5px)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateX(0)';
        });
    });
});
//---------  offcanvas ^--------------

//------------------------------------------------------------------------------------------------------------
//------------------------------------------------------------------------------------------------------------
//----------- Dark Mode -------------

document.addEventListener('DOMContentLoaded', () => {
    const toggleThemeButton = document.getElementById('toggle-theme');
    const offcanvasMenu = document.getElementById('offcanvasMenu');
    const loadingDiv = document.getElementById('loading');

    // استرجاع حالة الوضع من localStorage
    const darkModeEnabled = localStorage.getItem('dark-mode') === 'true';

    // تفعيل وضع الظلام إذا كان مفعلًا
    if (darkModeEnabled) {
        activateDarkMode();
    }

    toggleThemeButton.addEventListener('click', () => {
        // إظهار رسالة "جاري التحميل"
        loadingDiv.style.display = 'block';

        // تأخير الانتقال للوضع المظلم
        setTimeout(() => {
            activateDarkMode();
            loadingDiv.style.display = 'none'; // إخفاء الرسالة بعد الانتقال
        }, 2000); // تأخير لمدة 1 ثانية (يمكنك تعديلها حسب الحاجة)
    });

    function activateDarkMode() {
        const isDarkMode = document.body.classList.toggle('dark-mode');
        offcanvasMenu.classList.toggle('dark-mode');
        document.querySelectorAll('.card').forEach(card => {
            card.classList.toggle('dark-mode');
        });

        // إضافة الكلاس إلى الأزرار
        const buttons = offcanvasMenu.querySelectorAll('button, a');
        buttons.forEach(button => {
            button.classList.toggle('dark-mode');
        });
        document.querySelector('.navbar').classList.toggle('dark-mode');

        // حفظ حالة الوضع في localStorage
        localStorage.setItem('dark-mode', isDarkMode);
    }
});
//------------ Dark Mode ^ ------------



    //---------------------------- up button  -----------------------------------
        function goToTop() {
            document.documentElement.scrollTop = 0;
        }

        //--------------------------------------------------------
        var up = document.getElementById("upButton");

        window.onscroll = function () { scrollFunction() };

        function scrollFunction() {
            if (document.documentElement.scrollTop > 1000) {
                up.style.display = "block";
            } else {
                up.style.display = "none";
            }
        }
//---------------------------------------------------------------



//-------- fade-in-card1 - تأثير عند تمرير الصفحه  ------------------------------------
// إنشاء الـ Intersection Observer
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // عند رؤية العنصر في الشاشة، نضيف الكلاس "visible"
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // إيقاف المراقبة بعد ظهور العنصر
        }
    });
}, { threshold: 0.2 }); // عند ظهور 50% من العنصر في الشاشة

// مراقبة جميع العناصر التي تحمل الكلاس "fade-in-card1"
const targets = document.querySelectorAll('.fade-in-card1-js');
targets.forEach(target => {
    observer.observe(target);
});
//--------- حركة الاصناف تلقايا carosel  ---------------------------------

const cardContainer = document.getElementById('cardContainer');

// تحريك المحتوى تلقائيًا
setInterval(() => {
    cardContainer.scrollBy({
        top: 0,
        left: 1, // مقدار التمرير لليمين
        behavior: 'smooth'
    });
}, 3); // كل 3 ثواني

//---------------------------------------------------------------