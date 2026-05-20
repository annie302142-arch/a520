document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('travelForm');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const phoneError = document.getElementById('phoneError');
    const emailError = document.getElementById('emailError');

    // Validation patterns
    const phonePattern = /^09\d{8}$/; // Taiwan mobile phone
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    form.addEventListener('submit', (e) => {
        let isValid = true;

        // Phone validation
        if (!phonePattern.test(phoneInput.value)) {
            phoneError.style.display = 'block';
            phoneInput.style.borderColor = 'red';
            isValid = false;
        } else {
            phoneError.style.display = 'none';
            phoneInput.style.borderColor = '#ddd';
        }

        // Email validation
        if (!emailPattern.test(emailInput.value)) {
            emailError.style.display = 'block';
            emailInput.style.borderColor = 'red';
            isValid = false;
        } else {
            emailError.style.display = 'none';
            emailInput.style.borderColor = '#ddd';
        }

        if (!isValid) {
            e.preventDefault();
            return;
        }

        e.preventDefault();
        alert('提交成功！感謝您的參與，我們將儘快聯絡您。您的暑期專屬代碼為: SUNNYPH2026');
        form.reset();
    });

    // Simple scroll animation for nav
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.padding = '10px 50px';
        } else {
            header.style.padding = '20px 50px';
        }
    });
});
