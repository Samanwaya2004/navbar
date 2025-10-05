const navbar = document.getElementById('navbar');


if (navbar) {
  window.addEventListener('scroll', () => {
    console.log('Scroll position:', window.scrollY); 
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });
} else {
  console.error('Navbar element not found');
}


document.querySelectorAll('.nav-menu a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70, 
        behavior: 'smooth'
      });
    }
  });
});