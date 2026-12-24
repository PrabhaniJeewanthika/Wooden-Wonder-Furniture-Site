// Every piece shown on the site. Edit names and descriptions here only.
// crop: [x, y, width] of the piece inside its photo, in photo pixels.
// spot: [x, y] of the marker on the room photo, if the piece is in that photo.
const ROOMS = {
  bedroom: { name: 'Bed room', page: 'bedroom.html', photo: 'product2.jpg', alt: 'Bedroom with a wooden headboard and wide timber floor' },
  livingroom: { name: 'Living room', page: 'livingroom.html', photo: 'l1.jpg', alt: 'Living room with a wooden chest, a green stool and plants' },
  diningroom: { name: 'Dining room', page: 'diningroom.html', photo: 'd1.jpg', alt: 'Bright dining room with a wooden table and six chairs' },
  office: { name: 'Office', page: 'office.html', photo: 'o1.jpg', alt: 'Office with wooden desks, plants and green pendant lamps' }
};

const PHOTO_SIZES = { 'product4.webp': [509, 339] }; // all other photos are 612 x 408

const PIECES = [
  { id: 'bedside-table', room: 'bedroom', name: 'Two-Drawer Bedside Table', text: 'Rounded corners, a rich dark grain and two drawers with small metal knobs.', photo: 'product1.jpg', crop: [70, 190, 290] },
  { id: 'platform-bed', room: 'bedroom', name: 'Low Platform Bed', text: 'A wide, low base with a padded headboard. It sits close to the floor on short legs.', photo: 'product3.jpg', crop: [120, 130, 364] },
  { id: 'headboard-bed', room: 'bedroom', name: 'Shelf Headboard Bed', text: 'A long wooden headboard with room beside the pillows for a lamp and a book.', photo: 'product2.jpg', crop: [0, 90, 240], spot: [118, 215] },

  { id: 'four-drawer-chest', room: 'livingroom', name: 'Four-Drawer Chest', text: 'A compact chest on angled legs, with round turned handles on every drawer.', photo: 'l1.jpg', crop: [14, 232, 215], spot: [175, 292] },
  { id: 'cushioned-stool', room: 'livingroom', name: 'Cushioned Stool', text: 'A round padded seat on a slim wooden frame. Use it as a footrest or a spare seat.', photo: 'l1.jpg', crop: [203, 250, 190], spot: [296, 302] },
  { id: 'block-side-table', room: 'livingroom', name: 'Block Side Table', text: 'A solid-looking cube with the grain on show, the right height for a plant or a lamp.', photo: 'l1.jpg', crop: [400, 247, 210], spot: [528, 358] },

  { id: 'natural-edge-table', room: 'diningroom', name: 'Natural Edge Dining Table', text: 'A thick top that follows the shape of the timber, on a black metal frame.', photo: 'product4.webp', crop: [57, 0, 452] },
  { id: 'cane-armchair', room: 'diningroom', name: 'Cane Armchair', text: 'Woven cane seat and back in a black frame, with wide armrests.', photo: 'product4.webp', crop: [0, 65, 290] },
  { id: 'tapered-table', room: 'diningroom', name: 'Tapered Leg Dining Table', text: 'A light, simple table with slanted legs and space for six chairs.', photo: 'd1.jpg', crop: [130, 120, 380], spot: [385, 232] },
  { id: 'curved-chair', room: 'diningroom', name: 'Curved Back Dining Chair', text: 'A curved wooden backrest and a padded grey seat.', photo: 'd1.jpg', crop: [180, 224, 240], spot: [288, 250] },
  { id: 'cane-sideboard', room: 'diningroom', name: 'Cane Front Sideboard', text: 'Low storage with woven cane doors for plates, glasses and table linen.', photo: 'd1.jpg', crop: [345, 130, 245], spot: [535, 238] },

  { id: 'shell-chair', room: 'office', name: 'Wooden Shell Desk Chair', text: 'A curved wooden back and padded seat on a wheeled metal base.', photo: 'o1.jpg', crop: [330, 203, 270], spot: [470, 245] },
  { id: 'metal-frame-desk', room: 'office', name: 'Metal Frame Desk', text: 'A long wooden top on an open, angled metal frame that leaves room for your legs.', photo: 'o1.jpg', crop: [205, 190, 230], spot: [342, 228] },
  { id: 'wall-shelving', room: 'office', name: 'Open Wall Shelving', text: 'Square wooden compartments for files, books and a plant or two.', photo: 'o1.jpg', crop: [283, 112, 170], spot: [330, 150] }
];

const findPiece = id => PIECES.find(piece => piece.id === id);

// Photo cropped to one piece
function pieceImage(piece, alt = '') {
  const [w, h] = PHOTO_SIZES[piece.photo] || [612, 408];
  const [x, y, width] = piece.crop;
  const pct = n => (n * 100).toFixed(2) + '%';
  return `<span class="crop"><img src="${piece.photo}" alt="${alt}" width="${w}" height="${h}"
    style="width:${pct(w / width)};transform:translate(-${pct(x / w)},-${pct(y / h)})"></span>`;
}

const askLink = names => 'contact.html?item=' + encodeURIComponent(names.join(', '));
