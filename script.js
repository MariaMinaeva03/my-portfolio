var contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        var nameInput = document.getElementById('name');
        var emailInput = document.getElementById('email');
        var subjectInput = document.getElementById('subject');

        var nameError = document.getElementById('nameError');
        var emailError = document.getElementById('emailError');
        var subjectError = document.getElementById('subjectError');

        nameError.textContent = '';
        emailError.textContent = '';
        subjectError.textContent = '';

        var nameValue = nameInput.value;
        var emailValue = emailInput.value;
        var subjectValue = subjectInput.value;

        var isValid = true;

        if (nameValue.length < 2) {
            nameError.textContent = 'Введите имя (минимум 2 символа)';
            isValid = false;
        }

        var atPos = emailValue.indexOf('@');
        var dotPos = emailValue.indexOf('.', atPos + 1);
        if (emailValue.length < 5 || atPos < 1 || dotPos < atPos + 2) {
            emailError.textContent = 'Введите корректный email';
            isValid = false;
        }

        if (subjectValue.length < 3) {
            subjectError.textContent = 'Введите тему сообщения (минимум 3 символа)';
            isValid = false;
        }

        if (isValid === false) {
            return;
        }

        var formData = {
            name: nameValue,
            email: emailValue,
            subject: subjectValue,
            message: document.getElementById('message').value
        };

        console.log('Данные формы:', formData);
    });
}