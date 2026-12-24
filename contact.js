// Opens the visitor's email app with the message filled in (no backend needed).
(function () {
  const EMAIL = 'ruka@gmail.com';
  const form = document.getElementById('contact-form');
  const name = document.getElementById('contact-name');
  const item = document.getElementById('contact-item');
  const message = document.getElementById('contact-message');
  const status = form.querySelector('.form-status');

  // Room pages link here as contact.html?item=Piece+name
  item.value = new URLSearchParams(location.search).get('item') || '';

  function check(input, text) {
    const ok = input.value.trim() !== '';
    document.getElementById(input.id + '-error').textContent = ok ? '' : text;
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  }

  [name, message].forEach(input => {
    input.addEventListener('input', () => {
      document.getElementById(input.id + '-error').textContent = '';
      input.removeAttribute('aria-invalid');
    });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const nameOk = check(name, 'Add your name so we know who to reply to.');
    const messageOk = check(message, 'Write a short message first.');
    if (!nameOk || !messageOk) {
      (nameOk ? message : name).focus();
      return;
    }

    const about = item.value.trim();
    const subject = about ? 'Question about ' + about : 'Question from the website';
    const body = message.value.trim().replace(/\r?\n/g, '\r\n') + '\r\n\r\n' + name.value.trim();
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Your email app should open now. If it does not, write to ' + EMAIL + '.';
  });
})();
