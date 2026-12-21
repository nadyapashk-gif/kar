const dropdown = document.getElementById('surveyDropdown');
const trigger = document.getElementById('dropdownTrigger');
const text = dropdown.querySelector('.custom-dropdown__text');
const options = dropdown.querySelectorAll('.custom-dropdown__option');

trigger.addEventListener('click', () => {
  dropdown.classList.toggle('is-open');
});

options.forEach(option => {
  option.addEventListener('click', () => {
    text.textContent = option.textContent;
    dropdown.classList.remove('is-open');
  });
});

document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    dropdown.classList.remove('is-open');
  }
});
