// Shows sign in and sign up errors, and changes "Sign in" to "Sign out" once signed in.
fetch('account.php', { cache: 'no-store' })
  .then(response => response.json())
  .then(({ name, errors, old }) => {
    if (name) {
      document.querySelectorAll('.sign-in, .nav-account').forEach(link => {
        link.href = 'logout.php';
        link.textContent = 'Sign out';
        link.title = 'Signed in as ' + name;
      });
    }

    const box = document.querySelector('.form-errors');
    if (!box || !errors.length) return;
    for (const [field, value] of Object.entries(old)) {
      const input = document.getElementById(field);
      if (input) input.value = value;
    }
    box.replaceChildren(...errors.map(error => {
      const line = document.createElement('p');
      line.textContent = error;
      return line;
    }));
  })
  .catch(() => { /* opened without PHP: the pages still work, only accounts do not */ });
