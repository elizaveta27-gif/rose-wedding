(() => {
  const form = document.getElementById('rsvpForm');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    document.getElementById('formMessage').textContent = 'Отправка ответов в демонстрационной версии не подключена.';
  });
})();
