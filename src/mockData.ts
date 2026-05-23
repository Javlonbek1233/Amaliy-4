import { Store, ParkingSpace } from './types';

export const STORES_DATABASE: Store[] = [
  {
    id: 'aura-luxury',
    name: 'Aura Luxury',
    category: 'Fashion',
    floor: 1,
    locationCode: 'L1-101',
    gridX: 250,
    gridY: 140,
    color: 'bg-amber-400 text-amber-955 border-amber-300',
    busyLevel: 'Medium',
    crowdPercentage: 55,
    description: 'Armani, Chanel, and Gucci level premier haute couture, tailored suits, bags, and luxury accessories.',
    tags: ['luxury', 'suits', 'gowns', 'perfume', 'premium'],
    isOpen: true,
    closingTime: '22:00',
    deal: {
      title: 'Aura Premium VIP Benefit',
      description: 'Exclusive 35% discount on tailored seasonal velvet jackets & autumn items.',
      code: 'AURA35VIP',
      discountPercent: 35,
      expiry: 'Today'
    },
    popularProducts: [
      { name: 'Velvet Midnight Blazer', price: '$850', rating: 4.9, inStock: true },
      { name: 'Onyx Leather Clutch', price: '$420', rating: 4.8, inStock: true },
      { name: 'Gold-Laced Cyber Brooch', price: '$150', rating: 4.7, inStock: false }
    ]
  },
  {
    id: 'zenith-activewear',
    name: 'Zenith Activewear',
    category: 'Fashion',
    floor: 1,
    locationCode: 'L1-102',
    gridX: 420,
    gridY: 140,
    color: 'bg-emerald-400 text-emerald-955 border-emerald-300',
    busyLevel: 'Low',
    crowdPercentage: 24,
    description: 'Performance athletic wear, high-tech moisture-wicking textiles, compressions, and trail run gears.',
    tags: ['activewear', 'sport', 'yoga', 'shoes', 'running'],
    isOpen: true,
    closingTime: '21:30',
    deal: {
      title: 'Zenith Flight-Knit Offer',
      description: '15% discount on all zero-gravity breathable footwear.',
      code: 'ZENITH15',
      discountPercent: 15,
      expiry: '3 Days'
    },
    popularProducts: [
      { name: 'Bio-Knit Compression Tee', price: '$95', rating: 4.6, inStock: true },
      { name: 'Hydro-Aero Trail Joggers', price: '$140', rating: 4.8, inStock: true },
      { name: 'Elite Pulse Wristband', price: '$45', rating: 4.3, inStock: true }
    ]
  },
  {
    id: 'vanguard-streetwear',
    name: 'Vanguard Streetwear',
    category: 'Fashion',
    floor: 2,
    locationCode: 'L2-205',
    gridX: 250,
    gridY: 120,
    color: 'bg-indigo-400 text-indigo-955 border-indigo-300',
    busyLevel: 'High',
    crowdPercentage: 88,
    description: 'Futuristic streetwear, oversized hoodies, custom LED jackets, and cybernetic aesthetic streetwear.',
    tags: ['streetwear', 'neon', 'hoodies', 'sneakers', 'cyberpunk'],
    isOpen: true,
    closingTime: '23:00',
    deal: {
      title: 'Neo-Cyber Drop Deal',
      description: 'Buy 1 oversized hoodie, get any LED baseball cap 50% off.',
      code: 'VANGUARD50CAP',
      discountPercent: 20,
      expiry: 'Today'
    },
    popularProducts: [
      { name: 'Neo-Tokyo Oversized Hoodie', price: '$220', rating: 4.9, inStock: true },
      { name: 'Hologram-Strap Utility Pack', price: '$110', rating: 4.5, inStock: true },
      { name: 'Cyber-Shield Reflective Vest', price: '$180', rating: 4.7, inStock: true }
    ]
  },
  {
    id: 'enigma-footwear',
    name: 'Enigma Footwear',
    category: 'Fashion',
    floor: 2,
    locationCode: 'L2-206',
    gridX: 520,
    gridY: 120,
    color: 'bg-fuchsia-400 text-fuchsia-955 border-fuchsia-300',
    busyLevel: 'High',
    crowdPercentage: 76,
    description: 'Chic designer luxury shoes, tech-infused lightweight soles, and Italian leather heels.',
    tags: ['shoes', 'heels', 'boots', 'sneakers'],
    isOpen: true,
    closingTime: '22:00',
    deal: {
      title: 'Enigma Signature Discount',
      description: 'Flat $50 off on our signature premium full-grain leather boots.',
      code: 'ENIGMABOOTS',
      discountPercent: 25,
      expiry: 'This Week'
    },
    popularProducts: [
      { name: 'Ascent Laser-Cut Boots', price: '$380', rating: 4.8, inStock: true },
      { name: 'Chronos Smart Sneaker', price: '$290', rating: 4.7, inStock: true },
      { name: 'Stardust Glass Pumps', price: '$490', rating: 4.9, inStock: true }
    ]
  },
  {
    id: 'quantum-labs',
    name: 'Quantum Labs',
    category: 'Tech',
    floor: 1,
    locationCode: 'L1-104',
    gridX: 580,
    gridY: 140,
    color: 'bg-cyan-400 text-cyan-955 border-cyan-300',
    busyLevel: 'Medium',
    crowdPercentage: 45,
    description: 'Luxury tech boutique. Multi-spectral VR headsets, smart home neural nodes, and custom smartphones.',
    tags: ['devices', 'vr', 'smartphones', 'headphones', 'hardware'],
    isOpen: true,
    closingTime: '22:00',
    deal: {
      title: 'Quantum Immersion Offer',
      description: 'Get free wireless acoustic adapters with any VR Glass purchase.',
      code: 'QUANTAcoustics',
      discountPercent: 15,
      expiry: 'Today'
    },
    popularProducts: [
      { name: 'Neural VR Glass Pro', price: '$1,199', rating: 4.9, inStock: true },
      { name: 'Quantum Holo-Band V3', price: '$350', rating: 4.7, inStock: true },
      { name: 'Sonic-Resonance Noise Plugs', price: '$199', rating: 4.8, inStock: true }
    ]
  },
  {
    id: 'aether-cinema',
    name: 'Aether Cinema',
    category: 'Entertainment',
    floor: 2,
    locationCode: 'L2-201',
    gridX: 380,
    gridY: 260,
    color: 'bg-sky-400 text-sky-955 border-sky-300',
    busyLevel: 'High',
    crowdPercentage: 83,
    description: 'Simulated 16K Laser holographic cinema with immersive bio-acoustic recliners.',
    tags: ['movies', 'cinema', 'refreshments', 'holograms'],
    isOpen: true,
    closingTime: '00:30',
    popularProducts: [
      { name: 'VIP Dome Double Ticket', price: '$45', rating: 4.9, inStock: true },
      { name: 'Truffle Glazed Cybercorn Box', price: '$18', rating: 4.4, inStock: true }
    ]
  },
  {
    id: 'cyber-arena',
    name: 'Cyber Arena',
    category: 'Entertainment',
    floor: 2,
    locationCode: 'L2-202',
    gridX: 420,
    gridY: 210,
    color: 'bg-violet-400 text-violet-955 border-violet-300',
    busyLevel: 'Medium',
    crowdPercentage: 51,
    description: 'Multiplayer VR battle arenas, zero-gravity racing rigs, and historic retro holographic arcade cabinets.',
    tags: ['gaming', 'arcade', 'vr', 'esports'],
    isOpen: true,
    closingTime: '23:30',
    deal: {
      title: 'Arena Infinite Token Boost',
      description: 'Get $20 of arcade tokens for free on entering the arena lobby grid.',
      code: 'CYBERBOOST',
      discountPercent: 100,
      expiry: 'Today'
    }
  },
  {
    id: 'nova-sushi-bar',
    name: 'Nova Sushi Bar',
    category: 'Food',
    floor: 0,
    locationCode: 'GF-05',
    gridX: 230,
    gridY: 210,
    color: 'bg-rose-400 text-rose-955 border-rose-300',
    busyLevel: 'High',
    crowdPercentage: 81,
    description: 'Magnetic-glide ultra conveyor belt sushi delivering fresh sashimi & handcrafted maki rolls.',
    tags: ['sushi', 'japanese', 'dining', 'lunch', 'dinner'],
    isOpen: true,
    closingTime: '22:30',
    deal: {
      title: 'Nova Sakura Hours Deal',
      description: '20% discount on all premium Wagyu Nigiri dishes from 15:00 to 18:00.',
      code: 'NOVASAKURA',
      discountPercent: 20,
      expiry: 'Daily'
    },
    menu: [
      { name: 'Stardust Tuna Sashimi Set (5pc)', price: '$28', calories: 240, rating: 4.9 },
      { name: 'Aurora Dragon Spicy Maki Room (8pc)', price: '$19', calories: 420, rating: 4.8, isSpicy: true },
      { name: 'Nano-Crab California Crunch Roll', price: '$16', calories: 380, rating: 4.6 },
      { name: 'Organic Avocado Green Roll', price: '$12', calories: 220, rating: 4.7, isVegetarian: true }
    ]
  },
  {
    id: 'sol-burger',
    name: 'Sol Burger',
    category: 'Food',
    floor: 0,
    locationCode: 'GF-06',
    gridX: 380,
    gridY: 210,
    color: 'bg-orange-400 text-orange-955 border-orange-300',
    busyLevel: 'Low',
    crowdPercentage: 35,
    description: 'Gourmet burgers with solar-seared beef patties, dynamic glaze sauce, and synthetic herb fries.',
    tags: ['burger', 'fries', 'vegan-options', 'draft-drinks'],
    isOpen: true,
    closingTime: '22:00',
    deal: {
      title: 'Sol Galactic Double Match',
      description: 'Upgrade any Sol Patty stacker to full-giant size at no added credits.',
      code: 'SOLUPGRADE',
      discountPercent: 15,
      expiry: 'Today'
    },
    menu: [
      { name: 'Supernova Solar Stacker Burger', price: '$18', calories: 720, rating: 4.8 },
      { name: 'Zenith Organic Shiitake Burger', price: '$16', calories: 540, rating: 4.9, isVegetarian: true },
      { name: 'Cryo-Zest Crispy Synthetic Fries', price: '$7', calories: 340, rating: 4.5, isSpicy: true },
      { name: 'Antimatter Triple Fudge Shake', price: '$8', calories: 480, rating: 4.7 }
    ]
  },
  {
    id: 'nebula-coffee',
    name: 'Nebula Coffee',
    category: 'Food',
    floor: 0,
    locationCode: 'GF-07',
    gridX: 520,
    gridY: 210,
    color: 'bg-purple-400 text-purple-955 border-purple-300',
    busyLevel: 'Medium',
    crowdPercentage: 54,
    description: 'Precision robotic baristas serving gourmet cold brews, custom nitrogen infusions, and premium pastries.',
    tags: ['coffee', 'caffeine', 'breakfast', 'croissant'],
    isOpen: true,
    closingTime: '21:00',
    deal: {
      title: 'Barista Robot Handshake Benefit',
      description: 'Get any organic croissant free with your second Nitro cold brew order.',
      code: 'ROBOBREW',
      discountPercent: 25,
      expiry: 'Daily'
    },
    menu: [
      { name: 'Nitro Cosmic Espresso Shake', price: '$6.50', calories: 120, rating: 4.9 },
      { name: 'Holographic Barista Cappuccino', price: '$5.50', calories: 150, rating: 4.7 },
      { name: 'Matcha Supermoon Croissant', price: '$4.50', calories: 280, rating: 4.6, isVegetarian: true }
    ]
  },
  {
    id: 'gelato-spark',
    name: 'Gelato Spark',
    category: 'Food',
    floor: 0,
    locationCode: 'GF-08',
    gridX: 580,
    gridY: 270,
    color: 'bg-pink-400 text-pink-955 border-pink-300',
    busyLevel: 'Low',
    crowdPercentage: 18,
    description: 'Cryogenic liquid-nitrogen ice cream, edible glitter elements, and hyper-sculpted artisan fruit shapes.',
    tags: ['icecream', 'gelato', 'desserts', 'sweetty'],
    isOpen: true,
    closingTime: '22:00',
    menu: [
      { name: 'Liquid Nitro Stardust Gelato (2 scoops)', price: '$8.50', calories: 210, rating: 4.9, isVegetarian: true },
      { name: 'Helium Sparkling Whipped Parfait', price: '$9.50', calories: 340, rating: 4.5, isVegetarian: true }
    ]
  }
];

