export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'pizzas' | 'burgers-fries' | 'momos-maggie' | 'coffee-drinks' | 'shakes-mojitos';
}

export const fullMenu: MenuItem[] = [
  // 🍕 PIZZAS
  { id: 'p1', name: 'Regular Pizza', price: 190, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p2', name: 'Onion Capsicum Pizza', price: 210, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p3', name: 'Hot and Spicy Pizza', price: 210, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p4', name: 'Mix Vegetable Pizza', price: 220, image: '/pizza.jpg', category: 'pizzas' }, // Matches homepage
  { id: 'p5', name: 'Margarita Pizza', price: 220, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p6', name: 'Corn Cheese Pizza', price: 250, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p7', name: 'Thin Crust Pizza', price: 250, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p8', name: 'Paneer Pizza', price: 280, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p9', name: 'Mushroom Pizza', price: 300, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p10', name: 'Cheese Burst Pizza', price: 320, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p11', name: 'MH25 Special Pizza', price: 320, image: '/pizza.jpg', category: 'pizzas' },
  { id: 'p12', name: 'Large Size Pizza (12inch)', price: 430, image: '/pizza.jpg', category: 'pizzas' },

  // 🍔 BURGERS & FRIES
  { id: 'bf1', name: 'Regular Burger', price: 100, image: '/images/burger-regular.jpg', category: 'burgers-fries' },
  { id: 'bf2', name: 'Cheese Burger', price: 120, image: '/images/burger-cheese.jpg', category: 'burgers-fries' },
  { id: 'bf3', name: 'Chicken Burger', price: 170, image: '/images/burger-chicken.jpg', category: 'burgers-fries' },
  { id: 'bf4', name: 'Regular Fries', price: 100, image: '/images/fries-regular.jpg', category: 'burgers-fries' },
  { id: 'bf5', name: 'Peri Peri Fries', price: 120, image: '/images/fries-periperi.jpg', category: 'burgers-fries' },
  { id: 'bf6', name: 'Cheese Burger + Peri Peri Fries (Combo)', price: 200, image: '/images/combo-burger.jpg', category: 'burgers-fries' },

  // 🥟 MOMOS & MAGGIE
  { id: 'mm1', name: 'Veg Momos', price: 150, image: '/momos.jpg', category: 'momos-maggie' }, // Matches homepage
  { id: 'mm2', name: 'Paneer Momos', price: 170, image: '/momos.jpg', category: 'momos-maggie' },
  { id: 'mm3', name: 'Chicken Momos', price: 180, image: '/momos.jpg', category: 'momos-maggie' },
  { id: 'mm4', name: 'Maggie', price: 60, image: '/images/maggie-plain.jpg', category: 'momos-maggie' },
  { id: 'mm5', name: 'Masala Maggie', price: 70, image: '/images/maggie-masala.jpg', category: 'momos-maggie' },
  { id: 'mm6', name: 'Mix Vegetable Maggie', price: 85, image: '/images/maggie-mixveg.jpg', category: 'momos-maggie' },

  // ☕ COFFEE & COLD DRINKS
  { id: 'cd1', name: 'Hot Coffee', price: 40, image: '/images/coffee-hot.jpg', category: 'coffee-drinks' },
  { id: 'cd2', name: 'Cold Coffee (Small)', price: 70, image: '/cold-coffee.jpg', category: 'coffee-drinks' }, // Matches homepage
  { id: 'cd3', name: 'Cold Coffee (Large)', price: 100, image: '/cold-coffee.jpg', category: 'coffee-drinks' },
  { id: 'cd4', name: 'Crush Cold Coffee', price: 120, image: '/cold-coffee.jpg', category: 'coffee-drinks' },
  { id: 'cd5', name: 'Cold Coffee with Ice-cream', price: 140, image: '/cold-coffee.jpg', category: 'coffee-drinks' },
  { id: 'cd6', name: 'Coca-Cola / Pepsi / Sprite / Thumbs Up / 7Up / Fanta / Limca / Mountain Dew / Maza / Slice', price: 50, image: '/images/cold-drinks.jpg', category: 'coffee-drinks' },
  { id: 'cd7', name: 'Red Bull (small)', price: 160, image: '/images/redbull.jpg', category: 'coffee-drinks' },

  // 🥤 SHAKES & MOJITOS
  { id: 'sm1', name: 'Chocolate Milkshake', price: 130, image: '/images/shake-chocolate.jpg', category: 'shakes-mojitos' },
  { id: 'sm2', name: 'Kit-Kat Shake', price: 120, image: '/images/shake-kitkat.jpg', category: 'shakes-mojitos' },
  { id: 'sm3', name: 'Oreo Shake', price: 120, image: '/images/shake-oreo.jpg', category: 'shakes-mojitos' },
  { id: 'sm4', name: 'Ferrero Rocher Shake', price: 150, image: '/images/shake-ferrero.jpg', category: 'shakes-mojitos' },
  { id: 'sm5', name: 'Dark Chocolate Shake', price: 150, image: '/images/shake-darkchoco.jpg', category: 'shakes-mojitos' },
  { id: 'sm6', name: 'CAD-B / CAD-M Shakes', price: 120, image: '/images/shake-cad.jpg', category: 'shakes-mojitos' },
  { id: 'sm7', name: 'Classic Lemon / Mint / Mojitos (All Fruits)', price: 120, image: '/images/mojito-classic.jpg', category: 'shakes-mojitos' }
];

// Direct mapping hook using the exact base public path strings
export const bestSellers = fullMenu.filter(item => ['p4', 'mm1', 'cd2'].includes(item.id));