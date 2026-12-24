// Search across every piece and room.
const searchBox = document.createElement('dialog');
searchBox.className = 'search';
searchBox.setAttribute('aria-label', 'Search furniture');
searchBox.innerHTML = `
  <div class="dialog-head">
    <label for="search-input">Search furniture</label>
    <button type="button" class="icon-button" data-close aria-label="Close search"><i class="fas fa-times" aria-hidden="true"></i></button>
  </div>
  <input id="search-input" type="search" autocomplete="off" placeholder="For example: table" autofocus>
  <p class="search-status" role="status"></p>
  <ul class="search-results"></ul>`;
document.body.append(searchBox);

const searchInput = searchBox.querySelector('input');

function runSearch() {
  const words = searchInput.value.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = PIECES.filter(piece => {
    const text = `${piece.name} ${piece.text} ${ROOMS[piece.room].name}`.toLowerCase();
    return words.every(word => text.includes(word));
  });
  const shown = words.length ? matches : [];
  searchBox.querySelector('.search-status').textContent = !words.length
    ? 'Type a piece, a room or a detail such as cane or drawer.'
    : matches.length ? `${matches.length} ${matches.length === 1 ? 'piece' : 'pieces'} found`
    : 'No pieces match that. Try a simpler word, such as bed, chair or desk.';
  searchBox.querySelector('.search-results').innerHTML = shown.map(piece => `
    <li><button type="button" data-search-piece="${piece.id}">${pieceImage(piece)}
      <span><strong>${piece.name}</strong>${ROOMS[piece.room].name}</span></button></li>`).join('');
}
searchInput.addEventListener('input', runSearch);

document.addEventListener('click', event => {
  if (event.target.closest('[data-open-search]')) {
    searchInput.value = '';
    runSearch();
    searchBox.showModal();
  }
  const result = event.target.closest('[data-search-piece]');
  if (result) {
    searchBox.close();
    openPiece(findPiece(result.dataset.searchPiece));
  }
});
