// Every piece shown on the site. Edit names and descriptions here only.
// uses, type and tone are for the AI set picker: it reads what a piece is used for,
// mixes types and matches tones (dark, warm or light wood).
// crop: [x, y, width] of the piece inside its photo, in photo pixels.
// Leave crop out when the photo already shows only that piece.
// spot: [x, y] of the marker on the room photo, if the piece is in that photo.
const ROOMS = {
  bedroom: { name: 'Bed room', page: 'bedroom.html', photo: 'product2.jpg', alt: 'Bedroom with a wooden headboard and wide timber floor' },
  livingroom: { name: 'Living room', page: 'livingroom.html', photo: 'l1.jpg', alt: 'Living room with a wooden chest, a green stool and plants' },
  diningroom: { name: 'Dining room', page: 'diningroom.html', photo: 'd1.jpg', alt: 'Bright dining room with a wooden table and six chairs' },
  office: { name: 'Office', page: 'office.html', photo: 'o1.jpg', alt: 'Office with wooden desks, plants and green pendant lamps' }
};

const PHOTO_SIZES = { 'product4.webp': [509, 339] }; // all other photos are 612 x 408

const PIECES = [
  { id: 'bedside-table', type: 'side table', tone: 'dark', room: 'bedroom', name: 'Two-Drawer Bedside Table', text: 'Rounded corners, a rich dark grain and two drawers with small metal knobs.', uses: 'a small table for a lamp, book or phone beside the bed', photo: 'product1.jpg', crop: [70, 190, 290] },
  { id: 'platform-bed', type: 'bed', tone: 'light', room: 'bedroom', name: 'Low Platform Bed', text: 'A wide, low base with a padded headboard. It sits close to the floor on short legs.', uses: 'sleeping in a calm, modern room', photo: 'product3.jpg', crop: [120, 130, 364] },
  { id: 'headboard-bed', type: 'bed', tone: 'dark', room: 'bedroom', name: 'Shelf Headboard Bed', text: 'A long wooden headboard with room beside the pillows for a lamp and a book.', uses: 'sleeping and reading in bed', photo: 'product2.jpg', crop: [0, 90, 240], spot: [118, 215] },
  { id: 'carved-bench', type: 'seat', tone: 'dark', room: 'bedroom', name: 'Carved High Back Bench', text: 'A dark bench with a carved, panelled back and solid sides. It suits the foot of a bed or a hallway.', uses: 'sitting to put on shoes, in a bedroom or hallway', photo: 'carved-bench.jpg' },

  { id: 'four-drawer-chest', type: 'storage', tone: 'warm', room: 'livingroom', name: 'Four-Drawer Chest', text: 'A compact chest on angled legs, with round turned handles on every drawer.', uses: 'storing clothes, linen and small things in drawers', photo: 'l1.jpg', crop: [14, 232, 215], spot: [175, 292] },
  { id: 'cushioned-stool', type: 'seat', tone: 'warm', room: 'livingroom', name: 'Cushioned Stool', text: 'A round padded seat on a slim wooden frame. Use it as a footrest or a spare seat.', uses: 'resting feet or an extra guest', photo: 'l1.jpg', crop: [203, 250, 190], spot: [296, 302] },
  { id: 'block-side-table', type: 'side table', tone: 'warm', room: 'livingroom', name: 'Block Side Table', text: 'A solid-looking cube with the grain on show, the right height for a plant or a lamp.', uses: 'a small table for a plant or lamp', photo: 'l1.jpg', crop: [400, 247, 210], spot: [528, 358] },
  { id: 'trestle-table', type: 'table', tone: 'warm', room: 'livingroom', name: 'Curved Trestle Table', text: 'A low, solid table on shaped ends, handy for tea, books and lamps.', uses: 'a coffee table for tea and books in front of a sofa', photo: 'trestle-table.jpg' },
  { id: 'ivory-armchair', type: 'seat', tone: 'light', room: 'livingroom', name: 'Ivory Carved Armchair', text: 'A graceful armchair with curved legs and a pale painted frame, in a classic French style.', uses: 'relaxing in an elegant, classic room', photo: 'ivory-armchair.jpg' },

  { id: 'natural-edge-table', type: 'table', tone: 'warm', room: 'diningroom', name: 'Natural Edge Dining Table', text: 'A thick top that follows the shape of the timber, on a black metal frame.', uses: 'family meals at a big rustic table', photo: 'product4.webp', crop: [57, 0, 452] },
  { id: 'cane-armchair', type: 'seat', tone: 'dark', room: 'diningroom', name: 'Cane Armchair', text: 'Woven cane seat and back in a black frame, with wide armrests.', uses: 'long dinners in comfort', photo: 'product4.webp', crop: [0, 65, 290] },
  { id: 'tapered-table', type: 'table', tone: 'light', room: 'diningroom', name: 'Tapered Leg Dining Table', text: 'A light, simple table with slanted legs and space for six chairs.', uses: 'family dinners for six people', photo: 'd1.jpg', crop: [130, 120, 380], spot: [385, 232] },
  { id: 'curved-chair', type: 'seat', tone: 'light', room: 'diningroom', name: 'Curved Back Dining Chair', text: 'A curved wooden backrest and a padded grey seat.', uses: 'sitting at the dining table', photo: 'd1.jpg', crop: [180, 224, 240], spot: [288, 250] },
  { id: 'cane-sideboard', type: 'storage', tone: 'light', room: 'diningroom', name: 'Cane Front Sideboard', text: 'Low storage with woven cane doors for plates, glasses and table linen.', uses: 'storing plates and glasses', photo: 'd1.jpg', crop: [345, 130, 245], spot: [535, 238] },
  { id: 'carved-cabinet', type: 'storage', tone: 'dark', room: 'diningroom', name: 'Carved Display Cabinet', text: 'A tall, grand cabinet with carved doors, turned columns and an open shelf for plates and teapots.', uses: 'showing and storing plates in a grand, traditional room', photo: 'carved-cabinet.jpg' },
  { id: 'leather-chair', type: 'seat', tone: 'dark', room: 'diningroom', name: 'Studded Leather Dining Chair', text: 'Brown leather held with round studs, on a sturdy frame with turned legs.', uses: 'formal dinners in a traditional room', photo: 'leather-chair.jpg' },

  { id: 'shell-chair', type: 'seat', tone: 'light', room: 'office', name: 'Wooden Shell Desk Chair', text: 'A curved wooden back and padded seat on a wheeled metal base.', uses: 'working at a desk all day', photo: 'o1.jpg', crop: [330, 203, 270], spot: [470, 245] },
  { id: 'metal-frame-desk', type: 'table', tone: 'light', room: 'office', name: 'Metal Frame Desk', text: 'A long wooden top on an open, angled metal frame that leaves room for your legs.', uses: 'working from home at a computer', photo: 'o1.jpg', crop: [205, 190, 230], spot: [342, 228] },
  { id: 'wall-shelving', type: 'storage', tone: 'dark', room: 'office', name: 'Open Wall Shelving', text: 'Square wooden compartments for files, books and a plant or two.', uses: 'storing books and files', photo: 'o1.jpg', crop: [283, 112, 170], spot: [330, 150] },
  { id: 'ladder-chair', type: 'seat', tone: 'light', room: 'office', name: 'Ladder Back Chair', text: 'A light wooden chair with a slatted back and a dark padded seat. Simple enough for any desk.', uses: 'studying at a desk', photo: 'ladder-chair.jpg' }
];

const findPiece = id => PIECES.find(piece => piece.id === id);

// Photo cropped to one piece
function pieceImage(piece, alt = '') {
  if (!piece.crop) return `<span class="crop"><img src="${piece.photo}" alt="${alt}" width="1000" height="750" style="width:100%"></span>`;
  const [w, h] = PHOTO_SIZES[piece.photo] || [612, 408];
  const [x, y, width] = piece.crop;
  const pct = n => (n * 100).toFixed(2) + '%';
  return `<span class="crop"><img src="${piece.photo}" alt="${alt}" width="${w}" height="${h}"
    style="width:${pct(w / width)};transform:translate(-${pct(x / w)},-${pct(y / h)})"></span>`;
}

const askLink = names => 'contact.html?item=' + encodeURIComponent(names.join(', '));
