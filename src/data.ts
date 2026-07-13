/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, GalleryItem, EventItem, SpecialOffer, Review } from './types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Pizza
  {
    id: 'pizza-1',
    name: 'Bliss Crown Signature Pizza',
    description: 'Golden crust filled with premium cheese, grilled chicken chunks, onion, bell pepper, and our secret Bliss white sauce.',
    category: 'Pizza',
    price: 2450,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
    calories: 850,
    spicyLevel: 1,
    isPopular: true,
    isChefRecommended: true
  },
  {
    id: 'pizza-2',
    name: 'Fiery Tikka Delight Pizza',
    description: 'Spicy chicken tikka chunks, hot jalapeños, onions, mozzarella, drizzled with sriracha and garlic mayo.',
    category: 'Pizza',
    price: 1980,
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&q=80&w=600',
    calories: 910,
    spicyLevel: 3,
    isPopular: false,
    isChefRecommended: false
  },
  
  // Burger
  {
    id: 'burger-1',
    name: 'Bliss Charcoal Monster Burger',
    description: 'Flame-grilled double beef patty, charcoal brioche bun, mature cheddar, caramelised onions, crispy turkey bacon, and house BBQ sauce.',
    category: 'Burger',
    price: 1650,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600',
    calories: 1100,
    spicyLevel: 0,
    isPopular: true,
    isChefRecommended: true
  },
  {
    id: 'burger-2',
    name: 'Spicy Crunchy Zinger Supreme',
    description: 'Double fried crunchy chicken breast fillet dipped in hot glaze, iceberg lettuce, Swiss cheese, and spicy mayo.',
    category: 'Burger',
    price: 1250,
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?auto=format&fit=crop&q=80&w=600',
    calories: 950,
    spicyLevel: 2,
    isPopular: true,
    isChefRecommended: false
  },

  // Steak
  {
    id: 'steak-1',
    name: 'Prime Black Angus Ribeye',
    description: 'Flame-broiled ribeye steak (350g) with garlic butter, served with truffle mashed potatoes and cream of mushroom peppercorn sauce.',
    category: 'Steak',
    price: 4950,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    calories: 1200,
    spicyLevel: 0,
    isPopular: true,
    isChefRecommended: true
  },
  {
    id: 'steak-2',
    name: 'Sizzling Garlic Herb Chicken Steak',
    description: 'Double grilled chicken breasts served on a sizzling skillet, covered with creamy garlic herb sauce and seasonal grilled vegetables.',
    category: 'Steak',
    price: 2950,
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
    calories: 780,
    spicyLevel: 1,
    isPopular: false,
    isChefRecommended: false
  },

  // Pasta
  {
    id: 'pasta-1',
    name: 'Truffle Mushroom Fettuccine',
    description: 'Rich creamy white truffle and porcini sauce, freshly made fettuccine, shaved parmesan, topped with grilled chicken.',
    category: 'Pasta',
    price: 1850,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=600',
    calories: 820,
    spicyLevel: 0,
    isPopular: true,
    isChefRecommended: false
  },

  // BBQ
  {
    id: 'bbq-1',
    name: 'Kasturi Seekh Kabab Platter',
    description: '6 pieces of tender, melt-in-the-mouth chicken kababs marinated in cream, green cardamoms, and cashews, grilled to charcoal perfection.',
    category: 'BBQ',
    price: 1950,
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=600',
    calories: 680,
    spicyLevel: 1,
    isPopular: false,
    isChefRecommended: true
  },

  // Chinese
  {
    id: 'chinese-1',
    name: 'Bliss Szechuan Sizzling Chicken',
    description: 'Stir-fried sliced chicken breast with dry red chilies, bell peppers, cashews, and authentic spicy Szechuan sauce. Served with egg fried rice.',
    category: 'Chinese',
    price: 1750,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=600',
    calories: 740,
    spicyLevel: 2,
    isPopular: true,
    isChefRecommended: false
  },

  // Sandwiches
  {
    id: 'sandwich-1',
    name: 'Ultimate Cafe Bliss Club Sandwich',
    description: 'Three layers of toasted bread packed with grilled chicken breast, fried egg, smoked turkey, cheddar cheese, tomato, and Bliss mustard glaze.',
    category: 'Sandwiches',
    price: 1150,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=600',
    calories: 690,
    spicyLevel: 0,
    isPopular: true,
    isChefRecommended: false
  },

  // Coffee
  {
    id: 'coffee-1',
    name: 'Gold Dust Cafe Latte',
    description: 'Rich espresso shot with perfectly textured silky microfoam milk, topped with a dusting of organic 24k edible gold flakes.',
    category: 'Coffee',
    price: 850,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
    calories: 180,
    spicyLevel: 0,
    isPopular: true,
    isChefRecommended: true
  },
  {
    id: 'coffee-2',
    name: 'Spanish Caramel Cortado',
    description: 'Equal parts double shot espresso and warm condensed milk, with a caramel drizzle, offering a sweet punch.',
    category: 'Coffee',
    price: 720,
    image: 'https://images.unsplash.com/photo-151097252790b-af4f42df8e40?auto=format&fit=crop&q=80&w=600',
    calories: 220,
    spicyLevel: 0,
    isPopular: false,
    isChefRecommended: false
  },

  // Tea
  {
    id: 'tea-1',
    name: 'Kashmiri Pink Chai Royale',
    description: 'Traditional pink tea brewed slow with premium green tea leaves, cardamoms, saffron, crushed pistachios, and almonds.',
    category: 'Tea',
    price: 480,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600',
    calories: 140,
    spicyLevel: 0,
    isPopular: true,
    isChefRecommended: false
  },

  // Mocktails
  {
    id: 'mocktail-1',
    name: 'Blue Lagoon Bliss Punch',
    description: 'Refreshing blue curaçao, fresh lime, mint leaves, topped with sparkling water and a touch of sweet simple syrup.',
    category: 'Mocktails',
    price: 680,
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=600',
    calories: 120,
    spicyLevel: 0,
    isPopular: true,
    isChefRecommended: false
  },

  // Fresh Juices
  {
    id: 'juice-1',
    name: 'Ruby Pomegranate Elixir',
    description: 'Cold-pressed fresh organic pomegranate juice infused with Himalayan pink salt and fresh mint leaves.',
    category: 'Fresh Juices',
    price: 780,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=600',
    calories: 150,
    spicyLevel: 0,
    isPopular: false,
    isChefRecommended: false
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Signature Chocolate Lava Cake',
    description: 'Warm dark Belgian chocolate cake with an oozing liquid chocolate center, served with a scoop of premium vanilla bean gelato.',
    category: 'Desserts',
    price: 950,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    calories: 550,
    spicyLevel: 0,
    isPopular: true,
    isChefRecommended: true
  },

  // Ice Cream
  {
    id: 'icecream-1',
    name: 'Artisanal Pistachio Saffron Gelato',
    description: 'House-made premium gelato churned with real Iranian saffron threads and freshly ground roasted pistachios.',
    category: 'Ice Cream',
    price: 650,
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=600',
    calories: 320,
    spicyLevel: 0,
    isPopular: false,
    isChefRecommended: false
  },

  // Cakes
  {
    id: 'cake-1',
    name: 'Lotus Biscoff Dream Cake',
    description: 'Moist golden sponge layers filled with Lotus Biscoff spread and smooth cream cheese frosting, topped with crushed biscuits.',
    category: 'Cakes',
    price: 1100,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600',
    calories: 610,
    spicyLevel: 0,
    isPopular: true,
    isChefRecommended: false
  }
];

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600',
    category: 'Coffee',
    title: 'Pouring Happiness'
  },
  {
    id: 'gal-2',
    url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
    category: 'Food',
    title: 'Our Bliss Crown Pizza'
  },
  {
    id: 'gal-3',
    url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
    category: 'Desserts',
    title: 'Warm Chocolate Lava Cake'
  },
  {
    id: 'gal-4',
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600',
    category: 'Interior',
    title: 'Cosy Warm Ambience'
  },
  {
    id: 'gal-5',
    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=600',
    category: 'Interior',
    title: 'Co-Working & Relaxing Space'
  },
  {
    id: 'gal-6',
    url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=600',
    category: 'Events',
    title: 'Celebrations & Birthdays'
  }
];

