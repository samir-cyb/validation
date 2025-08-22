document.addEventListener('DOMContentLoaded', function() {
    const phoneInput = document.getElementById('phone');
    const ageInput = document.getElementById('age');
    const phoneError = document.getElementById('phone-error');
    const ageError = document.getElementById('age-error');
    const validateBtn = document.getElementById('validate-btn');
    const validationNotification = document.getElementById('validation-notification');
    const notificationIcon = document.getElementById('notification-icon');
    const notificationMessage = document.getElementById('notification-message');
    const notificationDetails = document.getElementById('notification-details');
    
    // Real-time validation for phone
    phoneInput.addEventListener('input', function() {
        const phone = phoneInput.value.trim();
        if (phone === '') {
            phoneError.textContent = '';
            return;
        }
        
        if (!/^\d+$/.test(phone)) {
            phoneError.textContent = 'Phone number must contain only digits';
        } else if (phone.length !== 10) {
            phoneError.textContent = 'Phone number must be exactly 10 digits';
        } else {
            phoneError.textContent = '';
        }
    });
    
    // Real-time validation for age
    ageInput.addEventListener('input', function() {
        const age = ageInput.value.trim();
        if (age === '') {
            ageError.textContent = '';
            return;
        }
        
        if (!/^\d+$/.test(age)) {
            ageError.textContent = 'Age must be a number';
        } else {
            const ageNum = parseInt(age);
            if (ageNum < 18 || ageNum > 60) {
                ageError.textContent = 'Age must be between 18 and 60';
            } else {
                ageError.textContent = '';
            }
        }
    });
    
    // Validate form on button click
    validateBtn.addEventListener('click', function() {
        const phone = phoneInput.value.trim();
        const age = ageInput.value.trim();
        
        let isValid = true;
        let errorDetails = [];
        
        // Validate phone
        if (phone === '') {
            phoneError.textContent = 'Phone number is required';
            isValid = false;
            errorDetails.push('Phone number is required');
        } else if (!/^\d+$/.test(phone)) {
            phoneError.textContent = 'Phone number must contain only digits';
            isValid = false;
            errorDetails.push('Phone number must contain only digits');
        } else if (phone.length !== 10) {
            phoneError.textContent = 'Phone number must be exactly 10 digits';
            isValid = false;
            errorDetails.push('Phone number must be exactly 10 digits');
        } else {
            phoneError.textContent = '';
        }
        
        // Validate age
        if (age === '') {
            ageError.textContent = 'Age is required';
            isValid = false;
            errorDetails.push('Age is required');
        } else if (!/^\d+$/.test(age)) {
            ageError.textContent = 'Age must be a number';
            isValid = false;
            errorDetails.push('Age must be a number');
        } else {
            const ageNum = parseInt(age);
            if (ageNum < 18 || ageNum > 60) {
                ageError.textContent = 'Age must be between 18 and 60';
                isValid = false;
                errorDetails.push('Age must be between 18 and 60');
            } else {
                ageError.textContent = '';
            }
        }
        
        // Show validation notification
        if (isValid) {
            validationNotification.className = 'validation-notification valid visible';
            notificationIcon.textContent = '✓';
            notificationMessage.textContent = 'Validation Successful!';
            notificationDetails.textContent = 'All inputs are valid.';
        } else {
            validationNotification.className = 'validation-notification invalid visible';
            notificationIcon.textContent = '✗';
            notificationMessage.textContent = 'Validation Failed!';
            notificationDetails.textContent = errorDetails.join('. ');
        }
        
        // Auto-hide notification after 5 seconds
        setTimeout(() => {
            validationNotification.classList.remove('visible');
        }, 5000);
    });
});