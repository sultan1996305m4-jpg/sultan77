/* Simple state management for Splash -> Login -> OTP (mock) */
const splash = document.getElementById('splash');
const skipBtn = document.getElementById('skipBtn');
const login = document.getElementById('login');
const form = document.getElementById('loginForm');
const otp = document.getElementById('otp');
const phoneInput = document.getElementById('phone');
const phoneDisplay = document.getElementById('phoneDisplay');
const altLogin = document.getElementById('altLogin');
const backBtn = document.getElementById('backBtn');
const verifyBtn = document.getElementById('verifyBtn');

// Auto-hide splash after 2.2s, or on skip
const showLogin = () => {
  splash.classList.add('hidden');
  login.classList.remove('hidden');
};
setTimeout(showLogin, 2200);
skipBtn.addEventListener('click', showLogin);

// Input helpers
phoneInput.addEventListener('input', (e) => {
  // keep only digits
  e.target.value = e.target.value.replace(/\D/g, '').slice(0, 9);
});

// Form submit: validate 9 digits starting with 5, then go to OTP (mock)
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const local = phoneInput.value.trim();
  const isValid = /^5\d{8}$/.test(local);
  if (!isValid) {
    alert('الرجاء إدخال رقم صحيح من 9 أرقام يبدأ بـ 5');
    return;
  }
  // In real integration: call your SMS API here (e.g., Twilio, Unifonic, etc.)
  // fetch('/send-otp', { method: 'POST', body: JSON.stringify({ phone: '+966' + local }) })
  //   .then(...)
  //   .catch(...);

  phoneDisplay.textContent = '+966 ' + local;
  login.classList.add('hidden');
  otp.classList.remove('hidden');
  const digits = document.querySelectorAll('.otp-digit');
  digits[0].focus();
  digits.forEach((d, i) => {
    d.addEventListener('input', () => {
      d.value = d.value.replace(/\D/g, '').slice(0, 1);
      if (d.value && i < digits.length - 1) digits[i + 1].focus();
    });
  });
});

// Back to login
backBtn.addEventListener('click', () => {
  otp.classList.add('hidden');
  login.classList.remove('hidden');
});

// Verify mock
verifyBtn.addEventListener('click', () => {
  // In real integration: verify OTP server-side
  // fetch('/verify-otp', { method: 'POST', body: JSON.stringify({ phone: phoneDisplay.textContent, code }) })
  alert('تم التحقق بنجاح (محاكاة). يمكنك الآن المتابعة داخل التطبيق.');
});

// Placeholder for email login later
altLogin.addEventListener('click', () => {
  alert('سيتم إضافة تسجيل الدخول بالبريد لاحقًا.');
});
