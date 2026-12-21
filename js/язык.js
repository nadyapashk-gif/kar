document.addEventListener('DOMContentLoaded', function() {
  const switcher = document.getElementById('langSwitcher');
  const toggle = document.getElementById('langToggle');
  const currentText = document.querySelector('.lang-switcher__current');
  const items = document.querySelectorAll('.lang-switcher__item');

  // 1. Открытие и закрытие меню
  toggle.addEventListener('click', function(e) {
    e.stopPropagation(); // Предотвращаем закрытие при клике на саму кнопку
    switcher.classList.toggle('is-open');
  });

  // 2. Закрытие при клике в любое другое место
  document.addEventListener('click', function(e) {
    if (!switcher.contains(e.target)) {
      switcher.classList.remove('is-open');
    }
  });

  // 3. Выбор языка из списка
  items.forEach(item => {
    item.addEventListener('click', function(e) {
      e.stopPropagation();
      
      // Получаем текст выбранного языка (например, "English")
      const selectedLang = this.textContent;
      
      // Меняем текст на кнопке
      currentText.textContent = selectedLang;
      
      // Показываем все пункты в списке
      items.forEach(i => i.style.display = 'block');
      
      // Скрываем тот пункт, который только что выбрали (он теперь на кнопке)
      this.style.display = 'none';
      
      // Закрываем меню
      switcher.classList.remove('is-open');
    });
  });

  // 4. Инициализация при загрузке (скрываем "Русский" из списка, т.к. он стоит на кнопке)
  items.forEach(item => {
    if (item.textContent === currentText.textContent) {
      item.style.display = 'none';
    }
  });
});