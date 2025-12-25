// src/validation.ts
export function initValidation() {
    const form = document.getElementById('subscribeForm');
    const emailInput = document.getElementById('email');
    const errorDisplay = document.getElementById('email-error');
    if (!form || !emailInput || !errorDisplay)
        return;
    const validateEmail = () => {
        const value = emailInput.value;
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        if (!isValid) {
            // Встановлюємо ARIA-атрибути помилки
            emailInput.setAttribute('aria-invalid', 'true');
            errorDisplay.textContent = 'Будь ласка, введіть коректну адресу (наприклад, user@mail.com).';
        }
        else {
            emailInput.setAttribute('aria-invalid', 'false');
            errorDisplay.textContent = '';
        }
        return isValid;
    };
    // Перевірка при втраті фокусу
    emailInput.addEventListener('blur', () => {
        if (emailInput.value.length > 0)
            validateEmail();
    });
    // Перевірка при сабміті
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateEmail()) {
            alert('Дякуємо за підписку!');
            form.reset();
            emailInput.setAttribute('aria-invalid', 'false');
        }
        else {
            // Переносимо фокус на поле з помилкою
            emailInput.focus();
        }
    });
}
//# sourceMappingURL=validation.js.map