export function initValidation() {
    const form = document.getElementById('subscribeForm') as HTMLFormElement | null;
    const emailInput = document.getElementById('email') as HTMLInputElement | null;
    const errorDisplay = document.getElementById('email-error') as HTMLElement | null;

    if (!form || !emailInput || !errorDisplay) return;

    const validateEmail = (): boolean => {
        const value = emailInput.value;
        const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

        if (!isValid) {
            // Встановлення ARIA-атрибутів помилки
            emailInput.setAttribute('aria-invalid', 'true');
            errorDisplay.textContent = 'Будь ласка, введіть коректну адресу (наприклад, user@mail.com).';
        } else {
            emailInput.setAttribute('aria-invalid', 'false');
            errorDisplay.textContent = '';
        }
        return isValid;
    };

    // Перевірка при втраті фокусу
    emailInput.addEventListener('blur', () => {
        if (emailInput.value.length > 0) validateEmail();
    });

    // Перевірка при сабміті
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (validateEmail()) {
            alert('Дякуємо за підписку!');
            form.reset();
            emailInput.setAttribute('aria-invalid', 'false');
        } else {
            emailInput.focus();
        }
    });
}