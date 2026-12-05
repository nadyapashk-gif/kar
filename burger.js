
  document.addEventListener('DOMContentLoaded', function() {
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.querySelector('.header__nav');

    // По клику на бургер добавляем/убираем класс active
    burgerBtn.addEventListener('click', function() {
      this.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Закрываем меню при клике на любую ссылку внутри него
    const navLinks = document.querySelectorAll('.header__nav .nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        burgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  });