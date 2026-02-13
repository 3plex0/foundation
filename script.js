const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopup = document.querySelector('.btnLogin-popup');
const iconClose = document.querySelector('.icon-close');

// Switch to Register
registerLink.addEventListener('click', () => {
    wrapper.classList.add('active');
});

// Switch back to Login
loginLink.addEventListener('click', () => {
    wrapper.classList.remove('active');
});

// Login popup
btnPopup.addEventListener('click', () => {
    wrapper.classList.add('active-popup');
});

// icon close
iconClose.addEventListener('click', () => {
    wrapper.classList.remove('active-popup');
});