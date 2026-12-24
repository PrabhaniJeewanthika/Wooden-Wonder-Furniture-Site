// Piece cards, room photos with markers, and the quick view.
const quickView = document.createElement('dialog');
quickView.className = 'quick-view';
quickView.setAttribute('aria-labelledby', 'quick-title');
document.body.append(quickView);

function openPiece(piece) {
  const room = ROOMS[piece.room];
  quickView.innerHTML = `
    ${pieceImage(piece, piece.name)}
    <div class="quick-text">
      <button type="button" class="icon-button" data-close aria-label="Close"><i class="fas fa-times" aria-hidden="true"></i></button>
      <h2 id="quick-title">${piece.name}</h2>
      <p>${piece.text}</p>
      <div class="actions">
        <a class="button" href="${askLink([piece.name])}">Ask about this piece</a>
        ${saveButton(piece, true)}
      </div>
      <a href="${room.page}">See all ${room.name.toLowerCase()} pieces</a>
    </div>`;
  Saved.refresh();
  if (!quickView.open) quickView.showModal();
}

const pieceCard = piece => `
    <li class="piece">
      <button type="button" class="piece-open" data-piece="${piece.id}">
        ${pieceImage(piece)}
        <span class="piece-name">${piece.name}</span>
      </button>
      ${saveButton(piece)}
      <p>${piece.text}</p>
    </li>`;

// <ul data-pieces="bedroom">
document.querySelectorAll('[data-pieces]').forEach(list => {
  list.innerHTML = PIECES.filter(piece => piece.room === list.dataset.pieces).map(pieceCard).join('');
});

// <div data-scene="livingroom">
function drawScene(scene, roomId) {
  const room = ROOMS[roomId];
  const spots = PIECES.filter(piece => piece.room === roomId && piece.spot);
  scene.innerHTML = `<img src="${room.photo}" alt="${room.alt}" width="612" height="408">` + spots.map(piece => `
    <button type="button" class="spot" data-piece="${piece.id}" aria-label="${piece.name}"
      style="left:${piece.spot[0] / 6.12}%;top:${piece.spot[1] / 4.08}%">
      <i class="fas fa-plus" aria-hidden="true"></i><span class="spot-name">${piece.name}</span>
    </button>`).join('');
}
document.querySelectorAll('[data-scene]').forEach(scene => drawScene(scene, scene.dataset.scene));

document.addEventListener('click', event => {
  const opener = event.target.closest('[data-piece]');
  if (opener) openPiece(findPiece(opener.dataset.piece));
});
Saved.refresh();
