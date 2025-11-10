// script.js — confirm password validation + other checks
const $ = id => document.getElementById(id);

const form = $('registrationForm');
const nameInput = $('name');
const emailInput = $('email');
const phoneInput = $('phone');
const addressInput = $('address');
const passwordInput = $('password');
const confirmPasswordInput = $('confirmPassword');
const successMessage = $('successMessage');

const errors = {
  name: $('nameError'),
  email: $('emailError'),
  phone: $('phoneError'),
  address: $('addressError'),
  password: $('passwordError'),
  confirmPassword: $('confirmPasswordError')
};

const showError = (el, msg) => { el.textContent = msg; el.classList.add('show'); };
const clearError = el => { el.textContent = ''; el.classList.remove('show'); };

const patterns = {
  name: /^[A-Za-z]{20,}$/,     // only letters, min 6 (no spaces)
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // simple valid email
  phone: /^\d{10}$/,          // exactly 10 digits
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#\$%\^&\*()_\-+=\[\]{};:'",.<>\/?\\|`~]).{8,}$/
};

function validateName(){
  const v = nameInput.value.trim();
  if(!v){ showError(errors.name, 'Name required'); return false; }
  if(!patterns.name.test(v)){ showError(errors.name, 'Only letters, min  characters'); return false; }
  clearError(errors.name); return true;
}

function validateEmail(){
  const v = emailInput.value.trim();
  if(!v){ showError(errors.email, 'Email required'); return false; }
  if(!patterns.email.test(v)){ showError(errors.email, 'Enter a valid email'); return false; }
  clearError(errors.email); return true;
}

function validatePhone(){
  const v = phoneInput.value.trim();
  if(!v){ showError(errors.phone, 'Phone required'); return false; }
  if(!patterns.phone.test(v)){ showError(errors.phone, 'Phone must be exactly 10 digits'); return false; }
  clearError(errors.phone); return true;
}

function validateAddress(){
  const v = addressInput.value.trim();
  if(!v){ showError(errors.address, 'Address required'); return false; }
  if(v.length < 10){ showError(errors.address, 'Address must be at least 10 characters'); return false; }
  if(/[<>]/.test(v)){ showError(errors.address, 'Address contains invalid characters'); return false; }
  clearError(errors.address); return true;
}

function validatePassword(){
  const v = passwordInput.value;
  if(!v){ showError(errors.password, 'Password required'); return false; }
  if(!patterns.password.test(v)){ showError(errors.password, 'Min 8 chars: upper, lower, digit and special'); return false; }
  clearError(errors.password); return true;
}

// Confirm password validation: shows error if mismatch
function validateConfirmPassword(){
  const v = confirmPasswordInput.value;
  if(!v){ showError(errors.confirmPassword, 'Please confirm password'); return false; }
  if(v !== passwordInput.value){ showError(errors.confirmPassword, 'Passwords do not match'); return false; }
  clearError(errors.confirmPassword); return true;
}

// Live validation
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
phoneInput.addEventListener('input', () => {
  // keep only digits and limit to 10 chars while typing
  phoneInput.value = phoneInput.value.replace(/\D/g, '').slice(0,10);
  validatePhone();
});
addressInput.addEventListener('input', validateAddress);
passwordInput.addEventListener('input', () => { validatePassword(); if(confirmPasswordInput.value) validateConfirmPassword(); });
confirmPasswordInput.addEventListener('input', validateConfirmPassword);

// Submit handler: validate all and focus first invalid
form.addEventListener('submit', function (e) {
  e.preventDefault();
  successMessage.classList.remove('show');

  const validators = [
    { fn: validateName, el: nameInput },
    { fn: validateEmail, el: emailInput },
    { fn: validatePhone, el: phoneInput },
    { fn: validateAddress, el: addressInput },
    { fn: validatePassword, el: passwordInput },
    { fn: validateConfirmPassword, el: confirmPasswordInput }
  ];

  let firstInvalid = null;
  let allValid = true;

  for(const v of validators){
    if(!v.fn()){
      allValid = false;
      if(!firstInvalid) firstInvalid = v.el;
    }
  }

  if(!allValid){
    if(firstInvalid) firstInvalid.focus();
    return;
  }

  // Demo success (do not log real passwords in production)
  successMessage.classList.add('show');
  console.log('Form submitted (demo):', {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    address: addressInput.value.trim(),
    password: '<<HIDDEN>>'
  });

  // optionally reset the form
  // form.reset();
});
