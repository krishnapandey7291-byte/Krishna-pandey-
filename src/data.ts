import { MenuItem, Review, GalleryItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // --- STARTERS ---
  {
    id: 's1',
    name: 'Zafrani Paneer Tikka',
    description: 'Cubes of fresh organic cottage cheese marinated in cream, premium Kashmiri saffron, and ground yellow chilies, tandoor-charred to a golden glaze.',
    price: 650,
    category: 'starters',
    tags: ['Vegetarian', 'Signature', 'Gluten Free Option'],
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800',
    prepTime: '12 mins',
    ingredients: ['Cottage Cheese', 'Kashmiri Saffron', 'Yellow Chili', 'Yogurt Marinade', 'Mint Chutney'],
    winePairing: 'Lightly Oaked Chardonnay',
    spicyLevel: 1
  },
  {
    id: 's2',
    name: 'Kashmiri Deggi Mirch Lamb Chops',
    description: 'Prime French-cut lamb cutlets slow-marinated in Greek yogurt, home-ground Kashmiri deggi mirch, green cardamom, and toasted black cumin, charred in our tandoor.',
    price: 1250,
    category: 'starters',
    tags: ['Must Try', 'Tandoori', 'Spicy'],
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800',
    prepTime: '15 mins',
    ingredients: ['French Lamb Chops', 'Kashmiri Chili', 'Mace', 'Nutmeg', 'Greek Yogurt', 'Fresh Mint'],
    winePairing: 'Pinot Noir / Syrah',
    spicyLevel: 2
  },
  {
    id: 's3',
    name: 'Truffle Galouti Kebab',
    description: 'Melt-in-the-mouth smoked minced lamb patties infused with aromatic royal spices and black truffle oil, served on a delicate saffron-brushed sheermal.',
    price: 850,
    category: 'starters',
    tags: ['Chef Signature', 'Melt-in-Mouth'],
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=800',
    prepTime: '10 mins',
    ingredients: ['Minced Lamb', 'Aromatic Potli Masala', 'Black Truffle Oil', 'Clarified Ghee', 'Saffron Sheermal'],
    winePairing: 'Bordeaux Merlot',
    spicyLevel: 1
  },
  {
    id: 's4',
    name: 'Kurkuri Soft-Shell Crab',
    description: 'Delicate coastal soft-shell crab fried in a crisp, gluten-free chickpea batter seasoned with carom (ajwain) seeds, fresh curry leaves, and a touch of lemon-honey glaze.',
    price: 950,
    category: 'starters',
    tags: ['Seafood', 'Gluten Free'],
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800',
    prepTime: '10 mins',
    ingredients: ['Soft-Shell Crab', 'Chickpea Flour', 'Ajwain Seeds', 'Curry Leaves', 'Lemon Honey Glaze'],
    winePairing: 'Off-dry Riesling',
    spicyLevel: 1
  },

  // --- MAIN COURSES ---
  {
    id: 'm1',
    name: 'Royal Shahi Butter Chicken',
    description: 'Tandoor-charred chicken steeped in a velvety, buttery emulsion of vine-ripened tomatoes, organic white butter, raw cashew cream, and hand-crushed kasuri methi.',
    price: 950,
    category: 'mains',
    tags: ['Best Seller', 'Royal Legacy'],
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800',
    prepTime: '18 mins',
    ingredients: ['Charred Chicken', 'San Marzano Tomatoes', 'Raw Cashew Cream', 'Churned White Butter', 'Kasuri Methi'],
    winePairing: 'Viognier / Grenache Blanc',
    spicyLevel: 1
  },
  {
    id: 'm2',
    name: 'Awadhi Lamb Shank Biryani',
    description: 'A masterpiece of the Lucknowi courts. Tender milk-fed lamb shank slow-braised for 12 hours, sealed under a flaky puff pastry dome with aged fragrant basmati rice, rosewater, and edible 24k gold leaf.',
    price: 1450,
    category: 'mains',
    tags: ['Signature', 'Luxury Special'],
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800',
    prepTime: '22 mins',
    ingredients: ['Milk-Fed Lamb Shank', 'Aged Basmati Rice', 'Saffron Strands', 'Rosewater Elixir', '24K Edible Gold'],
    winePairing: 'Bold Cabernet Sauvignon',
    spicyLevel: 2
  },
  {
    id: 'm3',
    name: 'Truffle-Infused Dal Royal Spice',
    description: 'Our pride. Premium black lentils simmered for 36 hours over slow wood fire coal, finished with hand-churned white butter and freshly shaved black truffle.',
    price: 750,
    category: 'mains',
    tags: ['Vegetarian', 'Slow Cooked', 'Truffle Highlight'],
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800',
    prepTime: '15 mins',
    ingredients: ['Urad Dal', 'Organic Cream', 'Slow Smoked Ghee', 'Fresh Black Truffle Shavings'],
    winePairing: 'Pomerol Merlot',
    spicyLevel: 0
  },
  {
    id: 'm4',
    name: 'Malabar Coconut Sea Bass',
    description: 'Wild sea bass fillet pan-seared with crispy skin, resting in an aromatic coastal broth of extracted first-press coconut milk, fresh ginger, raw turmeric, and fresh tamarind.',
    price: 1350,
    category: 'mains',
    tags: ['Seafood', 'Gluten Free'],
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800',
    prepTime: '16 mins',
    ingredients: ['Wild Sea Bass', 'First-Press Coconut Milk', 'Raw Turmeric', 'Tamarind Pulp', 'Fresh Curry Leaves'],
    winePairing: 'Sauvignon Blanc / Sancerre',
    spicyLevel: 1
  },

  // --- DESSERTS ---
  {
    id: 'd1',
    name: 'Saffron Pistachio Shahi Tukda',
    description: 'Ghee-fried brioche soaked in green cardamom-infused condensed milk reduction (rabri), topped with chopped roasted pistachios, almond slivers, and delicate silver varq.',
    price: 450,
    category: 'desserts',
    tags: ['Fusion Accent', 'Sweet Indulgence'],
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800',
    prepTime: '8 mins',
    ingredients: ['Ghee Brioche', 'Thickened Rabri', 'Green Cardamom', 'Pistachios', 'Silver Varq'],
    winePairing: 'Sauternes',
    spicyLevel: 0
  },
  {
    id: 'd2',
    name: 'Royal Golden Leaf Kulfi',
    description: 'Rich, dense churned caramelized milk reduction flavored with rosewater, chopped roasted pistachios, and almond slivers, dressed in a sparkling delicate gold leaf wrapper.',
    price: 480,
    category: 'desserts',
    tags: ['Traditional', 'Chef Favorite'],
    image: 'https://images.unsplash.com/photo-1572383424438-d00a8815a2a3?q=80&w=800',
    prepTime: '5 mins',
    ingredients: ['Reduced Whole Milk', 'Pistachios', 'Almond Slivers', 'Saffron', 'Rosewater', 'Edible Gold Leaf'],
    winePairing: 'Tokaji Aszú',
    spicyLevel: 0
  },

  // --- DRINKS ---
  {
    id: 'dr1',
    name: 'The Royal Old Fashioned',
    description: 'Premium whiskey stirred with organic orange bitters, wild honey nectar, and a splash of smoked cardamom essence, served over a clear hand-carved ice sphere with 24k gold flakes.',
    price: 750,
    category: 'drinks',
    tags: ['Alcoholic', 'House Craft', 'Smoked'],
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800',
    prepTime: '5 mins',
    ingredients: ['Premium Whiskey', 'Orange Bitters', 'Smoked Cardamom Essence', 'Clear Ice Sphere', 'Gold Flakes'],
    spicyLevel: 0
  },
  {
    id: 'dr2',
    name: 'Shahi Rose & Basil Lassi',
    description: 'A luxurious cooling yogurt drink crafted with organic probiotic yogurt, distilled rose extract, sweet basil seed pearls, crushed pistachios, and fresh mint leaves.',
    price: 350,
    category: 'drinks',
    tags: ['Non-Alcoholic', 'Refreshing', 'Traditional'],
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=800',
    prepTime: '4 mins',
    ingredients: ['Probiotic Yogurt', 'Distilled Rose Water', 'Basil Seed Pearls', 'Mint Leaves', 'Pistachios'],
    spicyLevel: 0
  }
];

