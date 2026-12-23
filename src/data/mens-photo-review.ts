// First published room supplies the home card and hero. Portrait offsets are source pixels.
export const mensPhotoReview = {
  "mens-room-two-cots": {
    source: "Modern Floral Bedroom with Marble Headboard.png",
    category: "Rooms", caption: "Two cots with purple floral mattresses beside a wardrobe",
    published: true,
  },
  "mens-room-grey-mattresses": {
    source: "Modern Three-Bedroom Dormitory Interior.png",
    category: "Rooms", caption: "Grey patterned mattresses and a ceiling fan",
    published: true,
  },
  "mens-room-beds-tv": {
    source: "Bright Modern Bedroom with Floral Beds.png",
    category: "Rooms", caption: "Two beds opposite a wall-mounted TV",
    published: true,
  },
  "mens-room-bed-mirror-1": {
    source: "1.2.png",
    category: "Rooms", caption: "Red floral bedding and a mirror on a yellow wall",
    published: true, cardTop: 610,
  },
  "mens-room-door-mirror-2": {
    source: "Minimalist Hallway with Geometric Door and Mirror.png",
    category: "Rooms", caption: "Panelled door and mirror reflecting a wardrobe",
    published: true, cardTop: 380,
  },
  "mens-room-door-mirror-1": {
    source: "1.1.png",
    category: "Rooms", caption: "Dark door and wall mirror reflecting a tripod",
    published: true, cardTop: 330,
  },
  "mens-exterior-building-2": {
    source: "Modern Façade with Utility Lines.png",
    category: "Building", caption: "Pink and grey facade with white window frames",
    published: true, cardTop: 180,
  },
  "mens-room-beds-wardrobe": {
    source: "Bright Floral Dormitory Bedroom.png",
    category: "Rooms", caption: "Floral bedding beside a wooden wardrobe",
    published: false, // Near-duplicate of mens-room-wardrobe.
  },
  "mens-room-red-beds-1": {
    source: "Bright Marble-Headboard Bedroom with Floral Bedspread.png",
    category: "Rooms", caption: "Red mattresses beside patterned curtains",
    published: false, // Plastic wrapping on frames and headboards.
  },
  "mens-room-three-beds": {
    source: "Bright Modern Dormitory Bedroom.png",
    category: "Rooms", caption: "Three beds beneath two windows",
    published: false, // Plastic wrapping on the footboard and headboards.
  },
  "mens-room-red-beds-2": {
    source: "Bright Yellow Bedroom with Floral Bed.png",
    category: "Rooms", caption: "Red mattresses by a curtained window",
    published: false, // Wrapped frames and near-duplicate of mens-room-twin.
  },
  "mens-room-red-mattresses": {
    source: "Modern Bedroom with Marbled Beds.png",
    category: "Rooms", caption: "Red mattresses on dark frames near a wardrobe",
    published: false, // Clear plastic over the mattresses.
  },
  "mens-room-beds-window": {
    source: "Modern Bedroom with Warm Tray Lighting.png",
    category: "Rooms", caption: "Red mattresses below a window beside wardrobes",
    published: false, // Clear plastic over the mattresses.
  },
  "mens-room-bed-mirror-2": {
    source: "Sunny Yellow Bedroom with Floral Bedspread.png",
    category: "Rooms", caption: "Red bedding with folded clothes and a plate",
    published: false, // Near-duplicate of mens-room-bed-mirror-1.
  },
  "mens-exterior-building-1": {
    source: "Vibrant Hostel Facade Beneath Utility Wires.png",
    category: "Building", caption: "Pink and grey facade with signs by the gate",
    published: false, // Phone numbers on signs at the entrance.
  },
  "mens-exterior-entrance": {
    source: "Sri Lakshmi Hostel Entrance Facade.png",
    category: "Building", caption: "Gated entrance with a sign and parked motorcycles",
    published: false, // Phone numbers on the entrance sign.
  },
} as const;
