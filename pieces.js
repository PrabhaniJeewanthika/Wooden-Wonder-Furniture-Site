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

const PHOTO_SIZES = { 'product4.webp': [509, 339], 'images/baby-cot.jpg': [1000, 750] }; // all other photos are 612 x 408

const PIECES = [
  { id: 'bedside-table', type: 'side table', tone: 'dark', room: 'bedroom', name: 'Two-Drawer Bedside Table', text: 'Rounded corners, a rich dark grain and two drawers with small metal knobs.', uses: 'a small table for a lamp, book or phone beside the bed', photo: 'product1.jpg', crop: [70, 190, 290] },
  { id: 'platform-bed', type: 'bed', tone: 'light', room: 'bedroom', name: 'Low Platform Bed', text: 'A wide, low base with a padded headboard. It sits close to the floor on short legs.', uses: 'sleeping in a calm, modern room', photo: 'product3.jpg', crop: [120, 130, 364] },
  { id: 'headboard-bed', type: 'bed', tone: 'dark', room: 'bedroom', name: 'Shelf Headboard Bed', text: 'A long wooden headboard with room beside the pillows for a lamp and a book.', uses: 'sleeping and reading in bed', photo: 'product2.jpg', crop: [0, 90, 240], spot: [118, 215] },
  { id: 'carved-bench', type: 'seat', tone: 'dark', room: 'bedroom', name: 'Carved High Back Bench', text: 'A dark bench with a carved, panelled back and solid sides. It suits the foot of a bed or a hallway.', uses: 'sitting to put on shoes, in a bedroom or hallway', photo: 'carved-bench.jpg' },
  { id: 'sliding-wardrobe', type: 'storage', tone: 'light', room: 'bedroom', name: 'Mirrored Wardrobe', text: 'A wall-wide wardrobe with tall doors, two mirrors, drawers and extra cupboards on top.', uses: 'hanging and storing clothes in a bedroom', photo: 'images/sliding-wardrobe.jpg' },
  { id: 'light-bed', type: 'bed', tone: 'light', room: 'bedroom', name: 'Simple Panel Bed', text: 'A clean, light frame with a plain panel headboard. It suits a calm, bright room.', uses: 'sleeping in a bright, simple bedroom', photo: 'images/light-bed.jpg' },
  { id: 'canopy-bed', type: 'bed', tone: 'dark', room: 'bedroom', name: 'Four Poster Canopy Bed', text: 'Tall turned posts, a carved headboard and a frame for curtains or a net.', uses: 'sleeping in a grand, romantic, traditional bedroom', photo: 'images/canopy-bed.jpg' },
  { id: 'book-nightstand', type: 'side table', tone: 'warm', room: 'bedroom', name: 'Bedside Table with Book Shelf', text: 'An open side for books and magazines, with a top that reaches over the bed.', uses: 'keeping books, tea and a phone beside the bed', photo: 'images/book-nightstand.jpg' },
  { id: 'iron-handle-drawers', type: 'storage', tone: 'dark', room: 'bedroom', name: 'Carved Chest with Iron Handles', text: 'Deep panelled drawers, a carved edge and black iron handles.', uses: 'storing clothes and linen in a traditional bedroom', photo: 'images/iron-handle-drawers.jpg' },
  { id: 'dressing-table', type: 'table', tone: 'dark', room: 'bedroom', name: 'Dressing Table with Mirror', text: 'A large mirror, small shelves for make-up, drawers and a matching stool.', uses: 'doing make-up and getting ready in front of a mirror', photo: 'images/dressing-table.jpg' },
  { id: 'bunk-bed', type: 'bed', tone: 'light', room: 'bedroom', name: 'White Bunk Bed with Drawers', text: 'Two beds in the space of one, with a ladder and storage drawers underneath.', uses: 'two children sharing a small bedroom', photo: 'images/bunk-bed.jpg' },
  { id: 'baby-cot', type: 'bed', tone: 'dark', room: 'bedroom', name: 'Slatted Baby Cot', text: 'A classic cot with slatted sides in a rich, dark finish.', uses: 'a baby sleeping in a nursery', photo: 'images/baby-cot.jpg', crop: [440, 330, 560] },

  { id: 'four-drawer-chest', type: 'storage', tone: 'warm', room: 'livingroom', name: 'Four-Drawer Chest', text: 'A compact chest on angled legs, with round turned handles on every drawer.', uses: 'storing clothes, linen and small things in drawers', photo: 'l1.jpg', crop: [14, 232, 215], spot: [175, 292] },
  { id: 'cushioned-stool', type: 'seat', tone: 'warm', room: 'livingroom', name: 'Cushioned Stool', text: 'A round padded seat on a slim wooden frame. Use it as a footrest or a spare seat.', uses: 'resting feet or an extra guest', photo: 'l1.jpg', crop: [203, 250, 190], spot: [296, 302] },
  { id: 'block-side-table', type: 'side table', tone: 'warm', room: 'livingroom', name: 'Block Side Table', text: 'A solid-looking cube with the grain on show, the right height for a plant or a lamp.', uses: 'a small table for a plant or lamp', photo: 'l1.jpg', crop: [400, 247, 210], spot: [528, 358] },
  { id: 'trestle-table', type: 'table', tone: 'warm', room: 'livingroom', name: 'Curved Trestle Table', text: 'A low, solid table on shaped ends, handy for tea, books and lamps.', uses: 'a coffee table for tea and books in front of a sofa', photo: 'trestle-table.jpg' },
  { id: 'ivory-armchair', type: 'seat', tone: 'light', room: 'livingroom', name: 'Ivory Carved Armchair', text: 'A graceful armchair with curved legs and a pale painted frame, in a classic French style.', uses: 'relaxing in an elegant, classic room', photo: 'ivory-armchair.jpg' },
  { id: 'rocking-chair', type: 'seat', tone: 'warm', room: 'livingroom', name: 'Spindle Back Rocking Chair', text: 'A tall spindle back, wide armrests and long, smooth rockers.', uses: 'reading or relaxing by the window', photo: 'images/rocking-chair.jpg' },
  { id: 'coffee-table', type: 'table', tone: 'dark', room: 'livingroom', name: 'Chunky Coffee Table', text: 'A thick top with rounded corners and an open shelf below for books.', uses: 'a low table in front of the sofa for books and coffee', photo: 'images/coffee-table.jpg' },
  { id: 'tall-bookshelf', type: 'storage', tone: 'warm', room: 'livingroom', name: 'Floor to Ceiling Bookcase', text: 'Tall rows of open shelves in mixed sizes, made to fill a whole wall.', uses: 'a big collection of books in a home library', photo: 'images/tall-bookshelf.jpg' },
  { id: 'tv-stand', type: 'storage', tone: 'light', room: 'livingroom', name: 'Long TV Stand', text: 'Four drawers in the middle and open shelves on both sides, on slim angled legs.', uses: 'putting a television and watching films with family', photo: 'images/tv-stand.jpg' },
  { id: 'nesting-tables', type: 'side table', tone: 'dark', room: 'livingroom', name: 'Set of Three Nesting Tables', text: 'Three tables that slide under each other and come out when guests arrive.', uses: 'extra small tables for guests in a small living room', photo: 'images/nesting-tables.jpg' },
  { id: 'orange-armchair', type: 'seat', tone: 'dark', room: 'livingroom', name: 'Retro Orange Armchair', text: 'A soft orange seat on a dark, angled frame with wooden armrests.', uses: 'a colourful, retro living room', photo: 'images/orange-armchair.jpg' },

  { id: 'natural-edge-table', type: 'table', tone: 'warm', room: 'diningroom', name: 'Natural Edge Dining Table', text: 'A thick top that follows the shape of the timber, on a black metal frame.', uses: 'family meals at a big rustic table', photo: 'product4.webp', crop: [57, 0, 452] },
  { id: 'cane-armchair', type: 'seat', tone: 'dark', room: 'diningroom', name: 'Cane Armchair', text: 'Woven cane seat and back in a black frame, with wide armrests.', uses: 'long dinners in comfort', photo: 'product4.webp', crop: [0, 65, 290] },
  { id: 'tapered-table', type: 'table', tone: 'light', room: 'diningroom', name: 'Tapered Leg Dining Table', text: 'A light, simple table with slanted legs and space for six chairs.', uses: 'family dinners for six people', photo: 'd1.jpg', crop: [130, 120, 380], spot: [385, 232] },
  { id: 'curved-chair', type: 'seat', tone: 'light', room: 'diningroom', name: 'Curved Back Dining Chair', text: 'A curved wooden backrest and a padded grey seat.', uses: 'sitting at the dining table', photo: 'd1.jpg', crop: [180, 224, 240], spot: [288, 250] },
  { id: 'cane-sideboard', type: 'storage', tone: 'light', room: 'diningroom', name: 'Cane Front Sideboard', text: 'Low storage with woven cane doors for plates, glasses and table linen.', uses: 'storing plates and glasses', photo: 'd1.jpg', crop: [345, 130, 245], spot: [535, 238] },
  { id: 'carved-cabinet', type: 'storage', tone: 'dark', room: 'diningroom', name: 'Carved Display Cabinet', text: 'A tall, grand cabinet with carved doors, turned columns and an open shelf for plates and teapots.', uses: 'showing and storing plates in a grand, traditional room', photo: 'carved-cabinet.jpg' },
  { id: 'leather-chair', type: 'seat', tone: 'dark', room: 'diningroom', name: 'Studded Leather Dining Chair', text: 'Brown leather held with round studs, on a sturdy frame with turned legs.', uses: 'formal dinners in a traditional room', photo: 'leather-chair.jpg' },
  { id: 'round-table', type: 'table', tone: 'warm', room: 'diningroom', name: 'Round Dining Table', text: 'A smooth round top on a slatted base, so everyone can reach the middle.', uses: 'small family meals in a small dining room or kitchen', photo: 'images/round-table.jpg' },
  { id: 'six-seat-set', type: 'table', tone: 'warm', room: 'diningroom', name: 'Dining Set with Padded Chairs', text: 'A solid table in a warm red-brown finish with matching high-back chairs.', uses: 'family dinners and guests, with table and chairs together', photo: 'images/six-seat-set.jpg' },
  { id: 'plywood-chair', type: 'seat', tone: 'light', room: 'diningroom', name: 'Curved Plywood Chair', text: 'A gently curved seat and back on a light, simple frame.', uses: 'a modern, minimal dining room', photo: 'images/plywood-chair.jpg' },
  { id: 'bar-stool', type: 'seat', tone: 'light', room: 'diningroom', name: 'Tall Bar Stool', text: 'A round seat on four sturdy legs with footrests at three heights.', uses: 'sitting at a kitchen counter or breakfast bar', photo: 'images/bar-stool.jpg' },

  { id: 'shell-chair', type: 'seat', tone: 'light', room: 'office', name: 'Wooden Shell Desk Chair', text: 'A curved wooden back and padded seat on a wheeled metal base.', uses: 'working at a desk all day', photo: 'o1.jpg', crop: [330, 203, 270], spot: [470, 245] },
  { id: 'metal-frame-desk', type: 'table', tone: 'light', room: 'office', name: 'Metal Frame Desk', text: 'A long wooden top on an open, angled metal frame that leaves room for your legs.', uses: 'working from home at a computer', photo: 'o1.jpg', crop: [205, 190, 230], spot: [342, 228] },
  { id: 'wall-shelving', type: 'storage', tone: 'dark', room: 'office', name: 'Open Wall Shelving', text: 'Square wooden compartments for files, books and a plant or two.', uses: 'storing books and files', photo: 'o1.jpg', crop: [283, 112, 170], spot: [330, 150] },
  { id: 'ladder-chair', type: 'seat', tone: 'light', room: 'office', name: 'Ladder Back Chair', text: 'A light wooden chair with a slatted back and a dark padded seat. Simple enough for any desk.', uses: 'studying at a desk', photo: 'ladder-chair.jpg' },
  { id: 'ribbed-desk', type: 'table', tone: 'dark', room: 'office', name: 'Ribbed Executive Desk', text: 'A wide desk with a ribbed front that looks good from every side.', uses: 'meeting clients in a manager or reception office', photo: 'images/ribbed-desk.jpg' },
  { id: 'black-desk', type: 'table', tone: 'dark', room: 'office', name: 'Black Writing Desk', text: 'A long black desk with soft corners, a slim drawer and round legs.', uses: 'a study room, for homework, writing and studying', photo: 'images/black-desk.jpg' },
  { id: 'card-drawers', type: 'storage', tone: 'warm', room: 'office', name: 'Label Drawer Cabinet', text: 'Rows of small drawers with metal pulls and label holders.', uses: 'sorting documents, stationery and small tools', photo: 'images/card-drawers.jpg' },
  { id: 'picture-shelves', type: 'storage', tone: 'light', room: 'office', name: 'Pair of Picture Shelves', text: 'Two slim wall shelves with a raised front edge that keeps frames in place.', uses: 'showing pictures and small things on an office wall', photo: 'images/picture-shelves.jpg' }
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
