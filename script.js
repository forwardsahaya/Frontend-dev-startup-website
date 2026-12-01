const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => 
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
  document.querySelectorAll('.form').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const email = form.querySelector('input[type="email"]');
    if(email && email.checkValidity()) {
        const button = form.querySelector('button');
        const original = button.innerHTML;
        button.textContent = 'Thank you!';
        email.value = '';
        setTimeout(() => button.innerHTML = original, 3000);
    }
    }));