export const INITIAL_EVENT_ITEMS: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Birthday Parties',
    description: 'Celebrate your special day with elegant balloons, premium seating, music, and an exclusive customizable food & drinks menu.',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=600',
    priceRange: 'Custom plans starting from Rs. 15,000',
    discount: '15% Off for student birthdays'
  },
  {
    id: 'evt-2',
    title: 'Corporate Meetings',
    description: 'Equipped with high-speed internet, silent spaces, and premium coffee setups to run your business brainstorming sessions.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600',
    priceRange: 'Hourly booking available',
    discount: 'Free espresso for all attendees'
  },
  {
    id: 'evt-3',
    title: 'Family Gatherings',
    description: 'We host large-scale premium family dinners with cozy comfortable seating, kid-friendly options, and top-tier service.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
    priceRange: 'Family Packages',
    discount: 'Free dessert platter with 6+ guests'
  },
  {
    id: 'evt-4',
    title: 'Student Meetups',
    description: 'Just adjacent to KIPS College. Hang out with friends, play boards games, and enjoy affordable premium snack bites.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=600',
    priceRange: 'Super Budget Bites',
    discount: '10% Student discount on presenting ID card'
  }
];

export const INITIAL_SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'off-1',
    title: 'Midnight Bliss Deal',
    description: 'Get a Large Signature Pizza + 2 Gold Dust Lattes for just Rs. 2,999.',
    badge: 'Limited Time',
    code: 'MIDNIGHTBLISS',
    discountVal: 'Rs. 500 Off',
    active: true
  },
  {
    id: 'off-2',
    title: 'Angus Steak & Lava Combo',
    description: 'Order our premium Black Angus Ribeye Steak and get a complimentary Chocolate Lava Cake.',
    badge: 'Chef Special',
    code: 'STEAKLAVA',
    discountVal: 'Free Dessert',
    active: true
  },
  {
    id: 'off-3',
    title: 'Student Warm Welcome',
    description: 'Get flat 15% discount on any burger or hot coffee. (Exclusive to KIPS College & nearby campuses).',
    badge: 'Student Discount',
    code: 'STUDENT15',
    discountVal: '15% Off',
    active: true
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Hamza Malik',
    rating: 5,
    text: 'Wonderful experience. The Bliss Crown Signature Pizza was absolutely amazing and the cheese stretch was majestic. Staff is very professional and cooperative.',
    date: '2026-06-15',
    isApproved: true
  },
  {
    id: 'rev-2',
    name: 'Dr. Fatima Zahra',
    rating: 5,
    text: 'Great ambiance and beautiful interior! The Spanish Caramel Cortado was perfect and the Gold Dust Latte felt so premium. Management was excellent. Perfect place to hang out.',
    date: '2026-07-02',
    isApproved: true
  },
  {
    id: 'rev-3',
    name: 'Zainab Bibi',
    rating: 4,
    text: 'Comfortable sitting area and very fast service. Good pizza. Perfect cozy spot near KIPS college for students to grab quick coffee and talk.',
    date: '2026-07-10',
    isApproved: true
  },
  {
    id: 'rev-4',
    name: 'Usman Ghani',
    rating: 5,
    text: 'The best steak in town! Black Angus Ribeye is cooked to absolute perfection. Extremely premium taste, worth every single rupee.',
    date: '2026-07-11',
    isApproved: true
  }
];
