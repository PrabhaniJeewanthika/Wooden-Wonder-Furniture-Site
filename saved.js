// Saved pieces, kept in this browser with localStorage.
const Saved = {
  key: 'wooden-wonder-saved',
  ids: [],
  load() {
    try {
      const stored = JSON.parse(localStorage.getItem(this.key));
      this.ids = Array.isArray(stored) ? stored.filter(findPiece) : [];
    } catch { this.ids = []; }
  },
  has(id) { return this.ids.includes(id); },
  toggle(id) {
    this.ids = this.has(id) ? this.ids.filter(other => other !== id) : [...this.ids, id];
    try { localStorage.setItem(this.key, JSON.stringify(this.ids)); } catch { /* storage blocked: keep for this page */ }
    this.refresh();
  },
  // Bring every save button, the header count and the drawer up to date
  refresh() {
    document.querySelectorAll('[data-save]').forEach(button => {
      const on = this.has(button.dataset.save);
      button.setAttribute('aria-pressed', String(on));
      button.querySelector('i').className = (on ? 'fas' : 'far') + ' fa-heart';
      const label = button.querySelector('.save-label');
      if (label) label.textContent = on ? 'Saved' : 'Save';
    });
    document.querySelectorAll('.saved-count').forEach(el => {
      el.textContent = this.ids.length;
      el.hidden = this.ids.length === 0;
    });
    const pieces = this.ids.map(findPiece);
    savedDrawer.querySelector('.drawer-body').innerHTML = pieces.length
      ? `<ul class="saved-list">${pieces.map(piece => `
          <li>${pieceImage(piece)}
            <div><strong>${piece.name}</strong><span>${ROOMS[piece.room].name}</span>
            <button type="button" class="text-button" data-save-remove="${piece.id}">Remove<span class="sr-only"> ${piece.name}</span></button></div>
          </li>`).join('')}</ul>
        <a class="button" href="${askLink(pieces.map(piece => piece.name))}">Ask about these pieces</a>`
      : `<p>Nothing saved yet. Press the heart on any piece to keep it here while you look around.</p>
        <a class="button" href="livingroom.html">See living room pieces</a>`;
  }
};

const saveButton = (piece, withLabel = false) => `<button type="button" class="save${withLabel ? ' button button-quiet' : ''}"
  data-save="${piece.id}" aria-pressed="false"${withLabel ? '' : ` aria-label="Save ${piece.name}"`}>
  <i class="far fa-heart" aria-hidden="true"></i>${withLabel ? ' <span class="save-label">Save</span>' : ''}</button>`;

const savedDrawer = document.createElement('dialog');
savedDrawer.className = 'drawer';
savedDrawer.setAttribute('aria-labelledby', 'saved-title');
savedDrawer.innerHTML = `
  <div class="dialog-head"><h2 id="saved-title" tabindex="-1">Saved pieces</h2>
    <button type="button" class="icon-button" data-close aria-label="Close saved pieces"><i class="fas fa-times" aria-hidden="true"></i></button></div>
  <div class="drawer-body"></div>`;
document.body.append(savedDrawer);

document.addEventListener('click', event => {
  const save = event.target.closest('[data-save]');
  if (save) Saved.toggle(save.dataset.save);
  const remove = event.target.closest('[data-save-remove]');
  if (remove) {
    Saved.toggle(remove.dataset.saveRemove);
    document.getElementById('saved-title').focus(); // the pressed button is gone
  }
  if (event.target.closest('[data-open-saved]')) savedDrawer.showModal();
});
window.addEventListener('storage', () => { Saved.load(); Saved.refresh(); });

Saved.load();
Saved.refresh();