export const PARKING_GRID: ParkingSpace[] = [
  // P1 Level
  { id: 'S1-01', level: 'P1', row: 'A', number: 1, status: 'Occupied', x: 120, y: 110 },
  { id: 'S1-02', level: 'P1', row: 'A', number: 2, status: 'Occupied', x: 120, y: 160 },
  { id: 'S1-03', level: 'P1', row: 'A', number: 3, status: 'Available', x: 120, y: 210 },
  { id: 'S1-04', level: 'P1', row: 'A', number: 4, status: 'Occupied', x: 120, y: 260 },
  
  { id: 'S1-05', level: 'P1', row: 'B', number: 8, status: 'Available', x: 260, y: 110 },
  { id: 'S1-06', level: 'P1', row: 'B', number: 9, status: 'Available', x: 260, y: 160 },
  { id: 'S1-07', level: 'P1', row: 'B', number: 10, status: 'Occupied', x: 260, y: 210 },
  { id: 'S1-08', level: 'P1', row: 'B', number: 11, status: 'Reserved', x: 260, y: 260 },
  
  { id: 'S1-09', level: 'P1', row: 'C', number: 15, status: 'Occupied', x: 400, y: 110 },
  { id: 'S1-10', level: 'P1', row: 'C', number: 16, status: 'Available', x: 400, y: 160 },
  { id: 'S1-11', level: 'P1', row: 'C', number: 17, status: 'Available', x: 400, y: 210 },
  { id: 'S1-12', level: 'P1', row: 'C', number: 18, status: 'Occupied', x: 400, y: 260 },

  { id: 'S1-13', level: 'P1', row: 'D', number: 22, status: 'Available', x: 540, y: 110 },
  { id: 'S1-14', level: 'P1', row: 'D', number: 23, status: 'Occupied', x: 540, y: 160 },
  { id: 'S1-15', level: 'P1', row: 'D', number: 24, status: 'Occupied', x: 540, y: 210 },
  { id: 'S1-16', level: 'P1', row: 'D', number: 25, status: 'Available', x: 540, y: 260 },

  // P2 Level
  { id: 'S2-01', level: 'P2', row: 'A', number: 1, status: 'Available', x: 120, y: 110 },
  { id: 'S2-02', level: 'P2', row: 'A', number: 2, status: 'Available', x: 120, y: 160 },
  { id: 'S2-03', level: 'P2', row: 'A', number: 3, status: 'Occupied', x: 120, y: 210 },
  { id: 'S2-04', level: 'P2', row: 'A', number: 4, status: 'Available', x: 120, y: 260 },
  
  { id: 'S2-05', level: 'P2', row: 'B', number: 8, status: 'Available', x: 260, y: 110 },
  { id: 'S2-06', level: 'P2', row: 'B', number: 9, status: 'Occupied', x: 260, y: 160 },
  { id: 'S2-07', level: 'P2', row: 'B', number: 10, status: 'Available', x: 260, y: 210 },
  { id: 'S2-08', level: 'P2', row: 'B', number: 11, status: 'Available', x: 260, y: 260 },
  
  { id: 'S2-09', level: 'P2', row: 'C', number: 15, status: 'Available', x: 400, y: 110 },
  { id: 'S2-10', level: 'P2', row: 'C', number: 16, status: 'Available', x: 400, y: 160 },
  { id: 'S2-11', level: 'P2', row: 'C', number: 17, status: 'Occupied', x: 400, y: 210 },
  { id: 'S2-12', level: 'P2', row: 'C', number: 18, status: 'Available', x: 400, y: 260 },

  { id: 'S2-13', level: 'P2', row: 'D', number: 22, status: 'Occupied', x: 540, y: 110 },
  { id: 'S2-14', level: 'P2', row: 'D', number: 23, status: 'Available', x: 540, y: 160 },
  { id: 'S2-15', level: 'P2', row: 'D', number: 24, status: 'Available', x: 540, y: 210 },
  { id: 'S2-16', level: 'P2', row: 'D', number: 25, status: 'Available', x: 540, y: 260 }
];

export const HOURLY_CROWD_DATA = [
  { hour: '09:00', density: 15, foodCourt: 10, boutiques: 12 },
  { hour: '11:00', density: 40, foodCourt: 35, boutiques: 32 },
  { hour: '13:00', density: 85, foodCourt: 95, boutiques: 60 },
  { hour: '15:00', density: 65, foodCourt: 45, boutiques: 78 },
  { hour: '17:00', density: 75, foodCourt: 55, boutiques: 85 },
  { hour: '19:00', density: 92, foodCourt: 88, boutiques: 95 },
  { hour: '21:00', density: 50, foodCourt: 62, boutiques: 40 },
  { hour: '23:00', density: 15, foodCourt: 20, boutiques: 10 },
];
