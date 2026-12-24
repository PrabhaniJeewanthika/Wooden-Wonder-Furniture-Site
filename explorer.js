// Home page: switch the room photo.
const explorer = document.querySelector('.explorer');
explorer.addEventListener('click', event => {
  const choice = event.target.closest('[data-room]');
  if (!choice) return;
  const room = ROOMS[choice.dataset.room];
  explorer.querySelectorAll('[data-room]').forEach(button => button.setAttribute('aria-pressed', String(button === choice)));
  drawScene(explorer.querySelector('[data-scene]'), choice.dataset.room);
  const link = explorer.querySelector('.explorer-link');
  link.href = room.page;
  link.textContent = `See all ${room.name.toLowerCase()} pieces`;
});
