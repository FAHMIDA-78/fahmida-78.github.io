const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Add assets/profile.jpg to display your own photograph in the hero section.
const portrait = document.getElementById('portrait');
const photo = new Image();
photo.src = 'assets/profile.jpg';
photo.onload = () => {
  portrait.innerHTML = '';
  portrait.style.backgroundImage = `url("${photo.src}")`;
  portrait.style.backgroundSize = 'cover';
  portrait.style.backgroundPosition = 'center 35%';
};
