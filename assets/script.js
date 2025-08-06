document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const inputs = form.querySelectorAll('input, select');
    
    // Валидация при изменении полей
    inputs.forEach(input => {
        // Обработчики для полей ввода
        if (input.type !== 'radio' && input.type !== 'checkbox') {
            input.addEventListener('input', validateField);
            input.addEventListener('blur', validateField);
            input.addEventListener('focus', clearError);
        }
        
        // Обработчики для radio и checkbox
        if (input.type === 'radio' || input.type === 'checkbox') {
            input.addEventListener('change', validateForm);
        }
    });
    
    // Валидация отдельного поля
    function validateField(e) {
        const field = e.target;
        const errorElement = field.parentElement.querySelector('.error-message');
        
        if (!field.checkValidity()) {
            showError(field, errorElement);
        } else {
            clearError(field, errorElement);
        }
        
        validateForm();
    }
    
    // Показать ошибку
    function showError(field, errorElement) {
        if (field.validity.valueMissing) {
            errorElement.textContent = 'Это поле обязательно для заполнения';
        } else if (field.validity.typeMismatch) {
            errorElement.textContent = 'Пожалуйста, введите корректный email';
        } else if (field.validity.tooShort) {
            errorElement.textContent = `Минимальная длина: ${field.minLength} символов`;
        } else if (field.validity.patternMismatch) {
            errorElement.textContent = field.title;
        } else if (field.validity.rangeUnderflow || field.validity.rangeOverflow) {
            errorElement.textContent = 'Пожалуйста, введите корректный возраст';
        }
        
        field.classList.add('invalid');
    }
    
    // Очистить ошибку
    function clearError(e) {
        const field = e.target;
        const errorElement = field.parentElement.querySelector('.error-message');
        errorElement.textContent = '';
        field.classList.remove('invalid');
    }
    
    // Валидация всей формы
    function validateForm() {
        const isFormValid = form.checkValidity();
        submitBtn.disabled = !isFormValid;
        return isFormValid;
    }
    
    // Обработчик отправки формы
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            const formData = {
                name: form.name.value,
                email: form.email.value,
                age: form.age.value,
                gender: form.gender.value,
                profession: form.profession.value,
                password: form.password.value,
                agree: form.agree.checked
            };
            
            console.log('Данные формы:', formData);
            form.reset();
            submitBtn.disabled = true;
            alert('Регистрация успешно завершена!');
        }
    });
});