export const CHEFS_SPECIALS: MenuItem[] = [
  {
    id: 'cs1',
    name: 'Slow-Smoked 24K Gold Lamb Raan',
    description: 'A grand feast fit for emperors. A whole milk-fed leg of lamb massaged with black cumin, royal star anise, ginger zest, and wild mountain honey. Slow-braised for 14 hours and smoked over sandalwood coals, beautifully draped in edible 24k gold foil. Served with delicate saffron naan.',
    price: 5500,
    category: 'mains',
    tags: ['Imperial Special', '24K Gold Leaf', 'Serves 2-3'],
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200',
    prepTime: '30 mins',
    ingredients: ['Whole Leg of Lamb', 'Sandalwood Smoke', 'Black Cumin', 'Star Anise', 'Kashmiri Honey', '24k Gold Foil'],
    winePairing: 'Vintage Bordeaux Grand Cru',
    spicyLevel: 2
  },
  {
    id: 'cs2',
    name: 'Saffron Butter Lobster Masala',
    description: 'Wild lobster tail poached in saffron-infused artisanal butter, folded into a fragrant tomato reduction containing ground mace, nutmeg, and royal spices, topped with a delicate saffron sea foam.',
    price: 2800,
    category: 'mains',
    tags: ['Imperial Special', 'Lobster Highlight', 'Signature'],
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200',
    prepTime: '20 mins',
    ingredients: ['Lobster Tail', 'Artisanal Butter', 'Mace', 'Saffron Infused Butter', 'Royal Spices'],
    winePairing: 'Puligny-Montrachet Burgundy',
    spicyLevel: 1
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Alexander Sterling',
    role: 'Michelin Food Guide Critic',
    comment: 'The Awadhi Lamb Shank Biryani is a sensory triumph. The delicate theatricality of breaking the golden puff pastry lid reveals aromas that carry centuries of royal culinary legacy. An absolute masterclass in flavor precision.',
    rating: 5,
    date: 'June 14, 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150'
  },
  {
    id: 'r2',
    name: 'Lady Camilla Ravenswood',
    role: 'Luxury Lifestyle Magazine',
    comment: 'Royal Spice doesn’t just serve dinner; they curate an unforgettable visual and sensory journey. The black, gold, and crimson ambience feels exceptionally exclusive. The 24K Gold Lamb Raan is a dish everyone must experience once in their life.',
    rating: 5,
    date: 'May 28, 2026',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150'
  },
  {
    id: 'r3',
    name: 'Chef Marcus Vance',
    role: 'Culinary Anthropologist & Author',
    comment: 'I am blown away by the depth of flavor in the 36-hour slow-cooked Dal. Combining authentic wood-fire simmering with shaved black truffles shows incredible culinary intelligence. Truly outstanding!',
    rating: 5,
    date: 'April 02, 2026',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'The Golden Dining Pavilion',
    category: 'ambience',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800'
  },
  {
    id: 'g2',
    title: 'Precision Clay Tandoor Roasting',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800'
  },
  {
    id: 'g3',
    title: 'Saffron Butter Lobster Presentation',
    category: 'dishes',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800'
  },
  {
    id: 'g4',
    title: 'Awadhi Puff Pastry Seal',
    category: 'dishes',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800'
  },
  {
    id: 'g5',
    title: 'The Crimson Executive Lounge',
    category: 'ambience',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=800'
  },
  {
    id: 'g6',
    title: 'Ground Spices and Essential Oils',
    category: 'heritage',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800'
  }
];

export const OPENING_HOURS = [
  { days: 'Monday – Thursday', lunch: '12:00 PM – 3:00 PM', dinner: '6:00 PM – 11:00 PM' },
  { days: 'Friday – Saturday', lunch: '12:00 PM – 3:30 PM', dinner: '6:00 PM – Midnight' },
  { days: 'Sunday', lunch: '12:00 PM – 4:00 PM', dinner: '6:00 PM – 10:30 PM' }
];
