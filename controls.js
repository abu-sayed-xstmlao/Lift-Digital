const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.main-nav a');

menuToggle?.addEventListener('click', () => {
    mainNav?.classList.toggle('open');
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        mainNav?.classList.remove('open');
    });
});

function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
        alert('Please complete all fields before sending your message.');
        return false;
    }

    alert(`Thanks, ${name}! Your message has been received. We'll reach out soon.`);
    form.reset();
    return false;
}

window.handleContactSubmit = handleContactSubmit;
