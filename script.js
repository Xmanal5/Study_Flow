
// 1. وظيفة عرض التاريخ والوقت الحالي
function updateDateTime() {
    const now = new Date();
    const dateOptions = {
        weekday: 'long', // اليوم
        year: 'numeric', // السنة
        month: 'long', // الشهر
        day: 'numeric' // اليوم رقميًا
    };
    const timeOptions = {
        hour: '2-digit', // الساعة
        minute: '2-digit', // الدقيقة
        second: '2-digit', // الثانية
        hour12: true // صباحًا/مساءً
    };

    // استخدام اللغة العربية في التنسيق
    const dateString = now.toLocaleDateString('ar-EG', dateOptions);
    const timeString = now.toLocaleTimeString('ar-EG', timeOptions);

    const datetimeElement = document.getElementById('current-datetime');
    if (datetimeElement) {
        datetimeElement.textContent = `التاريخ والوقت الحالي: ${dateString}، الساعة: ${timeString}`;
    }
}

// تحديث التاريخ والوقت كل ثانية
setInterval(updateDateTime, 1000);

document.addEventListener('DOMContentLoaded', updateDateTime);


// ----------------------------------------------------
// 2. وظيفة مؤقت بومودورو لصفحة dashboard.html
// ----------------------------------------------------

//Variables
let timerInterval;
let totalSeconds = 25 * 60; 
let isPaused = true;
let isWorkSession = true; // true = جلسة عمل، false = راحة

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    // إضافة صفر في البداية إذا كان الرقم أقل من 10
    return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
}

function updateDisplay() {
    const displayElement = document.getElementById('timer-display');
    const statusElement = document.getElementById('timer-status');
    
    if (displayElement) {
        displayElement.textContent = formatTime(totalSeconds);
    }
    
    if (statusElement) {
        if (isWorkSession) {
            statusElement.textContent = "جلسة عمل مركّز (25 دقيقة)";
        } else {
            statusElement.textContent = "وقت راحة قصيرة (5 دقائق)";
        }
    }
}

function toggleTimer() {
    const startPauseButton = document.getElementById('start-pause-btn');

    if (isPaused) {
        // بدء المؤقت
        isPaused = false;
        startPauseButton.textContent = 'إيقاف مؤقت';
        startPauseButton.classList.remove('btn-primary');
        startPauseButton.classList.add('btn-secondary');

        timerInterval = setInterval(() => {
            if (totalSeconds > 0) {
                totalSeconds--;
                updateDisplay();
            } else {
                // انتهاء الجلسة
                clearInterval(timerInterval);
                playNotificationSound();
                
                // التبديل بين جلسة العمل والراحة
                if (isWorkSession) {
                    isWorkSession = false; // تبديل إلى راحة
                    totalSeconds = 5 * 60; // 5 دقائق راحة
                    alertMessage("انتهت جلسة العمل! حان وقت الراحة القصيرة.", "success"); // استخدام وظيفة رسالة مخصصة بدلاً من alert()
                } else {
                    isWorkSession = true; // تبديل إلى عمل
                    totalSeconds = 25 * 60; // 25 دقيقة عمل
                    alertMessage("انتهت فترة الراحة! ابدأ جلسة عمل جديدة.", "warning");
                }
                
                isPaused = true;
                startPauseButton.textContent = 'ابدأ الجلسة';
                startPauseButton.classList.remove('btn-secondary');
                startPauseButton.classList.add('btn-primary');
                updateDisplay();
            }
        }, 1000);
    } else {
        // إيقاف الTIMER
        clearInterval(timerInterval);
        isPaused = true;
        startPauseButton.textContent = 'استئناف';
        startPauseButton.classList.remove('btn-secondary');
        startPauseButton.classList.add('btn-primary');
    }
}

function resetTimer() {
    clearInterval(timerInterval);
    isWorkSession = true;
    totalSeconds = 25 * 60;
    isPaused = true;
    updateDisplay();
    
    const startPauseButton = document.getElementById('start-pause-btn');
    if (startPauseButton) {
        startPauseButton.textContent = 'ابدأ الجلسة';
        startPauseButton.classList.remove('btn-secondary');
        startPauseButton.classList.add('btn-primary');
    }
    
    // إزالة رسالة التنبيه إذا كانت موجودة
    const messageContainer = document.getElementById('message-box-container');
    if (messageContainer) messageContainer.innerHTML = '';
}

// وظيفة بديلة لـ alert() لعرض رسالة مخصصة
function alertMessage(message, type) {
    const container = document.getElementById('message-box-container');
    if (!container) return; 

    // إنشاء عنصر الرسالة
    const messageBox = document.createElement('div');
    messageBox.className = `message-box message-${type}`;
    messageBox.innerHTML = `
        <span class="message-text">${message}</span>
        <button class="message-close-btn">X</button>
    `;
    
    // تنسيق بسيط للرسالة 
    messageBox.style.padding = '15px';
    messageBox.style.marginBottom = '10px';
    messageBox.style.borderRadius = '5px';
    messageBox.style.display = 'flex';
    messageBox.style.justifyContent = 'space-between';
    messageBox.style.alignItems = 'center';
    
    if (type === 'success') {
        messageBox.style.backgroundColor = '#d1e7dd';
        messageBox.style.color = '#0f5132';
    } else if (type === 'warning') {
        messageBox.style.backgroundColor = '#fff3cd';
        messageBox.style.color = '#664d03';
    }

    // إغلاق الرسالة عند الضغط على زر الإغلاق
    const closeButton = messageBox.querySelector('.message-close-btn');
    closeButton.style.backgroundColor = 'transparent';
    closeButton.style.border = 'none';
    closeButton.style.cursor = 'pointer';
    closeButton.style.fontWeight = 'bold';
    
    closeButton.addEventListener('click', () => {
        messageBox.remove();
    });

    // إزالة أي رسائل سابقة
    container.innerHTML = '';
    container.appendChild(messageBox);
}

// تشغيل وظيفة عرض الوقت/التاريخ على جميع الصفحات التي تحتوي على الـ ID
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('timer-display')) {
        updateDisplay();
        
        document.getElementById('start-pause-btn').addEventListener('click', toggleTimer);
        document.getElementById('reset-btn').addEventListener('click', resetTimer);
    }
});

function playNotificationSound() {
    console.log("صوت تنبيه! انتهى المؤقت.");
    // نظرًا للقيود، نكتفي بالتنبيه المرئي ورسالة الأخطاء المخصصة.
}