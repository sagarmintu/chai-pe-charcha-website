import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Coffee,
  Utensils,
  Flame,
  Clock,
  Sparkles,
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Search,
  X,
  MapPin,
  Phone,
  CheckCircle2,
  ChefHat,
  Heart,
  Info,
  Star,
  Menu as MenuIcon,
  ArrowDown,
  CupSoda,
  CakeSlice,
  Soup,
  Moon,
  Sun,
  ImagePlus,
  MessageSquareText
} from 'lucide-react';

/**
 * MENU DATA
 * Includes every requested item from The Cafe Heaven plus signature Chai Pe Charcha masala chai specialties.
 * Prices are realistic Bhubaneswar cafe INR (~₹) estimates as noted in the menu disclaimer.
 */
const MENU_ITEMS = [
  // --- SIGNATURE CHAI PE CHARCHA ---
  {
    id: 'chai-1',
    name: 'Signature Kulhad Masala Chai',
    category: 'Chai, Coffee & Coolers',
    price: 79,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Spiced', 'Earthy', 'Aromatic', 'Comforting'],
    intensityLabel: 'Spice Level',
    intensity: 3, // out of 5
    prepTime: '6 mins',
    pairing: 'Veg Cheese Grill Sandwich or Warm Chocolate Brownie',
    ingredients: 'Assam CTC tea leaves, crushed green cardamom, fresh ginger, cloves, cinnamon, buffalo milk, served in a clay kulhad.',
    description: 'Slow-brewed over a gentle flame and poured piping hot into a roasted earthen kulhad for that unmistakable smoky terracotta aroma.'
  },
  {
    id: 'chai-2',
    name: 'Adrak Elaichi Cutting Chai',
    category: 'Chai, Coffee & Coolers',
    price: 69,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Zesty', 'Floral', 'Robust'],
    intensityLabel: 'Spice Level',
    intensity: 3,
    prepTime: '5 mins',
    pairing: 'Animal Nachos or Peri Peri Chicken Pizza',
    ingredients: 'Strong Assam tea, freshly pounded ginger root, fragrant Malabar cardamom pods, creamy milk.',
    description: 'The classic Bhubaneswar monsoon companion—bold ginger warmth balanced by sweet, aromatic cardamom.'
  },
  {
    id: 'chai-3',
    name: 'Kesar Zafrani Chai',
    category: 'Chai, Coffee & Coolers',
    price: 119,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Rich', 'Nutty', 'Velvety', 'Floral'],
    intensityLabel: 'Sweetness',
    intensity: 3,
    prepTime: '8 mins',
    pairing: 'New York Cheesecake',
    ingredients: 'Kashmiri Mongra saffron strands, slivered almonds, pistachios, full-cream milk, Darjeeling leaf blend.',
    description: 'A royal, golden-hued infusion steeped with real saffron threads and crushed nuts for long evening conversations.'
  },

  // --- MAINS & PIZZAS ---
  {
    id: 'main-1',
    name: 'Peri Peri Grilled Chicken',
    category: 'Mains & Pizzas',
    price: 349,
    isVeg: false,
    isSignature: true,
    tasteProfile: ['Smoky', 'Fiery', 'Tangy', 'Juicy'],
    intensityLabel: 'Spice Level',
    intensity: 4,
    prepTime: '22 mins',
    pairing: 'Iced Latte or Mint Green Tea',
    ingredients: 'Chargrilled chicken breast, house-made African bird’s eye chili peri-peri marinade, herbed butter rice, sautéed garden veggies.',
    description: 'Flame-kissed chicken breast marinated for 12 hours in smoky citrus-chili spices, served with buttery herb rice and charred vegetables.'
  },
  {
    id: 'main-2',
    name: 'Chicken Cordon Bleu',
    category: 'Mains & Pizzas',
    price: 389,
    isVeg: false,
    isSignature: false,
    tasteProfile: ['Creamy', 'Savory', 'Crispy', 'Rich'],
    intensityLabel: 'Spice Level',
    intensity: 1,
    prepTime: '25 mins',
    pairing: 'Roasted Tomato Basil Soup',
    ingredients: 'Panko-crusted chicken breast, smoked chicken ham, melted mozzarella & cheddar, velvety Dijon cream sauce, mashed potatoes.',
    description: 'Golden, crunchy panko exterior giving way to tender chicken rolled around gooey melted cheese and smoked ham.'
  },
  {
    id: 'main-3',
    name: "Shepherd's Pie",
    category: 'Mains & Pizzas',
    price: 329,
    isVeg: false,
    isSignature: false,
    tasteProfile: ['Hearty', 'Buttery', 'Umami', 'Comforting'],
    intensityLabel: 'Spice Level',
    intensity: 2,
    prepTime: '20 mins',
    pairing: 'Kashmiri Kahwa',
    ingredients: 'Slow-simmered minced chicken & aromatic vegetables in rich brown gravy, topped with browned garlic-butter mashed potatoes.',
    description: 'Oven-baked comfort classic featuring a savory, herb-infused meat ragù beneath a golden crust of whipped cheddar mash.'
  },
  {
    id: 'main-4',
    name: 'Chicken Stroganoff',
    category: 'Mains & Pizzas',
    price: 359,
    isVeg: false,
    isSignature: false,
    tasteProfile: ['Velvety', 'Earthy', 'Tangy', 'Savory'],
    intensityLabel: 'Spice Level',
    intensity: 1,
    prepTime: '20 mins',
    pairing: 'Tulsi Green Tea',
    ingredients: 'Tender chicken strips, button mushrooms, caramelized onions, sour cream & paprika velouté, parsley butter rice.',
    description: 'Silky Russian-inspired mushroom and sour cream sauce enveloping succulent chicken strips, served alongside fragrant buttered rice.'
  },
  {
    id: 'main-5',
    name: 'Peri Peri Chicken Pizza',
    category: 'Mains & Pizzas',
    price: 369,
    isVeg: false,
    isSignature: true,
    tasteProfile: ['Spicy', 'Cheesy', 'Zesty', 'Crisp'],
    intensityLabel: 'Spice Level',
    intensity: 4,
    prepTime: '18 mins',
    pairing: 'Vietnamese Iced Coffee',
    ingredients: 'Hand-stretched thin crust, San Marzano tomato sauce, peri-peri tossed chicken chunks, jalapeños, red paprika, mozzarella.',
    description: 'Crisp artisan crust loaded with fiery peri-peri chicken, pickled jalapeños, and bubbling mozzarella cheese.'
  },
  {
    id: 'main-6',
    name: 'Chicken Tikka Pizza',
    category: 'Mains & Pizzas',
    price: 359,
    isVeg: false,
    isSignature: true,
    tasteProfile: ['Smoky', 'Spiced', 'Tandoori', 'Cheesy'],
    intensityLabel: 'Spice Level',
    intensity: 3,
    prepTime: '18 mins',
    pairing: 'Signature Kulhad Masala Chai',
    ingredients: 'Clay-oven roasted chicken tikka, spiced makhani-marinara base, pickled onions, fresh coriander, stretchy mozzarella.',
    description: 'Where Bhubaneswar’s favorite tandoori flavors meet Italian crust—smoky chicken tikka chunks with a hint of mint and coriander.'
  },

  // --- BURGERS & SANDWICHES ---
  {
    id: 'sand-1',
    name: 'Veg Cheese Grill Sandwich',
    category: 'Burgers & Sandwiches',
    price: 169,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Cheesy', 'Crunchy', 'Herby', 'Buttery'],
    intensityLabel: 'Spice Level',
    intensity: 2,
    prepTime: '12 mins',
    pairing: 'Adrak Elaichi Cutting Chai',
    ingredients: 'Multigrain jumbo bread, spiced mashed potato, bell peppers, sweet corn, Amul butter, triple-cheese blend, mint chutney.',
    description: 'Toasted to golden perfection with a generous pull of melted cheese, crisp garden veggies, and house green chutney.'
  },
  {
    id: 'sand-2',
    name: 'Chipotle Chicken Sandwich',
    category: 'Burgers & Sandwiches',
    price: 219,
    isVeg: false,
    isSignature: true,
    tasteProfile: ['Smoky', 'Creamy', 'Tangy', 'Savory'],
    intensityLabel: 'Spice Level',
    intensity: 3,
    prepTime: '14 mins',
    pairing: 'Iced Mocha',
    ingredients: 'Pulled herb-roasted chicken, smoky chipotle aioli, caramelized onions, cheddar slice, crisp iceberg lettuce on toasted brioche.',
    description: 'Juicy shredded chicken folded into velvety, smoky chipotle mayo and pressed between butter-toasted artisan bread.'
  },

  // --- STARTERS & SOUPS ---
  {
    id: 'start-1',
    name: 'Animal Nachos',
    category: 'Starters & Soups',
    price: 229,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Crunchy', 'Cheesy', 'Tangy', 'Loaded'],
    intensityLabel: 'Spice Level',
    intensity: 3,
    prepTime: '12 mins',
    pairing: 'Signature Kulhad Masala Chai',
    ingredients: 'Crispy corn tortilla chips, warm queso cheese sauce, refried beans, fresh pico de gallo, sour cream, jalapeños, olives.',
    description: 'A mountain of crunchy tortilla chips smothered in molten cheddar sauce, zesty salsa, cool sour cream, and spicy jalapeños.'
  },
  {
    id: 'start-2',
    name: 'Fish Finger',
    category: 'Starters & Soups',
    price: 279,
    isVeg: false,
    isSignature: false,
    tasteProfile: ['Crispy', 'Flaky', 'Zesty', 'Savory'],
    intensityLabel: 'Spice Level',
    intensity: 2,
    prepTime: '15 mins',
    pairing: 'Mint Green Tea',
    ingredients: 'Fresh river Bhetki fillets, lemon-pepper & mustard marinade, golden breadcrumb crust, house tartar sauce, lemon wedges.',
    description: 'Tender, flaky Bhetki strips fried to a crisp golden crunch, served with creamy caper tartar sauce.'
  },
  {
    id: 'start-3',
    name: 'Italian Prawns',
    category: 'Starters & Soups',
    price: 329,
    isVeg: false,
    isSignature: true,
    tasteProfile: ['Garlicky', 'Buttery', 'Zesty', 'Succulent'],
    intensityLabel: 'Spice Level',
    intensity: 2,
    prepTime: '16 mins',
    pairing: 'Iced Latte',
    ingredients: 'Tiger prawns, roasted garlic cloves, extra virgin olive oil, chili flakes, fresh parsley, lemon zest, toasted garlic baguette.',
    description: 'Plump tiger prawns pan-seared in fragrant garlic-herb butter and chili flakes, served with crusty bread to mop up every drop.'
  },
  {
    id: 'soup-1',
    name: 'Cream of Tomato Soup',
    category: 'Starters & Soups',
    price: 149,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Velvety', 'Sweet-Tangy', 'Comforting'],
    intensityLabel: 'Spice Level',
    intensity: 1,
    prepTime: '10 mins',
    pairing: 'Veg Cheese Grill Sandwich',
    ingredients: 'Vine-ripened red tomatoes, fresh cream, cracked black pepper, herb croutons.',
    description: 'Smooth, nostalgic café classic finished with a swirl of fresh cream and crunchy garlic croutons.'
  },
  {
    id: 'soup-2',
    name: 'Roasted Tomato Basil Soup',
    category: 'Starters & Soups',
    price: 169,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Smoky', 'Aromatic', 'Herby', 'Rich'],
    intensityLabel: 'Spice Level',
    intensity: 1,
    prepTime: '12 mins',
    pairing: 'Chicken Cordon Bleu',
    ingredients: 'Oven-charred plum tomatoes, roasted garlic, sweet Italian basil leaves, olive oil drizzle, parmesan crisp.',
    description: 'Slow-roasted tomatoes blended with fragrant sweet basil for a deeper, richer, sun-ripened flavor profile.'
  },
  {
    id: 'soup-3',
    name: 'Cream of Chicken Soup',
    category: 'Starters & Soups',
    price: 179,
    isVeg: false,
    isSignature: false,
    tasteProfile: ['Creamy', 'Savory', 'Soothing'],
    intensityLabel: 'Spice Level',
    intensity: 1,
    prepTime: '12 mins',
    pairing: 'Chipotle Chicken Sandwich',
    ingredients: 'Slow-simmered chicken stock, diced tender chicken, celery, thyme, light cream, freshly cracked pepper.',
    description: 'Rich, warming broth studded with juicy chicken morsels and finished with a silky touch of cream.'
  },
  {
    id: 'soup-4',
    name: 'Tom Yum Chicken Soup',
    category: 'Starters & Soups',
    price: 189,
    isVeg: false,
    isSignature: true,
    tasteProfile: ['Hot & Sour', 'Citrusy', 'Aromatic', 'Bold'],
    intensityLabel: 'Spice Level',
    intensity: 4,
    prepTime: '12 mins',
    pairing: 'Fish Finger',
    ingredients: 'Lemongrass stalks, galangal, kaffir lime leaves, bird’s eye chili, sliced chicken, straw mushrooms, fresh lime juice.',
    description: 'Fragrant Thai clear broth bursting with lemongrass, kaffir lime, and a lively kick of chili heat.'
  },

  // --- DESSERTS & BAKERY ---
  {
    id: 'des-1',
    name: 'Biscoff Cheesecake',
    category: 'Desserts & Bakery',
    price: 249,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Caramelized', 'Spiced', 'Creamy', 'Crunchy'],
    intensityLabel: 'Sweetness',
    intensity: 4,
    prepTime: '5 mins',
    pairing: 'Espresso or Signature Kulhad Masala Chai',
    ingredients: 'Lotus Biscoff biscuit crust, whipped Philadelphia-style cream cheese, warm caramelized Biscoff spread, cookie crumble.',
    description: 'Velvety no-bake cheesecake layered over a spiced caramelized biscuit base and crowned with molten Biscoff spread.'
  },
  {
    id: 'des-2',
    name: 'Nutella Cheesecake',
    category: 'Desserts & Bakery',
    price: 239,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Hazelnut', 'Chocolaty', 'Rich', 'Silky'],
    intensityLabel: 'Sweetness',
    intensity: 4,
    prepTime: '5 mins',
    pairing: 'Iced Latte',
    ingredients: 'Dark chocolate cookie crust, roasted hazelnut & Nutella cream cheese mousse, toasted hazelnut nibs.',
    description: 'Decadent chocolate-hazelnut indulgence swirled into light, luscious cream cheese with a crunchy cocoa base.'
  },
  {
    id: 'des-3',
    name: 'New York Cheesecake',
    category: 'Desserts & Bakery',
    price: 219,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Dense', 'Tangy-Sweet', 'Vanilla', 'Classic'],
    intensityLabel: 'Sweetness',
    intensity: 3,
    prepTime: '5 mins',
    pairing: 'Kesar Zafrani Chai',
    ingredients: 'Baked Madagascar vanilla bean cream cheese filling, buttery digestive biscuit crust, optional berry compote.',
    description: 'Rich, slow-baked classic cheesecake with a delicate tangy finish and golden graham-style crust.'
  },
  {
    id: 'des-4',
    name: 'Brownies',
    category: 'Desserts & Bakery',
    price: 159,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Fudgy', 'Dark Cocoa', 'Gooey', 'Warm'],
    intensityLabel: 'Sweetness',
    intensity: 4,
    prepTime: '6 mins',
    pairing: 'Signature Kulhad Masala Chai',
    ingredients: '70% Belgian dark couverture chocolate, cultured butter, roasted walnuts, flaky sea salt.',
    description: 'Crackly-topped, deeply fudgy chocolate brownies served warm—an unbeatable companion to a hot kulhad of chai.'
  },

  // --- CHAI, COFFEE & COOLERS ---
  {
    id: 'bev-1',
    name: 'Espresso',
    category: 'Chai, Coffee & Coolers',
    price: 109,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Bold', 'Roasted', 'Bittersweet', 'Intense'],
    intensityLabel: 'Roast Strength',
    intensity: 5,
    prepTime: '4 mins',
    pairing: 'Biscoff Cheesecake',
    ingredients: '100% Chikmagalur single-estate Arabica beans, finely ground and extracted under 9 bars of pressure.',
    description: 'A rich, velvety double shot topped with golden tiger-striped crema for pure coffee lovers.'
  },
  {
    id: 'bev-2',
    name: 'Cafe Mocha',
    category: 'Chai, Coffee & Coolers',
    price: 169,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Chocolaty', 'Creamy', 'Nutty', 'Balanced'],
    intensityLabel: 'Sweetness',
    intensity: 3,
    prepTime: '6 mins',
    pairing: 'Veg Cheese Grill Sandwich',
    ingredients: 'Double espresso shot, dark cocoa ganache, steamed micro-foamed milk, cocoa dusting.',
    description: 'The harmonious meeting of robust Chikmagalur espresso and silky dark hot chocolate.'
  },
  {
    id: 'bev-3',
    name: 'Hot Chocolate',
    category: 'Chai, Coffee & Coolers',
    price: 179,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Velvety', 'Decadent', 'Warming', 'Sweet'],
    intensityLabel: 'Sweetness',
    intensity: 4,
    prepTime: '7 mins',
    pairing: 'New York Cheesecake',
    ingredients: 'Melted 55% dark chocolate callets, steamed full-cream milk, hint of vanilla bean, fluffy mini marshmallows.',
    description: 'Thick, European-style melted chocolate whisked into steaming milk for pure rainy-day comfort.'
  },
  {
    id: 'bev-4',
    name: 'Iced Latte',
    category: 'Chai, Coffee & Coolers',
    price: 169,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Smooth', 'Milky', 'Refreshing', 'Crisp'],
    intensityLabel: 'Roast Strength',
    intensity: 2,
    prepTime: '5 mins',
    pairing: 'Peri Peri Grilled Chicken',
    ingredients: 'Chilled milk poured over crystal ice cubes, topped with a double shot of rich Arabica espresso.',
    description: 'Clean, refreshing, and effortlessly smooth—ideal for warm Bhubaneswar afternoons.'
  },
  {
    id: 'bev-5',
    name: 'Iced Mocha',
    category: 'Chai, Coffee & Coolers',
    price: 189,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Chocolaty', 'Chilled', 'Rich', 'Indulgent'],
    intensityLabel: 'Sweetness',
    intensity: 3,
    prepTime: '5 mins',
    pairing: 'Chipotle Chicken Sandwich',
    ingredients: 'Espresso, house dark chocolate sauce, cold milk, ice, light whipped cream drizzle.',
    description: 'Chilled espresso swirled with rich dark cocoa and cold milk over ice.'
  },
  {
    id: 'bev-6',
    name: 'Vietnamese Iced Coffee',
    category: 'Chai, Coffee & Coolers',
    price: 199,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Bold', 'Caramel-Sweet', 'Velvety', 'Punchy'],
    intensityLabel: 'Roast Strength',
    intensity: 5,
    prepTime: '7 mins',
    pairing: 'Peri Peri Chicken Pizza',
    ingredients: 'Slow-dripped dark roast coffee brewed over sweetened condensed milk and shaken vigorously over ice.',
    description: 'Intensely aromatic dark-roast drip coffee balanced by lush, caramelized condensed milk.'
  },
  {
    id: 'bev-7',
    name: 'Mint Green Tea',
    category: 'Chai, Coffee & Coolers',
    price: 119,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Cooling', 'Crisp', 'Clean', 'Herbal'],
    intensityLabel: 'Refreshment',
    intensity: 4,
    prepTime: '4 mins',
    pairing: 'Fish Finger',
    ingredients: 'Whole-leaf Himalayan green tea, crushed garden spearmint leaves, hint of lemon.',
    description: 'Light, palate-cleansing infusion of delicate green tea leaves and cooling fresh mint.'
  },
  {
    id: 'bev-8',
    name: 'Tulsi Green Tea',
    category: 'Chai, Coffee & Coolers',
    price: 119,
    isVeg: true,
    isSignature: false,
    tasteProfile: ['Earthy', 'Soothing', 'Aromatic', 'Light'],
    intensityLabel: 'Refreshment',
    intensity: 4,
    prepTime: '4 mins',
    pairing: 'Chicken Stroganoff',
    ingredients: 'Organic Krishna & Rama Tulsi leaves blended with tender green tea buds.',
    description: 'A calming, restorative herbal brew with sacred basil notes that unwinds the mind.'
  },
  {
    id: 'bev-9',
    name: 'Kashmiri Kahwa',
    category: 'Chai, Coffee & Coolers',
    price: 149,
    isVeg: true,
    isSignature: true,
    tasteProfile: ['Aromatic', 'Spiced', 'Nutty', 'Golden'],
    intensityLabel: 'Spice Level',
    intensity: 2,
    prepTime: '6 mins',
    pairing: "Shepherd's Pie",
    ingredients: 'Kashmiri green tea leaves, saffron strands, cinnamon bark, cardamom, rose petals, slivered almonds.',
    description: 'Fragrant, amber-gold traditional infusion steeped with whole spices, saffron, and toasted almond slivers.'
  }
];

const CATEGORIES = [
  'All',
  'Mains & Pizzas',
  'Burgers & Sandwiches',
  'Starters & Soups',
  'Desserts & Bakery',
  'Chai, Coffee & Coolers'
];

const MAX_FEEDBACK_IMAGES = 3;
const MAX_FEEDBACK_IMAGE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const WEATHER_API_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=20.2961&longitude=85.8245&current=temperature_2m,apparent_temperature,is_day,weather_code&timezone=Asia%2FKolkata';
const WEATHER_REFRESH_INTERVAL = 10 * 60 * 1000;

type WeatherEffect = 'sunny' | 'partly-cloudy' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm';
type WeatherIconName = 'sun' | 'cloud-sun' | 'cloud' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'storm';

type WeatherCondition = {
  label: string;
  effect: WeatherEffect;
  icon: WeatherIconName;
};

type CurrentWeather = {
  temperature: number;
  apparentTemperature: number;
  isDay: boolean;
  condition: WeatherCondition;
};

type WeatherApiResponse = {
  current: {
    temperature_2m: number;
    apparent_temperature: number;
    is_day: number;
    weather_code: number;
  };
};

const WEATHER_CONDITIONS: Record<number, WeatherCondition> = {
  0: { label: 'Clear sky', effect: 'sunny', icon: 'sun' },
  1: { label: 'Mainly clear', effect: 'sunny', icon: 'sun' },
  2: { label: 'Partly cloudy', effect: 'partly-cloudy', icon: 'cloud-sun' },
  3: { label: 'Overcast', effect: 'cloudy', icon: 'cloud' },
  45: { label: 'Fog', effect: 'fog', icon: 'fog' },
  48: { label: 'Rime fog', effect: 'fog', icon: 'fog' },
  51: { label: 'Light drizzle', effect: 'rain', icon: 'drizzle' },
  53: { label: 'Drizzle', effect: 'rain', icon: 'drizzle' },
  55: { label: 'Heavy drizzle', effect: 'rain', icon: 'drizzle' },
  56: { label: 'Freezing drizzle', effect: 'rain', icon: 'drizzle' },
  57: { label: 'Freezing drizzle', effect: 'rain', icon: 'drizzle' },
  61: { label: 'Light rain', effect: 'rain', icon: 'rain' },
  63: { label: 'Rain', effect: 'rain', icon: 'rain' },
  65: { label: 'Heavy rain', effect: 'rain', icon: 'rain' },
  66: { label: 'Freezing rain', effect: 'rain', icon: 'rain' },
  67: { label: 'Freezing rain', effect: 'rain', icon: 'rain' },
  71: { label: 'Light snow', effect: 'snow', icon: 'snow' },
  73: { label: 'Snow', effect: 'snow', icon: 'snow' },
  75: { label: 'Heavy snow', effect: 'snow', icon: 'snow' },
  77: { label: 'Snow grains', effect: 'snow', icon: 'snow' },
  80: { label: 'Rain showers', effect: 'rain', icon: 'rain' },
  81: { label: 'Rain showers', effect: 'rain', icon: 'rain' },
  82: { label: 'Heavy rain showers', effect: 'storm', icon: 'storm' },
  85: { label: 'Snow showers', effect: 'snow', icon: 'snow' },
  86: { label: 'Heavy snow showers', effect: 'snow', icon: 'snow' },
  95: { label: 'Thunderstorm', effect: 'storm', icon: 'storm' },
  96: { label: 'Thunderstorm with hail', effect: 'storm', icon: 'storm' },
  99: { label: 'Thunderstorm with heavy hail', effect: 'storm', icon: 'storm' }
};

type FeedbackImage = {
  id: string;
  file: File;
  previewUrl: string;
};

type Language = 'en' | 'hi' | 'or';

function isWeatherApiResponse(value: unknown): value is WeatherApiResponse {
  if (typeof value !== 'object' || value === null || !('current' in value)) return false;
  const current = value.current;
  if (typeof current !== 'object' || current === null) return false;
  return (
    'temperature_2m' in current &&
    typeof current.temperature_2m === 'number' &&
    Number.isFinite(current.temperature_2m) &&
    'apparent_temperature' in current &&
    typeof current.apparent_temperature === 'number' &&
    Number.isFinite(current.apparent_temperature) &&
    'is_day' in current &&
    typeof current.is_day === 'number' &&
    'weather_code' in current &&
    typeof current.weather_code === 'number'
  );
}

function WeatherIcon({ name, isDay }: { name: WeatherIconName; isDay: boolean }) {
  const className = `weather-icon weather-icon-${name}`;
  switch (name) {
    case 'sun':
      return isDay ? <Sun className={className} aria-hidden="true" /> : <Moon className={className} aria-hidden="true" />;
    case 'cloud-sun':
      return <CloudSun className={className} aria-hidden="true" />;
    case 'fog':
      return <CloudFog className={className} aria-hidden="true" />;
    case 'drizzle':
      return <CloudDrizzle className={className} aria-hidden="true" />;
    case 'rain':
      return <CloudRain className={className} aria-hidden="true" />;
    case 'snow':
      return <CloudSnow className={className} aria-hidden="true" />;
    case 'storm':
      return <CloudLightning className={className} aria-hidden="true" />;
    default:
      return <Cloud className={className} aria-hidden="true" />;
  }
}

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {},
  hi: {
    'Language': 'भाषा',
    'Current weather for Bhubaneswar': 'भुवनेश्वर का मौजूदा मौसम',
    'Weather in Bhubaneswar': 'भुवनेश्वर का मौसम',
    'Loading weather...': 'मौसम की जानकारी लोड हो रही है...',
    'Weather unavailable': 'मौसम की जानकारी उपलब्ध नहीं है',
    'Try again': 'फिर से कोशिश करें',
    'Feels like': 'महसूस हो रहा है',
    'Rain or shine, chai time!': 'धूप हो या बारिश, चाय का समय!',
    'Weather data from': 'मौसम डेटा:',
    'Clear sky': 'साफ़ आसमान',
    'Mainly clear': 'ज़्यादातर साफ़',
    'Partly cloudy': 'आंशिक रूप से बादल',
    'Overcast': 'घने बादल',
    'Fog': 'कोहरा',
    'Rime fog': 'पाला वाला कोहरा',
    'Light drizzle': 'हल्की बूंदाबांदी',
    'Drizzle': 'बूंदाबांदी',
    'Heavy drizzle': 'तेज़ बूंदाबांदी',
    'Freezing drizzle': 'जमाने वाली बूंदाबांदी',
    'Light rain': 'हल्की बारिश',
    'Rain': 'बारिश',
    'Heavy rain': 'तेज़ बारिश',
    'Freezing rain': 'जमाने वाली बारिश',
    'Light snow': 'हल्की बर्फ़बारी',
    'Snow': 'बर्फ़बारी',
    'Heavy snow': 'भारी बर्फ़बारी',
    'Snow grains': 'बर्फ़ के दाने',
    'Rain showers': 'बारिश की बौछारें',
    'Heavy rain showers': 'तेज़ बारिश की बौछारें',
    'Snow showers': 'बर्फ़ की बौछारें',
    'Heavy snow showers': 'तेज़ बर्फ़ीली बौछारें',
    'Thunderstorm': 'गरज के साथ तूफ़ान',
    'Thunderstorm with hail': 'ओलों के साथ तूफ़ान',
    'Thunderstorm with heavy hail': 'भारी ओलों के साथ तूफ़ान',
    'Conditions unavailable': 'मौसम की स्थिति उपलब्ध नहीं है',
    'Feedback': 'प्रतिक्रिया',
    'Share Your Feedback': 'अपनी राय साझा करें',
    'View Details': 'विवरण देखें',
    'Continue Browsing': 'मेन्यू देखते रहें',
    'We’d love to hear about your visit. Tell us what you enjoyed or how we can make your next cup even better.': 'आपका अनुभव हमारे लिए खास है। बताइए आपको क्या पसंद आया या हम आपकी अगली चाय को और बेहतर कैसे बना सकते हैं।',
    'Name (optional)': 'नाम (वैकल्पिक)',
    'Your name': 'आपका नाम',
    'Rate your visit': 'अपने अनुभव को रेट करें',
    'Your feedback': 'आपकी राय',
    'Tell us about the chai, food, or atmosphere...': 'चाय, खाने या माहौल के बारे में बताइए...',
    'Photos (optional)': 'फ़ोटो (वैकल्पिक)',
    'Add up to 3 photos of your visit, selfie, or favorite dish. JPEG, PNG, or WebP; 5 MB max each.': 'अपनी मुलाक़ात, सेल्फ़ी या पसंदीदा पकवान की अधिकतम 3 फ़ोटो जोड़ें। JPEG, PNG या WebP; हर फ़ोटो अधिकतम 5 MB।',
    'Choose photos': 'फ़ोटो चुनें',
    'Remove image': 'फ़ोटो हटाएँ',
    'You can attach up to 3 photos.': 'आप अधिकतम 3 फ़ोटो जोड़ सकते हैं।',
    'Only JPEG, PNG, or WebP images are supported.': 'केवल JPEG, PNG या WebP फ़ोटो समर्थित हैं।',
    'Each photo must be 5 MB or smaller.': 'हर फ़ोटो 5 MB या उससे छोटी होनी चाहिए।',
    'Please add a rating and feedback message.': 'कृपया रेटिंग और अपनी राय दें।',
    'This demo previews your feedback and photos in this browser only. It does not send or store them.': 'यह डेमो आपकी राय और फ़ोटो केवल इसी ब्राउज़र में दिखाता है। इन्हें भेजा या सेव नहीं किया जाता।',
    'Submit Feedback': 'राय भेजें',
    'Thanks for helping us improve!': 'हमें बेहतर बनाने में मदद के लिए धन्यवाद!',
    'Your feedback is ready, but this demo has no server to receive it.': 'आपकी राय तैयार है, लेकिन इसे पाने के लिए इस डेमो में सर्वर नहीं है।',
    'Write another review': 'एक और राय लिखें',
    'stars': 'स्टार',
    'Interactive Menu': 'मेन्यू देखें',
    'Our Story & Vibe': 'हमारी कहानी',
    'Reserve & Visit': 'बुकिंग और पता',
    'Reserve a Table & Location': 'टेबल बुक करें और पता देखें',
    'Open Table Order': 'टेबल ऑर्डर खोलें',
    'Table Order': 'टेबल ऑर्डर',
    'Sip Happens • Charcha Always': 'चाय हो जाए • बातें चलती रहें',
    'Acharya Vihar • Open 9 AM – 11 PM': 'आचार्य विहार • सुबह 9 – रात 11 बजे',
    'Sip Happens.': 'चाय हो जाए!',
    'Charcha Follows.': 'बातें अपने आप चलेंगी।',
    'From smoky ': 'धुएँदार ',
    ' and oven-baked ': ' और तंदूर में पके ',
    ' to velvety ': ' से लेकर मुलायम ',
    ' and steaming ': ' और गरमा-गरम ',
    '—crafted for unhurried Temple City conversations.': '—भुवनेश्वर की बेफ़िक्र गपशप के लिए।',
    'Explore Tasting Menu': 'मेन्यू देखें',
    'Book Your Adda Table': 'अपनी टेबल बुक करें',
    'Curated Dishes & Brews': 'खास पकवान और पेय',
    'Bhubaneswar Adda Vibe': 'भुवनेश्वर वाली गपशप',
    'Freshly Brewed & Baked': 'ताज़ा बना और बेक किया',
    'Hot Kulhad • ~₹79': 'गरमा-गरम कुल्हड़ • ~₹79',
    'Chai, Stories & Soul Food': 'चाय, कहानियाँ और दिल का खाना',
    'Scroll to Menu': 'मेन्यू तक जाएँ',
    'Full Cafe Menu & Tasting Notes': 'कैफ़े मेन्यू और स्वाद की जानकारी',
    'Curated Flavors for Every Craving': 'हर craving के लिए खास स्वाद',
    'Tap any dish card to explore full chef tasting notes, spice & sweetness meters, pairing suggestions, and ingredients.': 'किसी भी पकवान पर टैप करके शेफ़ की जानकारी, तीखापन, मिठास, साथ में लेने के सुझाव और सामग्री देखें।',
    'Menu note: Prices shown are approximate Bhubaneswar café estimates (~₹) and may vary slightly at the counter.': 'मेन्यू नोट: कीमतें भुवनेश्वर के अनुमानित कैफ़े भाव हैं (~₹); काउंटर पर थोड़ा अंतर हो सकता है।',
    'Search dishes, ingredients, or taste (e.g., smoky, Biscoff, chicken, chai)...': 'पकवान, सामग्री या स्वाद खोजें (जैसे Biscoff, चिकन, चाय)...',
    'All': 'सभी',
    'Veg': 'शाकाहारी',
    'Non-Veg': 'मांसाहारी',
    'Mains & Pizzas': 'मुख्य व्यंजन और पिज़्ज़ा',
    'Burgers & Sandwiches': 'बर्गर और सैंडविच',
    'Starters & Soups': 'स्टार्टर और सूप',
    'Desserts & Bakery': 'मिठाई और बेकरी',
    'Chai, Coffee & Coolers': 'चाय, कॉफ़ी और ठंडे पेय',
    'Showing': 'दिखाए जा रहे हैं',
    'item': 'पकवान',
    'items': 'पकवान',
    'in': 'में',
    'Reset Filters': 'फ़िल्टर हटाएँ',
    'No matching dishes found': 'कोई मिलता-जुलता पकवान नहीं मिला',
    'Try searching for another flavor note like “creamy”, “chai”, or “chicken”.': '“क्रीमी”, “चाय” या “चिकन” जैसे शब्द खोजकर देखें।',
    'Must Try': 'ज़रूर चखें',
    'Spice Level': 'तीखापन',
    'Sweetness': 'मिठास',
    'Pairs with:': 'इसके साथ लें:',
    'Tasting Notes & Ingredients →': 'स्वाद और सामग्री →',
    'Add': 'जोड़ें',
    'Our Story & Temple City Vibe': 'हमारी कहानी और भुवनेश्वर का अंदाज़',
    'Bhubaneswar’s Coziest Corner for ': 'भुवनेश्वर का आरामदायक ठिकाना: ',
    'Chai, Food & Unfiltered Adda.': 'चाय, खाना और खुली गपशप।',
    'Nestled right in the heart of': 'आचार्य विहार के बीचों-बीच, ',
    ' was born from a simple Odisha ritual: the magic that happens when a steaming kulhad of masala chai meets hearty continental comfort food and hours of unhurried conversation.': ' की शुरुआत ओडिशा की एक प्यारी परंपरा से हुई—गरमा-गरम कुल्हड़ चाय, स्वादिष्ट खाना और ढेर सारी बेफ़िक्र बातचीत।',
    'Whether you’re catching up after college lectures, hosting a creative brainstorm over Vietnamese Iced Coffee, or sharing a Peri Peri Chicken Pizza with friends on a breezy Bhubaneswar evening, our warm terracotta courtyard welcomes you like home.': 'कॉलेज के बाद दोस्तों से मिलना हो, कॉफ़ी पर नए विचार बाँटने हों या भुवनेश्वर की शाम में पिज़्ज़ा साझा करना हो—हमारा आँगन आपको घर जैसा अपनापन देता है।',
    'Artisanal Kitchen': 'खास रसोई',
    'From slow-simmered Stroganoff and Cordon Bleu to hand-stretched pizzas baked to order.': 'धीमी आँच पर बने स्ट्रोगानॉफ़ से लेकर ताज़ा बेक किए पिज़्ज़ा तक।',
    'No-Rush Hospitality': 'बिना जल्दबाज़ी वाली मेहमाननवाज़ी',
    'Board games, warm acoustic playlists, and cozy seating open daily from 9 AM to 11 PM.': 'बोर्ड गेम, सुकून भरे गाने और आरामदायक बैठने की जगह—रोज़ सुबह 9 से रात 11 बजे तक।',
    'Kulhad & Craft Brews': 'कुल्हड़ और खास पेय',
    'Traditional ginger-cardamom kulhad chai alongside Chikmagalur espressos and Kashmiri Kahwa.': 'अदरक-इलायची कुल्हड़ चाय के साथ चिकमगलूर एस्प्रेसो और कश्मीरी कहवा।',
    'Monsoon Comfort Bowls': 'मानसून के आरामदेह सूप',
    'Roasted Tomato Basil, Tom Yum Chicken, and creamy soups crafted for Bhubaneswar’s rainy afternoons.': 'भुवनेश्वर की बरसाती दोपहरों के लिए टमाटर-बेसिल, टॉम यम चिकन और क्रीमी सूप।',
    'Hearty Mains & Pizzas': 'भरपेट मुख्य व्यंजन और पिज़्ज़ा',
    'Juicy Peri Peri Grilled Chicken, Shepherd’s Pie, and loaded Animal Nachos made for sharing.': 'रसदार पेरी-पेरी चिकन, शेफ़र्ड्स पाई और दोस्तों के साथ बाँटने के लिए नाचोज़।',
    'In-House Bakery': 'अपनी बेकरी',
    'Velvety Biscoff & Nutella Cheesecakes paired with warm dark chocolate walnut brownies.': 'मुलायम बिस्कॉफ़ और नुटेला चीज़केक के साथ गरमा-गरम चॉकलेट-ब्राउनी।',
    'Visit Us in Bhubaneswar': 'भुवनेश्वर में हमसे मिलें',
    'Drop By for a Cup & Conversation': 'चाय और बातचीत के लिए आइए',
    'Conveniently located near Acharya Vihar Square with cozy indoor AC seating and a breezy evening patio.': 'आचार्य विहार चौक के पास—आरामदायक एसी बैठने की जगह और खुला शाम का आँगन।',
    'Address': 'पता',
    'Opening Hours': 'खुलने का समय',
    'Charcha Desk': 'चर्चा डेस्क',
    'Neighborhood Landmark': 'पास की पहचान',
    'Reserve a Table': 'टेबल बुक करें',
    'Save Your Favorite Corner': 'अपनी पसंदीदा जगह बुक करें',
    'Planning a birthday adda, date, or team coffee catch-up? Book ahead in seconds.': 'जन्मदिन, दोस्तों की मुलाक़ात या टीम कॉफ़ी की योजना है? अभी टेबल बुक करें।',
    'Your Name *': 'आपका नाम *',
    'Phone Number *': 'फ़ोन नंबर *',
    'Date': 'तारीख',
    'Preferred Time': 'पसंदीदा समय',
    'Party Size': 'लोगों की संख्या',
    'Special Requests (Optional)': 'खास अनुरोध (वैकल्पिक)',
    'Confirm Table Reservation': 'टेबल बुकिंग पक्की करें',
    'Your Table is Reserved!': 'आपकी टेबल बुक हो गई!',
    'We’ve blocked your spot at': 'आपकी जगह बुक है:',
    '. A warm kulhad of chai awaits you!': '। गरमा-गरम कुल्हड़ चाय आपका इंतज़ार कर रही है!',
    'Chai Pe Charcha, Acharya Vihar': 'चाय पे चर्चा, आचार्य विहार',
    'Make Another Booking': 'एक और बुकिंग करें',
    'Taste Profile': 'स्वाद की पहचान',
    'Estimated Prep Time': 'बनने का अनुमानित समय',
    'Key Ingredients': 'मुख्य सामग्री',
    'Chef’s Pairing Recommendation': 'शेफ़ का साथ में लेने का सुझाव',
    'Close': 'बंद करें',
    'Add to Table Order (~₹': 'टेबल ऑर्डर में जोड़ें (~₹',
    'Your Table Order': 'आपका टेबल ऑर्डर',
    'Seating Spot:': 'बैठने की जगह:',
    'Sent to the Kitchen!': 'ऑर्डर रसोई में पहुँच गया!',
    'Your table tray is empty': 'आपका ऑर्डर खाली है',
    'Estimated Subtotal': 'अनुमानित कुल',
    'Taxes & Packaging': 'टैक्स और पैकिंग',
    'Calculated at counter': 'काउंटर पर जोड़ा जाएगा',
    'Send Order to Kitchen (~₹': 'रसोई में ऑर्डर भेजें (~₹',
    'Switch to dark mode': 'डार्क मोड चालू करें',
    'Switch to light mode': 'लाइट मोड चालू करें',
    'Toggle Menu': 'मेन्यू खोलें या बंद करें',
    'Select language': 'भाषा चुनें',
    '2 Guests': '2 लोग',
    '4 Guests': '4 लोग',
    '6 Guests': '6 लोग',
    '8+ Group Adda': '8+ लोगों का समूह',
    'Monday – Sunday: 9:00 AM – 11:00 PM': 'सोमवार – रविवार: सुबह 9:00 – रात 11:00 बजे',
    '+91 674-254-8890 • Walk-ins & Group Bookings Welcome': '+91 674-254-8890 • बिना बुकिंग और समूह का स्वागत है',
    'Acharya Vihar • NH-16 Junction': 'आचार्य विहार • NH-16 जंक्शन',
    '2 mins from Acharya Vihar Square • Parking Available': 'आचार्य विहार चौक से 2 मिनट • पार्किंग उपलब्ध',
    'Window seat, birthday cheesecake candle, extra spicy peri-peri...': 'खिड़की वाली सीट, जन्मदिन की मोमबत्ती, ज़्यादा तीखा पेरी-पेरी...',
    'e.g., Ananya Mohanty': 'जैसे, अनन्या मोहंती',
    'e.g., +91 98610 XXXXX': 'जैसे, +91 98610 XXXXX',
    'Spiced': 'मसालेदार',
    'Earthy': 'मिट्टी की खुशबू वाला',
    'Aromatic': 'खुशबूदार',
    'Comforting': 'सुकून देने वाला',
    'Zesty': 'चटपटा',
    'Floral': 'फूलों-सा',
    'Robust': 'दमदार',
    'Rich': 'भरपूर',
    'Nutty': 'मेवेदार',
    'Velvety': 'रेशमी',
    'Smoky': 'धुएँदार',
    'Fiery': 'तीखा',
    'Tangy': 'खट्टा-मीठा',
    'Juicy': 'रसीला',
    'Creamy': 'क्रीमी',
    'Savory': 'चटपटा',
    'Crispy': 'कुरकुरा',
    'Hearty': 'भरपेट',
    'Buttery': 'मक्खनी',
    'Umami': 'उमामी',
    'Cheesy': 'चीज़ी',
    'Spicy': 'मसालेदार',
    'Crisp': 'कुरकुरा',
    'Tandoori': 'तंदूरी',
    'Crunchy': 'कुरकुरे',
    'Herby': 'जड़ी-बूटियों वाला',
    'Flaky': 'परतदार',
    'Garlicky': 'लहसुन की खुशबू वाला',
    'Succulent': 'रसदार',
    'Sweet-Tangy': 'मीठा-खट्टा',
    'Soothing': 'सुकून देने वाला',
    'Loaded': 'भरपूर',
    'Golden': 'सुनहरा',
    'Hot & Sour': 'तीखा-खट्टा',
    'Citrusy': 'नींबू जैसा',
    'Bold': 'दमदार',
    'Caramelized': 'कैरेमल जैसा',
    'Hazelnut': 'हेज़लनट',
    'Chocolaty': 'चॉकलेटी',
    'Silky': 'मुलायम',
    'Dense': 'गाढ़ा',
    'Tangy-Sweet': 'खट्टा-मीठा',
    'Vanilla': 'वनीला',
    'Classic': 'क्लासिक',
    'Balanced': 'संतुलित',
    'Indulgent': 'खास और भरपूर',
    'Punchy': 'चटपटा',
    'Cooling': 'ठंडक देने वाला',
    'Clean': 'ताज़गी भरा',
    'Herbal': 'जड़ी-बूटियों वाला',
    'Light': 'हल्का',
    'Warming': 'गरमाहट देने वाला',
    'Sweet': 'मीठा',
    'Smooth': 'मुलायम',
    'Milky': 'दूधिया',
    'Refreshing': 'ताज़गी भरा',
    'Chilled': 'ठंडा',
    'Caramel-Sweet': 'कैरेमल-मीठा',
    'Roast Strength': 'भुनाई की तीव्रता',
    'Refreshment': 'ताज़गी',
    'Roasted': 'भुना हुआ',
    'Bittersweet': 'कड़वा-मीठा',
    'Intense': 'तीव्र',
    'Decadent': 'भरपूर स्वाद वाला',
    'Fudgy': 'नरम और गाढ़ा',
    'Dark Cocoa': 'डार्क कोको',
    'Gooey': 'नरम',
    'Warm': 'गरम',
    'Steaming Kulhad Chai Illustration': 'भाप वाली कुल्हड़ चाय का चित्र',
    '(Approx. Bhubaneswar Café Pricing)': '(भुवनेश्वर कैफ़े का अनुमानित मूल्य)',
    'Table 01 (Window)': 'टेबल 01 (खिड़की)',
    'Table 04 (Courtyard)': 'टेबल 04 (आँगन)',
    'Table 07 (Lounge Sofa)': 'टेबल 07 (सोफ़ा)',
    'Takeaway Parcel': 'पार्सल',
    'each': 'प्रति पीस',
    'Our tea masters and chefs are preparing your order for': 'हमारे चाय विशेषज्ञ और शेफ़ आपका ऑर्डर तैयार कर रहे हैं:',
    'Sit back and enjoy the charcha!': 'आराम से बैठें और गपशप का आनंद लें!',
    'Add some hot kulhad chai, pizzas, or cheesecake from the menu!': 'मेन्यू से गरमा-गरम कुल्हड़ चाय, पिज़्ज़ा या चीज़केक जोड़ें!',
    'M5R, 27, Acharya Vihar, Bhubaneswar • Open 9 AM – 11 PM': 'M5R, 27, आचार्य विहार, भुवनेश्वर • सुबह 9 – रात 11 बजे',
    '*Prices listed are approximate (~₹) café estimates. Crafted with warmth in Odisha.': '*कीमतें अनुमानित कैफ़े भाव हैं (~₹)। ओडिशा के अपनत्व के साथ।',
    'Chai Pe Charcha — Sip Happens': 'चाय पे चर्चा — चाय हो जाए!',
    'Vegetarian': 'शाकाहारी',
    'Non-Vegetarian': 'मांसाहारी',
    'Close modal': 'विंडो बंद करें',
    'Decrease quantity': 'मात्रा घटाएँ',
    'Increase quantity': 'मात्रा बढ़ाएँ'
  },
  or: {
    'Language': 'ଭାଷା',
    'Current weather for Bhubaneswar': 'ଭୁବନେଶ୍ୱରର ବର୍ତ୍ତମାନ ପାଣିପାଗ',
    'Weather in Bhubaneswar': 'ଭୁବନେଶ୍ୱରର ପାଣିପାଗ',
    'Loading weather...': 'ପାଣିପାଗ ଲୋଡ୍ ହେଉଛି...',
    'Weather unavailable': 'ପାଣିପାଗ ଉପଲବ୍ଧ ନାହିଁ',
    'Try again': 'ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ',
    'Feels like': 'ଅନୁଭୂତ ହେଉଛି',
    'Rain or shine, chai time!': 'ଖରା ହେଉ କି ବର୍ଷା, ଚା ପିଇବା ବେଳ!',
    'Weather data from': 'ପାଣିପାଗ ତଥ୍ୟ:',
    'Clear sky': 'ନିର୍ମଳ ଆକାଶ',
    'Mainly clear': 'ପ୍ରାୟ ନିର୍ମଳ',
    'Partly cloudy': 'ଆଂଶିକ ମେଘୁଆ',
    'Overcast': 'ଘନ ମେଘୁଆ',
    'Fog': 'କୁହୁଡ଼ି',
    'Rime fog': 'ତୁଷାର କୁହୁଡ଼ି',
    'Light drizzle': 'ହାଲୁକା ଝିପିଝିପି ବର୍ଷା',
    'Drizzle': 'ଝିପିଝିପି ବର୍ଷା',
    'Heavy drizzle': 'ଜୋର୍ ଝିପିଝିପି ବର୍ଷା',
    'Freezing drizzle': 'ବରଫ ଜମାଉଥିବା ଝିପିଝିପି ବର୍ଷା',
    'Light rain': 'ହାଲୁକା ବର୍ଷା',
    'Rain': 'ବର୍ଷା',
    'Heavy rain': 'ପ୍ରବଳ ବର୍ଷା',
    'Freezing rain': 'ବରଫ ଜମାଉଥିବା ବର୍ଷା',
    'Light snow': 'ହାଲୁକା ତୁଷାରପାତ',
    'Snow': 'ତୁଷାରପାତ',
    'Heavy snow': 'ପ୍ରବଳ ତୁଷାରପାତ',
    'Snow grains': 'ତୁଷାର କଣିକା',
    'Rain showers': 'ବର୍ଷା ଛାଟ',
    'Heavy rain showers': 'ପ୍ରବଳ ବର୍ଷା ଛାଟ',
    'Snow showers': 'ତୁଷାର ଛାଟ',
    'Heavy snow showers': 'ପ୍ରବଳ ତୁଷାର ଛାଟ',
    'Thunderstorm': 'ଘଡ଼ଘଡ଼ି ସହିତ ଝଡ଼',
    'Thunderstorm with hail': 'କୁଆପଥର ସହିତ ଝଡ଼',
    'Thunderstorm with heavy hail': 'ପ୍ରବଳ କୁଆପଥର ସହିତ ଝଡ଼',
    'Conditions unavailable': 'ପାଣିପାଗ ସ୍ଥିତି ଉପଲବ୍ଧ ନାହିଁ',
    'Feedback': 'ମତାମତ',
    'Share Your Feedback': 'ଆପଣଙ୍କ ମତାମତ ଦିଅନ୍ତୁ',
    'View Details': 'ବିବରଣୀ ଦେଖନ୍ତୁ',
    'Continue Browsing': 'ମେନୁ ଦେଖନ୍ତୁ',
    'We’d love to hear about your visit. Tell us what you enjoyed or how we can make your next cup even better.': 'ଆପଣଙ୍କ ଅନୁଭୂତି ଆମ ପାଇଁ ମୂଲ୍ୟବାନ। କଣ ଭଲ ଲାଗିଲା କିମ୍ବା ଆମେ କିପରି ଆହୁରି ଭଲ କରିପାରିବୁ ଜଣାନ୍ତୁ।',
    'Name (optional)': 'ନାମ (ଇଚ୍ଛାଧୀନ)',
    'Your name': 'ଆପଣଙ୍କ ନାମ',
    'Rate your visit': 'ଆପଣଙ୍କ ଅନୁଭୂତିକୁ ରେଟ୍ କରନ୍ତୁ',
    'Your feedback': 'ଆପଣଙ୍କ ମତାମତ',
    'Tell us about the chai, food, or atmosphere...': 'ଚା, ଖାଦ୍ୟ କିମ୍ବା ପରିବେଶ ବିଷୟରେ ଜଣାନ୍ତୁ...',
    'Photos (optional)': 'ଫଟୋ (ଇଚ୍ଛାଧୀନ)',
    'Add up to 3 photos of your visit, selfie, or favorite dish. JPEG, PNG, or WebP; 5 MB max each.': 'ଆପଣଙ୍କ ଆଗମନ, ସେଲ୍ଫି କିମ୍ବା ପସନ୍ଦର ଖାଦ୍ୟର ସର୍ବାଧିକ ୩ଟି ଫଟୋ ଯୋଡ଼ନ୍ତୁ। JPEG, PNG କିମ୍ବା WebP; ପ୍ରତିଟି ସର୍ବାଧିକ ୫ MB।',
    'Choose photos': 'ଫଟୋ ବାଛନ୍ତୁ',
    'Remove image': 'ଫଟୋ ହଟାନ୍ତୁ',
    'You can attach up to 3 photos.': 'ସର୍ବାଧିକ ୩ଟି ଫଟୋ ଯୋଡ଼ିପାରିବେ।',
    'Only JPEG, PNG, or WebP images are supported.': 'କେବଳ JPEG, PNG କିମ୍ବା WebP ଫଟୋ ଗ୍ରହଣୀୟ।',
    'Each photo must be 5 MB or smaller.': 'ପ୍ରତିଟି ଫଟୋ ୫ MB କିମ୍ବା ତାଠାରୁ କମ୍ ହେବା ଆବଶ୍ୟକ।',
    'Please add a rating and feedback message.': 'ଦୟାକରି ରେଟିଂ ଓ ମତାମତ ଦିଅନ୍ତୁ।',
    'This demo previews your feedback and photos in this browser only. It does not send or store them.': 'ଏହି ଡେମୋ ଆପଣଙ୍କ ମତାମତ ଓ ଫଟୋକୁ କେବଳ ଏହି ବ୍ରାଉଜରରେ ଦେଖାଏ। ଏହା ପଠାଏ କିମ୍ବା ସଞ୍ଚୟ କରେ ନାହିଁ।',
    'Submit Feedback': 'ମତାମତ ଦାଖଲ କରନ୍ତୁ',
    'Thanks for helping us improve!': 'ଆମକୁ ଉନ୍ନତ କରିବାରେ ସାହାଯ୍ୟ ପାଇଁ ଧନ୍ୟବାଦ!',
    'Your feedback is ready, but this demo has no server to receive it.': 'ଆପଣଙ୍କ ମତାମତ ପ୍ରସ୍ତୁତ, କିନ୍ତୁ ଏହି ଡେମୋରେ ଏହା ଗ୍ରହଣ କରିବାକୁ ସର୍ଭର ନାହିଁ।',
    'Write another review': 'ଆଉ ଏକ ମତାମତ ଲେଖନ୍ତୁ',
    'stars': 'ଷ୍ଟାର',
    'Interactive Menu': 'ମେନୁ ଦେଖନ୍ତୁ',
    'Our Story & Vibe': 'ଆମ କାହାଣୀ',
    'Reserve & Visit': 'ବୁକିଂ ଓ ଠିକଣା',
    'Reserve a Table & Location': 'ଟେବୁଲ ବୁକ୍ ଓ ଠିକଣା',
    'Open Table Order': 'ଅର୍ଡର ଖୋଲନ୍ତୁ',
    'Table Order': 'ଟେବୁଲ ଅର୍ଡର',
    'Sip Happens • Charcha Always': 'ଚା ହେଉ • ଗପ ଚାଲୁ',
    'Acharya Vihar • Open 9 AM – 11 PM': 'ଆଚାର୍ଯ୍ୟ ବିହାର • ସକାଳ ୯ – ରାତି ୧୧',
    'Sip Happens.': 'ଚା ହେଉ!',
    'Charcha Follows.': 'ଗପ ଆପେ ଆପେ ଚାଲିବ।',
    'From smoky ': 'ଧୂଆଁ ମହକ ଥିବା ',
    ' and oven-baked ': ' ଓ ଚୁଲିରେ ବେକ୍ ହୋଇଥିବା ',
    ' to velvety ': ' ଠାରୁ ମସୃଣ ',
    ' and steaming ': ' ଓ ଧୂଆଁ ଉଠୁଥିବା ',
    '—crafted for unhurried Temple City conversations.': '—ଭୁବନେଶ୍ୱରର ଆରାମଦାୟକ ଗପସପ ପାଇଁ।',
    'Explore Tasting Menu': 'ମେନୁ ଦେଖନ୍ତୁ',
    'Book Your Adda Table': 'ଆପଣଙ୍କ ଟେବୁଲ ବୁକ୍ କରନ୍ତୁ',
    'Curated Dishes & Brews': 'ବଛା ଖାଦ୍ୟ ଓ ପାନୀୟ',
    'Bhubaneswar Adda Vibe': 'ଭୁବନେଶ୍ୱରର ଗପସପ',
    'Freshly Brewed & Baked': 'ତାଜା ପ୍ରସ୍ତୁତ ଓ ବେକ୍',
    'Hot Kulhad • ~₹79': 'ଗରମ କୁଲ୍ହଡ଼ • ~₹79',
    'Chai, Stories & Soul Food': 'ଚା, କାହାଣୀ ଓ ମନପସନ୍ଦ ଖାଦ୍ୟ',
    'Scroll to Menu': 'ମେନୁକୁ ଯାଆନ୍ତୁ',
    'Full Cafe Menu & Tasting Notes': 'କାଫେ ମେନୁ ଓ ସ୍ୱାଦ ବିବରଣୀ',
    'Curated Flavors for Every Craving': 'ପ୍ରତ୍ୟେକ ଇଚ୍ଛା ପାଇଁ ବଛା ସ୍ୱାଦ',
    'Tap any dish card to explore full chef tasting notes, spice & sweetness meters, pairing suggestions, and ingredients.': 'ଖାଦ୍ୟ କାର୍ଡକୁ ଟ୍ୟାପ୍ କରି ସ୍ୱାଦ, ମସଲା, ମିଠା, ସାଥୀ ଖାଦ୍ୟ ଓ ସାମଗ୍ରୀ ଦେଖନ୍ତୁ।',
    'Menu note: Prices shown are approximate Bhubaneswar café estimates (~₹) and may vary slightly at the counter.': 'ମେନୁ ସୂଚନା: ଦରଗୁଡ଼ିକ ଭୁବନେଶ୍ୱର କାଫେର ଆନୁମାନିକ ଦର (~₹); କାଉଣ୍ଟରରେ ସାମାନ୍ୟ ବଦଳିପାରେ।',
    'Search dishes, ingredients, or taste (e.g., smoky, Biscoff, chicken, chai)...': 'ଖାଦ୍ୟ, ସାମଗ୍ରୀ କିମ୍ବା ସ୍ୱାଦ ଖୋଜନ୍ତୁ (ଯେପରିକି ଚା, ଚିକେନ୍)...',
    'All': 'ସବୁ',
    'Veg': 'ନିରାମିଷ',
    'Non-Veg': 'ଆମିଷ',
    'Mains & Pizzas': 'ମୁଖ୍ୟ ଖାଦ୍ୟ ଓ ପିଜା',
    'Burgers & Sandwiches': 'ବର୍ଗର ଓ ସାଣ୍ଡୱିଚ୍',
    'Starters & Soups': 'ଷ୍ଟାର୍ଟର ଓ ସୁପ୍',
    'Desserts & Bakery': 'ମିଠା ଓ ବେକେରି',
    'Chai, Coffee & Coolers': 'ଚା, କଫି ଓ ଥଣ୍ଡା ପାନୀୟ',
    'Showing': 'ଦେଖାଯାଉଛି',
    'item': 'ଖାଦ୍ୟ',
    'items': 'ଖାଦ୍ୟ',
    'in': 'ରେ',
    'Reset Filters': 'ଫିଲ୍ଟର ହଟାନ୍ତୁ',
    'No matching dishes found': 'ମେଳ ଖାଉଥିବା ଖାଦ୍ୟ ମିଳିଲା ନାହିଁ',
    'Try searching for another flavor note like “creamy”, “chai”, or “chicken”.': '“କ୍ରିମି”, “ଚା” କିମ୍ବା “ଚିକେନ୍” ଖୋଜି ଦେଖନ୍ତୁ।',
    'Must Try': 'ନିଶ୍ଚୟ ଚାଖନ୍ତୁ',
    'Spice Level': 'ମସଲାର ମାତ୍ରା',
    'Sweetness': 'ମିଠାପଣ',
    'Pairs with:': 'ସହିତ ଭଲ ଲାଗେ:',
    'Tasting Notes & Ingredients →': 'ସ୍ୱାଦ ଓ ସାମଗ୍ରୀ →',
    'Add': 'ଯୋଡ଼ନ୍ତୁ',
    'Our Story & Temple City Vibe': 'ଆମ କାହାଣୀ ଓ ମନ୍ଦିର ସହରର ମଜା',
    'Bhubaneswar’s Coziest Corner for ': 'ଭୁବନେଶ୍ୱରର ଆରାମଦାୟକ ଠିକଣା: ',
    'Chai, Food & Unfiltered Adda.': 'ଚା, ଖାଦ୍ୟ ଓ ଖୋଲା ଗପସପ।',
    'Nestled right in the heart of': 'ଆଚାର୍ଯ୍ୟ ବିହାରର ମଧ୍ୟଭାଗରେ, ',
    ' was born from a simple Odisha ritual: the magic that happens when a steaming kulhad of masala chai meets hearty continental comfort food and hours of unhurried conversation.': ' ଓଡ଼ିଶାର ଏକ ସୁନ୍ଦର ପରମ୍ପରାରୁ ଆରମ୍ଭ ହୋଇଥିଲା—ଗରମ କୁଲ୍ହଡ଼ ଚା, ସୁସ୍ୱାଦୁ ଖାଦ୍ୟ ଓ ଅନେକ ଆରାମଦାୟକ ଗପ।',
    'Whether you’re catching up after college lectures, hosting a creative brainstorm over Vietnamese Iced Coffee, or sharing a Peri Peri Chicken Pizza with friends on a breezy Bhubaneswar evening, our warm terracotta courtyard welcomes you like home.': 'କଲେଜ୍ ପରେ ସାଙ୍ଗମାନଙ୍କ ସହ ମିଶିବା ହେଉ, କଫି ସହ ନୂଆ ଭାବନା ବାଣ୍ଟିବା ହେଉ କିମ୍ବା ପିଜା ଖାଇବା—ଆମ ଅଗଣା ଆପଣଙ୍କୁ ଘର ଭଳି ଆପଣାର କରିବ।',
    'Artisanal Kitchen': 'ସ୍ୱତନ୍ତ୍ର ରୋଷେଇଘର',
    'From slow-simmered Stroganoff and Cordon Bleu to hand-stretched pizzas baked to order.': 'ଧୀରେ ପ୍ରସ୍ତୁତ ଷ୍ଟ୍ରୋଗାନଫ୍ ଠାରୁ ତାଜା ବେକ୍ ପିଜା ପର୍ଯ୍ୟନ୍ତ।',
    'No-Rush Hospitality': 'ଆରାମଦାୟକ ଆତିଥ୍ୟ',
    'Board games, warm acoustic playlists, and cozy seating open daily from 9 AM to 11 PM.': 'ବୋର୍ଡ ଗେମ୍, ମଧୁର ସଙ୍ଗୀତ ଓ ଆରାମଦାୟକ ଆସନ—ପ୍ରତିଦିନ ସକାଳ ୯ରୁ ରାତି ୧୧ଟା।',
    'Kulhad & Craft Brews': 'କୁଲ୍ହଡ଼ ଓ ବିଶେଷ ପାନୀୟ',
    'Traditional ginger-cardamom kulhad chai alongside Chikmagalur espressos and Kashmiri Kahwa.': 'ଅଦା-ଗୁଜୁରାତି କୁଲ୍ହଡ଼ ଚା ସହ ଚିକମାଗାଲୁର ଏସ୍ପ୍ରେସୋ ଓ କାଶ୍ମୀରୀ କାହୱା।',
    'Monsoon Comfort Bowls': 'ବର୍ଷା ଦିନର ଆରାମଦାୟକ ସୁପ୍',
    'Roasted Tomato Basil, Tom Yum Chicken, and creamy soups crafted for Bhubaneswar’s rainy afternoons.': 'ଭୁବନେଶ୍ୱରର ବର୍ଷା ଅପରାହ୍ନ ପାଇଁ ଟମାଟୋ ବେସିଲ୍, ଟମ୍ ୟମ୍ ଚିକେନ୍ ଓ କ୍ରିମି ସୁପ୍।',
    'Hearty Mains & Pizzas': 'ଭରପୂର ମୁଖ୍ୟ ଖାଦ୍ୟ ଓ ପିଜା',
    'Juicy Peri Peri Grilled Chicken, Shepherd’s Pie, and loaded Animal Nachos made for sharing.': 'ରସାଳ ପେରି ପେରି ଚିକେନ୍, ଶେଫର୍ଡ୍ସ ପାଇ ଓ ସାଙ୍ଗମାନଙ୍କ ସହ ବାଣ୍ଟି ଖାଇବା ନାଚୋସ୍।',
    'In-House Bakery': 'ନିଜସ୍ୱ ବେକେରି',
    'Velvety Biscoff & Nutella Cheesecakes paired with warm dark chocolate walnut brownies.': 'ବିସ୍କଫ୍ ଓ ନୁଟେଲା ଚିଜ୍‌କେକ୍ ସହ ଗରମ ଚକୋଲେଟ୍ ବ୍ରାଉନି।',
    'Visit Us in Bhubaneswar': 'ଭୁବନେଶ୍ୱରରେ ଆମକୁ ଭେଟନ୍ତୁ',
    'Drop By for a Cup & Conversation': 'ଚା ଓ ଗପ ପାଇଁ ଆସନ୍ତୁ',
    'Conveniently located near Acharya Vihar Square with cozy indoor AC seating and a breezy evening patio.': 'ଆଚାର୍ଯ୍ୟ ବିହାର ଛକ ନିକଟରେ—ଆରାମଦାୟକ ଏସି ଆସନ ଓ ଖୋଲା ସନ୍ଧ୍ୟା ଅଗଣା।',
    'Address': 'ଠିକଣା',
    'Opening Hours': 'ଖୋଲିବା ସମୟ',
    'Charcha Desk': 'ଚର୍ଚ୍ଚା ଡେସ୍କ',
    'Neighborhood Landmark': 'ପାଖର ଚିହ୍ନ',
    'Reserve a Table': 'ଟେବୁଲ ବୁକ୍ କରନ୍ତୁ',
    'Save Your Favorite Corner': 'ଆପଣଙ୍କ ପସନ୍ଦର ଜାଗା ବୁକ୍ କରନ୍ତୁ',
    'Planning a birthday adda, date, or team coffee catch-up? Book ahead in seconds.': 'ଜନ୍ମଦିନ, ସାଙ୍ଗମାନଙ୍କ ମିଳନ କିମ୍ବା ଟିମ୍ କଫି ପାଇଁ ଏବେ ଟେବୁଲ ବୁକ୍ କରନ୍ତୁ।',
    'Your Name *': 'ଆପଣଙ୍କ ନାମ *',
    'Phone Number *': 'ଫୋନ୍ ନମ୍ବର *',
    'Date': 'ତାରିଖ',
    'Preferred Time': 'ପସନ୍ଦର ସମୟ',
    'Party Size': 'ଲୋକଙ୍କ ସଂଖ୍ୟା',
    'Special Requests (Optional)': 'ବିଶେଷ ଅନୁରୋଧ (ଇଚ୍ଛାଧୀନ)',
    'Confirm Table Reservation': 'ଟେବୁଲ ବୁକିଂ ନିଶ୍ଚିତ କରନ୍ତୁ',
    'Your Table is Reserved!': 'ଆପଣଙ୍କ ଟେବୁଲ ବୁକ୍ ହୋଇଗଲା!',
    'We’ve blocked your spot at': 'ଆପଣଙ୍କ ସ୍ଥାନ ବୁକ୍ ହୋଇଛି:',
    '. A warm kulhad of chai awaits you!': '। ଗରମ କୁଲ୍ହଡ଼ ଚା ଆପଣଙ୍କ ଅପେକ୍ଷାରେ!',
    'Chai Pe Charcha, Acharya Vihar': 'ଚାଇ ପେ ଚର୍ଚ୍ଚା, ଆଚାର୍ଯ୍ୟ ବିହାର',
    'Make Another Booking': 'ଆଉ ଏକ ବୁକିଂ କରନ୍ତୁ',
    'Taste Profile': 'ସ୍ୱାଦର ପ୍ରକାର',
    'Estimated Prep Time': 'ପ୍ରସ୍ତୁତିର ଆନୁମାନିକ ସମୟ',
    'Key Ingredients': 'ମୁଖ୍ୟ ସାମଗ୍ରୀ',
    'Chef’s Pairing Recommendation': 'ସେଫ୍‌ଙ୍କ ସହିତ ଖାଇବା ପରାମର୍ଶ',
    'Close': 'ବନ୍ଦ କରନ୍ତୁ',
    'Add to Table Order (~₹': 'ଟେବୁଲ ଅର୍ଡରରେ ଯୋଡ଼ନ୍ତୁ (~₹',
    'Your Table Order': 'ଆପଣଙ୍କ ଟେବୁଲ ଅର୍ଡର',
    'Seating Spot:': 'ବସିବା ସ୍ଥାନ:',
    'Sent to the Kitchen!': 'ରୋଷେଇଘରକୁ ଅର୍ଡର ଗଲା!',
    'Your table tray is empty': 'ଆପଣଙ୍କ ଅର୍ଡର ଖାଲି ଅଛି',
    'Estimated Subtotal': 'ଆନୁମାନିକ ମୋଟ',
    'Taxes & Packaging': 'ଟ୍ୟାକ୍ସ ଓ ପ୍ୟାକିଂ',
    'Calculated at counter': 'କାଉଣ୍ଟରରେ ଯୋଡ଼ାଯିବ',
    'Send Order to Kitchen (~₹': 'ରୋଷେଇଘରକୁ ଅର୍ଡର ପଠାନ୍ତୁ (~₹',
    'Switch to dark mode': 'ଡାର୍କ ମୋଡ୍ କରନ୍ତୁ',
    'Switch to light mode': 'ଲାଇଟ୍ ମୋଡ୍ କରନ୍ତୁ',
    'Toggle Menu': 'ମେନୁ ଖୋଲନ୍ତୁ କିମ୍ବା ବନ୍ଦ କରନ୍ତୁ',
    'Select language': 'ଭାଷା ବାଛନ୍ତୁ',
    '2 Guests': '2 ଜଣ',
    '4 Guests': '4 ଜଣ',
    '6 Guests': '6 ଜଣ',
    '8+ Group Adda': '8+ ଜଣଙ୍କ ଦଳ',
    'Monday – Sunday: 9:00 AM – 11:00 PM': 'ସୋମବାର – ରବିବାର: ସକାଳ ୯:୦୦ – ରାତି ୧୧:୦୦',
    '+91 674-254-8890 • Walk-ins & Group Bookings Welcome': '+91 674-254-8890 • ବିନା ବୁକିଂ ଓ ଦଳୀୟ ବୁକିଂ ସ୍ୱାଗତ',
    'Acharya Vihar • NH-16 Junction': 'ଆଚାର୍ଯ୍ୟ ବିହାର • NH-16 ଛକ',
    '2 mins from Acharya Vihar Square • Parking Available': 'ଆଚାର୍ଯ୍ୟ ବିହାର ଛକରୁ ୨ ମିନିଟ୍ • ପାର୍କିଂ ଉପଲବ୍ଧ',
    'Window seat, birthday cheesecake candle, extra spicy peri-peri...': 'ଝରକା ପାଖ ସିଟ୍, ଜନ୍ମଦିନ ମହମବତୀ, ଅଧିକ ମସଲା...',
    'e.g., Ananya Mohanty': 'ଯେପରିକି, ଅନନ୍ୟା ମହାନ୍ତି',
    'e.g., +91 98610 XXXXX': 'ଯେପରିକି, +91 98610 XXXXX',
    'Spiced': 'ମସଲାଯୁକ୍ତ',
    'Earthy': 'ମାଟିର ସୁଗନ୍ଧ',
    'Aromatic': 'ସୁଗନ୍ଧିତ',
    'Comforting': 'ଆରାମଦାୟକ',
    'Zesty': 'ଚଟପଟା',
    'Floral': 'ଫୁଲର ସୁଗନ୍ଧ',
    'Robust': 'ମଜଭୁତ',
    'Rich': 'ଭରପୂର',
    'Nutty': 'ବାଦାମଯୁକ୍ତ',
    'Velvety': 'ମସୃଣ',
    'Smoky': 'ଧୂଆଁ ମହକ',
    'Fiery': 'ଅତି ରାଗ',
    'Tangy': 'ଖଟା-ମିଠା',
    'Juicy': 'ରସାଳ',
    'Creamy': 'କ୍ରିମି',
    'Savory': 'ସୁସ୍ୱାଦୁ',
    'Crispy': 'କୁରୁକୁରା',
    'Hearty': 'ଭରପୂର',
    'Buttery': 'ବଟର ମହକ',
    'Umami': 'ଉମାମି',
    'Cheesy': 'ଚିଜ୍‌ଯୁକ୍ତ',
    'Spicy': 'ମସଲାଯୁକ୍ତ',
    'Crisp': 'କୁରୁକୁରା',
    'Tandoori': 'ତନ୍ଦୁରୀ',
    'Crunchy': 'କରକରା',
    'Herby': 'ଔଷଧୀୟ ପତ୍ରର ସୁଗନ୍ଧ',
    'Flaky': 'ସ୍ତରଯୁକ୍ତ',
    'Garlicky': 'ରସୁଣର ସୁଗନ୍ଧ',
    'Succulent': 'ରସାଳ',
    'Sweet-Tangy': 'ମିଠା-ଖଟା',
    'Soothing': 'ଆରାମଦାୟକ',
    'Loaded': 'ଭରପୂର',
    'Golden': 'ସୁନେଲି',
    'Hot & Sour': 'ରାଗ-ଖଟା',
    'Citrusy': 'ଲେମ୍ବୁର ସ୍ୱାଦ',
    'Bold': 'ମଜଭୁତ',
    'Caramelized': 'କ୍ୟାରାମେଲ୍ ସ୍ୱାଦ',
    'Hazelnut': 'ହେଜେଲନଟ୍',
    'Chocolaty': 'ଚକୋଲେଟ୍ ସ୍ୱାଦ',
    'Silky': 'ମସୃଣ',
    'Dense': 'ଘନ',
    'Tangy-Sweet': 'ଖଟା-ମିଠା',
    'Vanilla': 'ଭାନିଲା',
    'Classic': 'ପାରମ୍ପରିକ',
    'Balanced': 'ସନ୍ତୁଳିତ',
    'Indulgent': 'ବିଶେଷ ସ୍ୱାଦିଷ୍ଟ',
    'Punchy': 'ଚଟପଟା',
    'Cooling': 'ଥଣ୍ଡା',
    'Clean': 'ସତେଜ',
    'Herbal': 'ଔଷଧୀୟ ପତ୍ରଯୁକ୍ତ',
    'Light': 'ହାଲୁକା',
    'Warming': 'ଉଷ୍ମତାଦାୟକ',
    'Sweet': 'ମିଠା',
    'Smooth': 'ମସୃଣ',
    'Milky': 'କ୍ଷୀରଯୁକ୍ତ',
    'Refreshing': 'ସତେଜ',
    'Chilled': 'ଥଣ୍ଡା',
    'Caramel-Sweet': 'କ୍ୟାରାମେଲ୍-ମିଠା',
    'Roast Strength': 'ଭଜାର ତୀବ୍ରତା',
    'Refreshment': 'ସତେଜତା',
    'Roasted': 'ଭଜା',
    'Bittersweet': 'ପିତା-ମିଠା',
    'Intense': 'ତୀବ୍ର',
    'Decadent': 'ବିଶେଷ ମଜାଦାର',
    'Fudgy': 'ନରମ ଓ ଘନ',
    'Dark Cocoa': 'ଡାର୍କ କୋକୋ',
    'Gooey': 'ନରମ',
    'Warm': 'ଗରମ',
    'Steaming Kulhad Chai Illustration': 'ବାଷ୍ପ ଉଠୁଥିବା କୁଲ୍ହଡ଼ ଚାର ଚିତ୍ର',
    '(Approx. Bhubaneswar Café Pricing)': '(ଭୁବନେଶ୍ୱର କାଫେର ଆନୁମାନିକ ଦର)',
    'Table 01 (Window)': 'ଟେବୁଲ 01 (ଝରକା)',
    'Table 04 (Courtyard)': 'ଟେବୁଲ 04 (ଅଗଣା)',
    'Table 07 (Lounge Sofa)': 'ଟେବୁଲ 07 (ସୋଫା)',
    'Takeaway Parcel': 'ପାର୍ସଲ',
    'each': 'ପ୍ରତିଟି',
    'Our tea masters and chefs are preparing your order for': 'ଆମ ଚା ବିଶେଷଜ୍ଞ ଓ ସେଫ୍ ଆପଣଙ୍କ ଅର୍ଡର ପ୍ରସ୍ତୁତ କରୁଛନ୍ତି:',
    'Sit back and enjoy the charcha!': 'ଆରାମରେ ବସି ଗପର ମଜା ନିଅନ୍ତୁ!',
    'Add some hot kulhad chai, pizzas, or cheesecake from the menu!': 'ମେନୁରୁ ଗରମ କୁଲ୍ହଡ଼ ଚା, ପିଜା କିମ୍ବା ଚିଜ୍‌କେକ୍ ଯୋଡ଼ନ୍ତୁ!',
    'M5R, 27, Acharya Vihar, Bhubaneswar • Open 9 AM – 11 PM': 'M5R, 27, ଆଚାର୍ଯ୍ୟ ବିହାର, ଭୁବନେଶ୍ୱର • ସକାଳ ୯ – ରାତି ୧୧',
    '*Prices listed are approximate (~₹) café estimates. Crafted with warmth in Odisha.': '*ଦରଗୁଡ଼ିକ ଆନୁମାନିକ କାଫେ ଦର (~₹)। ଓଡ଼ିଶାର ଆତ୍ମୀୟତା ସହ।',
    'Chai Pe Charcha — Sip Happens': 'ଚାଇ ପେ ଚର୍ଚ୍ଚା — ଚା ହେଉ!',
    'Vegetarian': 'ନିରାମିଷ',
    'Non-Vegetarian': 'ଆମିଷ',
    'Close modal': 'ବନ୍ଦ କରନ୍ତୁ',
    'Decrease quantity': 'ପରିମାଣ କମାନ୍ତୁ',
    'Increase quantity': 'ପରିମାଣ ବଢ଼ାନ୍ତୁ'
  }
};

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('cafe-language');
    return savedLanguage === 'hi' || savedLanguage === 'or' ? savedLanguage : 'en';
  });
  const [theme, setTheme] = useState<'light' | 'dark'>(() => (
    localStorage.getItem('cafe-theme') === 'dark' ? 'dark' : 'light'
  ));
  const t = (text: string) => TRANSLATIONS[language][text] ?? text;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'veg' | 'non-veg'
  const [searchQuery, setSearchQuery] = useState('');
  type MenuItem = (typeof MENU_ITEMS)[number];
  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackImages, setFeedbackImages] = useState<FeedbackImage[]>([]);
  const [feedbackImageError, setFeedbackImageError] = useState('');
  const [feedbackError, setFeedbackError] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const previewUrls = useRef(new Set<string>());
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState(false);
  const [weatherRefresh, setWeatherRefresh] = useState(0);

  // Scroll listener for navbar transition
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let activeController: AbortController | null = null;

    const loadWeather = async () => {
      activeController?.abort();
      const controller = new AbortController();
      activeController = controller;
      let didTimeout = false;
      const timeoutId = window.setTimeout(() => {
        didTimeout = true;
        controller.abort();
      }, 12000);
      setWeatherLoading(true);
      setWeatherError(false);

      try {
        const response = await fetch(WEATHER_API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(`Weather request failed: ${response.status}`);
        const payload: unknown = await response.json();
        if (!isWeatherApiResponse(payload)) throw new Error('Weather response was invalid.');

        const current = payload.current;
        if (![0, 1].includes(current.is_day) || !Number.isInteger(current.weather_code)) {
          throw new Error('Weather response was invalid.');
        }

        setWeather({
          temperature: current.temperature_2m,
          apparentTemperature: current.apparent_temperature,
          isDay: current.is_day === 1,
          condition: WEATHER_CONDITIONS[current.weather_code] ?? {
            label: 'Conditions unavailable',
            effect: 'cloudy',
            icon: 'cloud'
          }
        });
      } catch {
        if (controller.signal.aborted && !didTimeout) return;
        setWeatherError(true);
      } finally {
        window.clearTimeout(timeoutId);
        if (!controller.signal.aborted || didTimeout) setWeatherLoading(false);
      }
    };

    void loadWeather();
    const intervalId = window.setInterval(() => void loadWeather(), WEATHER_REFRESH_INTERVAL);

    return () => {
      window.clearInterval(intervalId);
      activeController?.abort();
    };
  }, [weatherRefresh]);

  useEffect(() => {
    localStorage.setItem('cafe-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('cafe-language', language);
    document.documentElement.lang = language === 'or' ? 'or-IN' : `${language}-IN`;
    document.title = t('Chai Pe Charcha — Sip Happens');
  }, [language]);

  useEffect(() => () => {
    previewUrls.current.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = event.currentTarget.value;
    if (value === 'en' || value === 'hi' || value === 'or') {
      setLanguage(value);
    }
  };

  const languageSelect = (className: string) => (
    <select
      value={language}
      onChange={handleLanguageChange}
      aria-label={t('Select language')}
      className={className}
    >
      <option value="en">English</option>
      <option value="hi">हिन्दी</option>
      <option value="or">ଓଡ଼ିଆ</option>
    </select>
  );

  const translatePrepTime = (time: string) => {
    const minutes = /^(\d+)\s+mins?$/.exec(time);
    if (!minutes || language === 'en') return time;
    return language === 'hi' ? `${minutes[1]} मिनट` : `${minutes[1]} ମିନିଟ୍`;
  };

  // Filtered Menu Items
  const filteredItems = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesDiet =
        dietFilter === 'all' ||
        (dietFilter === 'veg' && item.isVeg) ||
        (dietFilter === 'non-veg' && !item.isVeg);
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.tasteProfile.some((t) => t.toLowerCase().includes(query)) ||
        item.ingredients.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesDiet && matchesSearch;
    });
  }, [selectedCategory, dietFilter, searchQuery]);

  const handleFeedbackImagesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.currentTarget.files ?? []);
    event.currentTarget.value = '';
    if (files.length === 0) return;

    const validFiles: File[] = [];
    let error = '';
    for (const file of files) {
      if (!ACCEPTED_IMAGE_TYPES.has(file.type)) {
        error = t('Only JPEG, PNG, or WebP images are supported.');
      } else if (file.size > MAX_FEEDBACK_IMAGE_SIZE) {
        error = t('Each photo must be 5 MB or smaller.');
      } else {
        validFiles.push(file);
      }
    }

    const remainingSlots = MAX_FEEDBACK_IMAGES - feedbackImages.length;
    if (validFiles.length > remainingSlots) {
      error = t('You can attach up to 3 photos.');
    }

    const acceptedFiles = validFiles.slice(0, Math.max(0, remainingSlots));
    const newImages = acceptedFiles.map((file) => {
      const previewUrl = URL.createObjectURL(file);
      previewUrls.current.add(previewUrl);
      return { id: previewUrl, file, previewUrl };
    });

    if (newImages.length > 0) {
      setFeedbackImages((current) => [...current, ...newImages]);
      setFeedbackSubmitted(false);
    }
    setFeedbackImageError(error);
  };

  const handleRemoveFeedbackImage = (image: FeedbackImage) => {
    URL.revokeObjectURL(image.previewUrl);
    previewUrls.current.delete(image.previewUrl);
    setFeedbackImages((current) => current.filter(({ id }) => id !== image.id));
    setFeedbackImageError('');
    setFeedbackSubmitted(false);
  };

  const handleFeedbackSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (feedbackRating === 0 || !feedbackMessage.trim()) {
      setFeedbackError(t('Please add a rating and feedback message.'));
      return;
    }
    setFeedbackError('');
    setFeedbackSubmitted(true);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div data-theme={theme} className="min-h-screen bg-[#FAF5EE] text-[#2C1810] font-sans selection:bg-[#C85A32] selection:text-white overflow-x-hidden transition-colors duration-300">
      {/* Custom Keyframe Animations */}
      <style>{`
        @keyframes steamRise {
          0% {
            transform: translateY(0) scale(0.95);
            opacity: 0;
          }
          40% {
            opacity: 0.65;
          }
          100% {
            transform: translateY(-42px) scale(1.25);
            opacity: 0;
          }
        }
        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(2deg);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-steam-1 {
          animation: steamRise 3.2s ease-in-out infinite;
        }
        .animate-steam-2 {
          animation: steamRise 3.2s ease-in-out 1.1s infinite;
        }
        .animate-steam-3 {
          animation: steamRise 3.2s ease-in-out 2.2s infinite;
        }
        .animate-float {
          animation: floatSlow 5s ease-in-out infinite;
        }
        .animate-card-enter {
          animation: fadeInUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes logoWiggle {
          0%, 100% { transform: rotate(0deg) translateY(0); }
          35% { transform: rotate(-7deg) translateY(-2px); }
          70% { transform: rotate(5deg) translateY(0); }
        }
        @keyframes logoSteam {
          from { opacity: 0; transform: translateY(5px) scaleX(0.8); }
          45% { opacity: 0.85; }
          to { opacity: 0; transform: translateY(-7px) scaleX(1.1); }
        }
        .logo-cup {
          animation: logoWiggle 3.2s ease-in-out infinite;
          transform-origin: 50% 70%;
        }
        .logo-steam {
          animation: logoSteam 1.8s ease-in-out infinite;
        }
        /* Hide scrollbars cleanly for horizontal tabs */
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div
      className={`weather-page-effects weather-page-effects-${weather?.condition.effect ?? 'cloudy'}`}
      aria-hidden="true"
      >
      {weather && ['rain', 'snow', 'storm'].includes(weather.condition.effect) &&
        Array.from({ length: 16 }, (_, index) => (
          <span key={index} className="weather-particle" />
        ))}
      </div>

      {/* ================= NAVIGATION BAR ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled
            ? 'bg-[#FAF5EE]/95 backdrop-blur-md shadow-md border-b border-[#E5D5C3]'
            : 'bg-transparent'
          }`}
      >
        <div
          className={`weather-strip weather-${weather?.condition.effect ?? 'cloudy'}`}
          role="region"
          aria-label={t('Current weather for Bhubaneswar')}
          aria-live="polite"
          aria-atomic="true"
        >
          <div
            className={`weather-atmosphere weather-atmosphere-${weather?.condition.effect ?? 'cloudy'}`}
            aria-hidden="true"
          >
            {weather && ['rain', 'snow', 'storm'].includes(weather.condition.effect) &&
              Array.from({ length: 12 }, (_, index) => (
                <span key={index} className="weather-particle" />
              ))}
          </div>
          <div className="weather-content">
            <div className="weather-condition">
              <span className="weather-icon-shell">
                <WeatherIcon name={weather?.condition.icon ?? 'cloud'} isDay={weather?.isDay ?? true} />
              </span>
              <div className="weather-copy">
                <span className="weather-label">
                  {weather
                    ? t(weather.condition.label)
                    : t(weatherError ? 'Weather unavailable' : 'Loading weather...')}
                </span>
                <span className="weather-location">{t('Weather in Bhubaneswar')}</span>
              </div>
            </div>
            {weather && (
              <div className="weather-reading">
                <strong aria-label={`${Math.round(weather.temperature)}°C`}>
                  {Math.round(weather.temperature)}°C
                </strong>
                <span>
                  {t('Feels like')} {Math.round(weather.apparentTemperature)}°
                </span>
              </div>
            )}
            {weatherLoading && weather && (
              <span className="weather-refreshing">{t('Loading weather...')}</span>
            )}
            <div className="weather-tagline">
              <Sparkles className="weather-tagline-sparkle" aria-hidden="true" />
              <span>{t('Rain or shine, chai time!')}</span>
              <span className="weather-tagline-cup" aria-hidden="true">☕</span>
            </div>
            {weatherError && (
              <button
                type="button"
                className="weather-retry"
                onClick={() => setWeatherRefresh((current) => current + 1)}
              >
                {t('Try again')}
              </button>
            )}
          </div>
        </div>
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between ${scrolled ? 'py-3' : 'py-5'}`}
        >
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 sm:gap-3 text-left group focus:outline-none"
          >
            <div className="relative w-8 h-8 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#C85A32] to-[#7A351D] flex items-center justify-center text-[#FAF5EE] shadow-lg group-hover:scale-105 transition-transform">
              <span className="logo-steam absolute top-1 left-1/2 -translate-x-1/2 text-[#FFE0A6] text-[10px] leading-none" aria-hidden="true">〰</span>
              <Coffee className="logo-cup w-4 h-4 sm:w-6 sm:h-6" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#E5A93C] animate-ping" />
            </div>
            <div>
              <span className="block font-serif text-sm sm:text-xl md:text-2xl font-bold tracking-tight text-[#2C1810] leading-none whitespace-nowrap">
                Chai Pe Charcha
              </span>
              <span className="hidden min-[380px]:block text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#8C5843] font-semibold whitespace-nowrap">
                Sip Happens • Charcha Always
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8 text-sm font-medium text-[#5A3A29]">
            <button
              onClick={() => scrollToSection('menu')}
              className="hover:text-[#C85A32] transition-colors cursor-pointer"
            >
              {t('Interactive Menu')}
            </button>
            <button
              onClick={() => scrollToSection('story')}
              className="hover:text-[#C85A32] transition-colors cursor-pointer"
            >
              {t('Our Story & Vibe')}
            </button>
            <button
              onClick={() => scrollToSection('feedback')}
              className="hover:text-[#C85A32] transition-colors cursor-pointer"
            >
              {t('Feedback')}
            </button>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <label className="hidden lg:block">
              <span className="sr-only">{t('Language')}</span>
              {languageSelect('max-w-28 rounded-xl border border-[#DFCBB4] bg-[#EFE4D6] px-2.5 py-2 text-sm font-semibold text-[#2C1810]')}
            </label>

            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-xl bg-[#EFE4D6] text-[#2C1810] hover:bg-[#E4D3BE] transition-colors"
              aria-label={t(`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`)}
              title={t(`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`)}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-[#EFE4D6] text-[#2C1810]"
              aria-label={t('Toggle Menu')}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden bg-[#FAF5EE] border-b border-[#E5D5C3] px-6 py-4 space-y-3 shadow-xl">
            <button
              onClick={() => scrollToSection('menu')}
              className="block w-full text-left py-2 font-medium text-[#2C1810] hover:text-[#C85A32]"
            >
              {t('Interactive Menu')}
            </button>
            <button
              onClick={() => scrollToSection('story')}
              className="block w-full text-left py-2 font-medium text-[#2C1810] hover:text-[#C85A32]"
            >
              {t('Our Story & Vibe')}
            </button>
            <button
              onClick={() => scrollToSection('feedback')}
              className="block w-full text-left py-2 font-medium text-[#2C1810] hover:text-[#C85A32]"
            >
              {t('Feedback')}
            </button>
            <label className="flex items-center justify-between gap-4 pt-3 border-t border-[#E5D5C3] text-sm font-semibold text-[#2C1810]">
              <span>{t('Language')}</span>
              {languageSelect('min-w-32 rounded-xl border border-[#DFCBB4] bg-[#EFE4D6] px-3 py-2 text-sm')}
            </label>
          </div>
        )}
      </header>

      {/* ================= HERO SECTION ================= */}
      <section
        id="hero"
        className="relative pt-48 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-gradient-to-b from-[#F3E5D3] via-[#FAF5EE] to-[#FAF5EE]"
      >
        {/* Ambient Decorative Circles */}
        <div className="absolute top-16 -left-24 w-80 h-80 rounded-full bg-[#C85A32]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 -right-24 w-96 h-96 rounded-full bg-[#E5A93C]/15 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBD9C3] border border-[#D8BEA0] text-[#7A351D] text-xs sm:text-sm font-semibold tracking-wide">
                <Sparkles className="w-4 h-4 text-[#C85A32]" />
                <span>{t('Acharya Vihar • Open 9 AM – 11 PM')}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C1810] leading-[1.12] tracking-tight">
                {t('Sip Happens.')}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C85A32] to-[#9E3D1B]">
                  {t('Charcha Follows.')}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#5C3D2E] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {t('From smoky ')}<strong className="text-[#2C1810]">Peri Peri Grilled Chicken</strong>{t(' and oven-baked ')}
                <strong className="text-[#2C1810]">Chicken Tikka Pizza</strong>{t(' to velvety ')}
                <strong className="text-[#2C1810]">Biscoff Cheesecakes</strong>{t(' and steaming ')}
                <strong className="text-[#2C1810]">Kulhad Masala Chai</strong>{t('—crafted for unhurried Temple City conversations.')}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => scrollToSection('menu')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#C85A32] to-[#A6421E] hover:from-[#B54D27] hover:to-[#8F3616] text-white font-semibold shadow-lg shadow-[#C85A32]/25 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Utensils className="w-4 h-4" />
                  <span>{t('Explore Tasting Menu')}</span>
                </button>
                <button
                  onClick={() => scrollToSection('feedback')}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#EFE4D6] hover:bg-[#E4D3BE] text-[#2C1810] font-semibold border border-[#D7C0A5] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquareText className="w-4 h-4 text-[#C85A32]" />
                  <span>{t('Share Your Feedback')}</span>
                </button>
              </div>

              {/* Quick Highlights */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E5D5C3] max-w-lg mx-auto lg:mx-0">
                <div>
                  <p className="font-serif text-2xl font-bold text-[#C85A32]">30+</p>
                  <p className="text-xs text-[#6E4D3B]">{t('Curated Dishes & Brews')}</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#C85A32]">4.8★</p>
                  <p className="text-xs text-[#6E4D3B]">{t('Bhubaneswar Adda Vibe')}</p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-bold text-[#C85A32]">100%</p>
                  <p className="text-xs text-[#6E4D3B]">{t('Freshly Brewed & Baked')}</p>
                </div>
              </div>
            </div>

            {/* Animated Kulhad & Steam Visual Illustration */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-[min(18rem,calc(100vw-2rem))] aspect-square sm:w-[22rem] rounded-[2.5rem] bg-gradient-to-br from-[#2C1810] via-[#432518] to-[#693620] p-5 sm:p-8 shadow-2xl flex flex-col items-center justify-center animate-float border-4 border-[#E5C9A8]">
                {/* Animated SVG Kulhad + Steam */}
                <svg
                  viewBox="0 0 220 220"
                  className="w-56 h-56 overflow-visible"
                  aria-label={t('Steaming Kulhad Chai Illustration')}
                >
                  {/* Rising Steam Wisps */}
                  <path
                    d="M82 78 C72 62, 92 48, 82 32"
                    fill="none"
                    stroke="#F6E6D0"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="animate-steam-1"
                  />
                  <path
                    d="M110 72 C100 54, 122 40, 110 22"
                    fill="none"
                    stroke="#E5A93C"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    className="animate-steam-2"
                  />
                  <path
                    d="M138 78 C128 62, 148 48, 138 32"
                    fill="none"
                    stroke="#F6E6D0"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="animate-steam-3"
                  />

                  {/* Saucer */}
                  <ellipse cx="110" cy="186" rx="74" ry="12" fill="#8C4327" />
                  <ellipse cx="110" cy="183" rx="64" ry="8" fill="#B55835" />

                  {/* Earthen Kulhad Body */}
                  <path
                    d="M64 94 L76 178 C77 184, 143 184, 144 178 L156 94 Z"
                    fill="url(#terracottaGrad)"
                  />
                  {/* Decorative Ridges on Kulhad */}
                  <path
                    d="M68 118 Q110 125 152 118"
                    fill="none"
                    stroke="#753118"
                    strokeWidth="2.5"
                    opacity="0.6"
                  />
                  <path
                    d="M72 152 Q110 158 148 152"
                    fill="none"
                    stroke="#753118"
                    strokeWidth="2.5"
                    opacity="0.6"
                  />

                  {/* Rim & Tea Liquid */}
                  <ellipse cx="110" cy="94" rx="46" ry="11" fill="#D97248" />
                  <ellipse cx="110" cy="95" rx="40" ry="8" fill="#C47D3B" />

                  {/* Floating Spice Stars */}
                  <circle cx="44" cy="120" r="4" fill="#E5A93C" opacity="0.8" />
                  <circle cx="176" cy="108" r="5" fill="#C85A32" opacity="0.85" />
                  <circle cx="170" cy="150" r="3" fill="#FAF5EE" opacity="0.7" />

                  <defs>
                    <linearGradient id="terracottaGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#D66A3E" />
                      <stop offset="55%" stopColor="#B24B24" />
                      <stop offset="100%" stopColor="#7C2E12" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="text-center mt-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C85A32]/30 text-[#F7D7B5] text-xs font-medium border border-[#C85A32]/50">
                    {t('Hot Kulhad • ~₹79')}
                  </span>
                  <p className="text-[#FAF5EE] font-serif text-lg font-semibold mt-1">
                    {t('Chai, Stories & Soul Food')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center mt-12">
            <button
              onClick={() => scrollToSection('menu')}
              className="flex flex-col items-center text-xs uppercase tracking-widest text-[#8C5843] hover:text-[#C85A32] transition-colors cursor-pointer"
            >
              <span>{t('Scroll to Menu')}</span>
              <ArrowDown className="w-4 h-4 mt-1 animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE MENU SECTION ================= */}
      <section id="menu" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#C85A32]">
            {t('Full Cafe Menu & Tasting Notes')}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C1810]">
            {t('Curated Flavors for Every Craving')}
          </h2>
          <p className="text-sm sm:text-base text-[#5C3D2E]">
            {t('Tap any dish card to explore full chef tasting notes, spice & sweetness meters, pairing suggestions, and ingredients.')}
          </p>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#EFE4D6] text-xs text-[#6B4836] border border-[#DFCBB4]">
            <Info className="w-3.5 h-3.5 text-[#C85A32] shrink-0" />
            <span>
              {t('Menu note: Prices shown are approximate Bhubaneswar café estimates (~₹) and may vary slightly at the counter.')}
            </span>
          </div>
        </div>

        {/* Search & Dietary Controls */}
        <div className="bg-white/80 backdrop-blur-sm border border-[#E5D5C3] rounded-3xl p-4 sm:p-6 shadow-sm mb-8 space-y-5">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#9C7663] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('Search dishes, ingredients, or taste (e.g., smoky, Biscoff, chicken, chai)...')}
                className="w-full pl-12 pr-10 py-3 rounded-2xl bg-[#FAF5EE] border border-[#DFCBB4] text-sm text-[#2C1810] placeholder-[#9C7663] focus:outline-none focus:ring-2 focus:ring-[#C85A32]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C5843] hover:text-[#2C1810]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Veg / Non-Veg Filter Pills */}
            <div className="flex items-center gap-2 bg-[#FAF5EE] p-1.5 rounded-2xl border border-[#DFCBB4] self-start md:self-auto">
              <button
                onClick={() => setDietFilter('all')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${dietFilter === 'all'
                    ? 'bg-[#2C1810] text-white shadow'
                    : 'text-[#5C3D2E] hover:bg-[#EFE4D6]'
                  }`}
              >
                {t('All')} ({MENU_ITEMS.length})
              </button>
              <button
                onClick={() => setDietFilter('veg')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${dietFilter === 'veg'
                    ? 'bg-emerald-700 text-white shadow'
                    : 'text-[#5C3D2E] hover:bg-[#EFE4D6]'
                  }`}
              >
                <span className="w-2.5 h-2.5 rounded-sm border border-current flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                </span>
                {t('Veg')}
              </button>
              <button
                onClick={() => setDietFilter('non-veg')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${dietFilter === 'non-veg'
                    ? 'bg-rose-700 text-white shadow'
                    : 'text-[#5C3D2E] hover:bg-[#EFE4D6]'
                  }`}
              >
                <span className="w-2.5 h-2.5 rounded-sm border border-current flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                </span>
                {t('Non-Veg')}
              </button>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${isActive
                      ? 'bg-[#C85A32] text-white shadow-md shadow-[#C85A32]/25'
                      : 'bg-[#FAF5EE] text-[#5C3D2E] hover:bg-[#EFE4D6] border border-[#E5D5C3]'
                    }`}
                >
                  {t(cat)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6 text-xs sm:text-sm text-[#6E4D3B]">
          <span>
            {t('Showing')} <strong className="text-[#2C1810]">{filteredItems.length}</strong>{' '}
            {t(filteredItems.length === 1 ? 'item' : 'items')}
            {selectedCategory !== 'All' && ` ${t('in')} ${t(selectedCategory)}`}
          </span>
          {(selectedCategory !== 'All' || dietFilter !== 'all' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setDietFilter('all');
                setSearchQuery('');
              }}
              className="text-[#C85A32] font-semibold hover:underline cursor-pointer"
            >
              {t('Reset Filters')}
            </button>
          )}
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white/60 rounded-3xl border border-[#E5D5C3]">
            <Coffee className="w-12 h-12 text-[#C85A32] mx-auto mb-3 opacity-70" />
            <h3 className="font-serif text-xl font-bold text-[#2C1810]">
              {t('No matching dishes found')}
            </h3>
            <p className="text-sm text-[#6E4D3B] mt-1">
              {t('Try searching for another flavor note like “creamy”, “chai”, or “chicken”.')}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveDish(item)}
                className="group bg-white rounded-3xl p-6 border border-[#E6D5C1] hover:border-[#C85A32] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative overflow-hidden"
              >
                {/* Top Row: Diet Indicator + Signature Badge + Approx Price */}
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Indian FSSAI-style Veg / Non-Veg Symbol */}
                      <span
                        title={t(item.isVeg ? 'Vegetarian' : 'Non-Vegetarian')}
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 ${item.isVeg ? 'border-emerald-600' : 'border-rose-600'
                          }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'
                            }`}
                        />
                      </span>

                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C5843] bg-[#FAF5EE] px-2.5 py-0.5 rounded-full border border-[#EADBC8]">
                        {t(item.category)}
                      </span>

                      {item.isSignature && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#9E3D1B] bg-[#FBE8DC] px-2.5 py-0.5 rounded-full">
                          <Star className="w-3 h-3 fill-[#C85A32] text-[#C85A32]" />
                          {t('Must Try')}
                        </span>
                      )}
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-serif text-xl font-bold text-[#2C1810]">
                        ~₹{item.price}
                      </span>
                    </div>
                  </div>

                  {/* Dish Name & Short Description */}
                  <h3 className="font-serif text-xl font-bold text-[#2C1810] group-hover:text-[#C85A32] transition-colors">
                    {t(item.name)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C3D2E] mt-2 line-clamp-2 leading-relaxed">
                    {t(item.description)}
                  </p>

                  {/* Taste Profile Pills */}
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {item.tasteProfile.map((taste) => (
                      <span
                        key={taste}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-[#FAF5EE] text-[#6E4430] border border-[#E8D7C3]"
                      >
                        {t(taste)}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Metadata & Quick Actions */}
                <div className="mt-5 pt-4 border-t border-[#F0E4D6] space-y-3">
                  {/* Intensity Bar & Prep Time */}
                  <div className="flex items-center justify-between text-xs text-[#6E4D3B]">
                    <div className="flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-[#C85A32]" />
                      <span>{t(item.intensityLabel)}:</span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((lvl) => (
                          <span
                            key={lvl}
                            className={`w-2 h-2 rounded-full ${lvl <= item.intensity ? 'bg-[#C85A32]' : 'bg-[#E5D5C3]'
                              }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#8C5843]" />
                      <span>{translatePrepTime(item.prepTime)}</span>
                    </div>
                  </div>

                  {/* Chef's Pairing Snippet */}
                  <div className="text-xs bg-[#FAF5EE] rounded-xl px-3 py-2 text-[#5A3A29] flex items-center gap-2">
                    <ChefHat className="w-4 h-4 text-[#C85A32] shrink-0" />
                    <span className="truncate">
                      <strong className="text-[#2C1810]">{t('Pairs with:')}</strong> {t(item.pairing)}
                    </span>
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-semibold text-[#C85A32] group-hover:underline">
                      {t('Tasting Notes & Ingredients →')}
                    </span>
                    <span className="text-xs font-semibold text-[#C85A32]">
                      {t('View Details')}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ================= OUR STORY & VIBE SECTION ================= */}
      <section
        id="story"
        className="py-20 bg-[#2C1810] text-[#FAF5EE] relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C85A32]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#E5A93C]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.24em] text-[#E5A93C]">
                {t('Our Story & Temple City Vibe')}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                {t('Bhubaneswar’s Coziest Corner for ')}
                <span className="text-[#E5A93C]">{t('Chai, Food & Unfiltered Adda.')}</span>
              </h2>
              <p className="text-[#DECBB7] leading-relaxed text-sm sm:text-base">
                {t('Nestled right in the heart of')} <strong>Acharya Vihar</strong>,{' '}
                <strong>Chai Pe Charcha</strong>{t(' was born from a simple Odisha ritual: the magic that happens when a steaming kulhad of masala chai meets hearty continental comfort food and hours of unhurried conversation.')}
              </p>
              <p className="text-[#DECBB7] leading-relaxed text-sm sm:text-base">
                {t('Whether you’re catching up after college lectures, hosting a creative brainstorm over Vietnamese Iced Coffee, or sharing a Peri Peri Chicken Pizza with friends on a breezy Bhubaneswar evening, our warm terracotta courtyard welcomes you like home.')}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Flame className="w-6 h-6 text-[#E5A93C] mb-2" />
                  <h4 className="font-serif font-bold text-lg">{t('Artisanal Kitchen')}</h4>
                  <p className="text-xs text-[#CDB69E] mt-1">
                    {t('From slow-simmered Stroganoff and Cordon Bleu to hand-stretched pizzas baked to order.')}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Heart className="w-6 h-6 text-[#C85A32] mb-2" />
                  <h4 className="font-serif font-bold text-lg">{t('No-Rush Hospitality')}</h4>
                  <p className="text-xs text-[#CDB69E] mt-1">
                    {t('Board games, warm acoustic playlists, and cozy seating open daily from 9 AM to 11 PM.')}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Vibe Feature Cards */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
              <div className="space-y-5">
                <div className="p-6 rounded-3xl bg-gradient-to-br from-[#442518] to-[#321B11] border border-[#613724] shadow-xl">
                  <CupSoda className="w-8 h-8 text-[#E5A93C] mb-3" />
                  <h3 className="font-serif text-xl font-bold">{t('Kulhad & Craft Brews')}</h3>
                  <p className="text-xs text-[#D6C1AC] mt-2 leading-relaxed">
                    {t('Traditional ginger-cardamom kulhad chai alongside Chikmagalur espressos and Kashmiri Kahwa.')}
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-gradient-to-br from-[#C85A32] to-[#9A3E1D] text-white shadow-xl">
                  <Soup className="w-8 h-8 text-[#FAF5EE] mb-3" />
                  <h3 className="font-serif text-xl font-bold">{t('Monsoon Comfort Bowls')}</h3>
                  <p className="text-xs text-[#FBE9DF] mt-2 leading-relaxed">
                    {t('Roasted Tomato Basil, Tom Yum Chicken, and creamy soups crafted for Bhubaneswar’s rainy afternoons.')}
                  </p>
                </div>
              </div>

              <div className="space-y-5 sm:mt-8">
                <div className="p-6 rounded-3xl bg-gradient-to-br from-[#3C2115] to-[#2B170E] border border-[#5B3422] shadow-xl">
                  <Utensils className="w-8 h-8 text-[#E5A93C] mb-3" />
                  <h3 className="font-serif text-xl font-bold">{t('Hearty Mains & Pizzas')}</h3>
                  <p className="text-xs text-[#D6C1AC] mt-2 leading-relaxed">
                    {t('Juicy Peri Peri Grilled Chicken, Shepherd’s Pie, and loaded Animal Nachos made for sharing.')}
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-gradient-to-br from-[#4D2B1C] to-[#371E13] border border-[#683C28] shadow-xl">
                  <CakeSlice className="w-8 h-8 text-[#E5A93C] mb-3" />
                  <h3 className="font-serif text-xl font-bold">{t('In-House Bakery')}</h3>
                  <p className="text-xs text-[#D6C1AC] mt-2 leading-relaxed">
                    {t('Velvety Biscoff & Nutella Cheesecakes paired with warm dark chocolate walnut brownies.')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LOCATION & FEEDBACK SECTION ================= */}
      <section id="feedback" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          {/* Location & Hours Info Card */}
          <div className="lg:col-span-5 bg-[#EFE4D6] rounded-3xl p-8 border border-[#DFCBB4] flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C85A32]">
                {t('Visit Us in Bhubaneswar')}
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#2C1810]">
                {t('Drop By for a Cup & Conversation')}
              </h2>
              <p className="text-sm text-[#5C3D2E] leading-relaxed">
                {t('Conveniently located near Acharya Vihar Square with cozy indoor AC seating and a breezy evening patio.')}
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#C85A32]/15 text-[#C85A32] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#2C1810]">{t('Address')}</h4>
                    <p className="text-sm text-[#5C3D2E]">
                      M5R, 27, Acharya Vihar, Bhubaneswar, Odisha 751013
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#C85A32]/15 text-[#C85A32] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#2C1810]">{t('Opening Hours')}</h4>
                    <p className="text-sm text-[#5C3D2E]">
                      {t('Monday – Sunday: 9:00 AM – 11:00 PM')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-[#C85A32]/15 text-[#C85A32] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#2C1810]">{t('Charcha Desk')}</h4>
                    <p className="text-sm text-[#5C3D2E]">
                      {t('+91 674-254-8890 • Walk-ins & Group Bookings Welcome')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Map Visual Card */}
            <div className="rounded-2xl bg-[#2C1810] text-[#FAF5EE] p-5 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#E5A93C] font-semibold">
                    {t('Neighborhood Landmark')}
                  </span>
                  <p className="font-serif text-lg font-bold mt-0.5">
                    {t('Acharya Vihar • NH-16 Junction')}
                  </p>
                  <p className="text-xs text-[#CDB69E] mt-1">
                    {t('2 mins from Acharya Vihar Square • Parking Available')}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#C85A32] flex items-center justify-center shrink-0 shadow-lg">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#E5D5C3] shadow-sm">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C85A32]">
              {t('Feedback')}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1810] mt-1">
              {t('Share Your Feedback')}
            </h3>
            <p className="text-sm text-[#5C3D2E] mt-1 mb-6">
              {t('We’d love to hear about your visit. Tell us what you enjoyed or how we can make your next cup even better.')}
            </p>

            {feedbackSubmitted && (
              <div role="status" className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <p className="font-semibold">{t('Thanks for helping us improve!')}</p>
                  <p className="mt-1 text-sm">{t('Your feedback is ready, but this demo has no server to receive it.')}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleFeedbackSubmit} className="space-y-5">
              <div>
                <label htmlFor="feedback-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5C3D2E]">
                  {t('Name (optional)')}
                </label>
                <input
                  id="feedback-name"
                  type="text"
                  autoComplete="name"
                  value={feedbackName}
                  onChange={(event) => {
                    setFeedbackName(event.target.value);
                    setFeedbackSubmitted(false);
                  }}
                  placeholder={t('Your name')}
                  className="w-full rounded-xl border border-[#DFCBB4] bg-[#FAF5EE] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C85A32]"
                />
              </div>

              <fieldset>
                <legend className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#5C3D2E]">
                  {t('Rate your visit')}
                </legend>
                <div className="flex items-center gap-1" role="group" aria-label={t('Rate your visit')}>
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => {
                        setFeedbackRating(rating);
                        setFeedbackError('');
                        setFeedbackSubmitted(false);
                      }}
                      aria-label={`${rating} ${t('stars')}`}
                      aria-pressed={feedbackRating === rating}
                      className="rounded-lg p-1 text-[#C85A32] transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#C85A32]"
                    >
                      <Star className={`h-7 w-7 ${rating <= feedbackRating ? 'fill-current' : ''}`} />
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="feedback-message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#5C3D2E]">
                  {t('Your feedback')}
                </label>
                <textarea
                  id="feedback-message"
                  required
                  rows={5}
                  value={feedbackMessage}
                  onChange={(event) => {
                    setFeedbackMessage(event.target.value);
                    setFeedbackError('');
                    setFeedbackSubmitted(false);
                  }}
                  placeholder={t('Tell us about the chai, food, or atmosphere...')}
                  className="w-full resize-y rounded-xl border border-[#DFCBB4] bg-[#FAF5EE] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C85A32]"
                />
              </div>

              <div>
                <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#5C3D2E]">
                  {t('Photos (optional)')}
                </p>
                <p id="feedback-photo-help" className="mb-3 text-xs leading-relaxed text-[#6E4D3B]">
                  {t('Add up to 3 photos of your visit, selfie, or favorite dish. JPEG, PNG, or WebP; 5 MB max each.')}
                </p>
                <input
                  id="feedback-photos"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={handleFeedbackImagesChange}
                  aria-describedby="feedback-photo-help"
                  className="sr-only"
                />
                <label
                  htmlFor="feedback-photos"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#D7C0A5] bg-[#EFE4D6] px-4 py-3 text-sm font-semibold text-[#2C1810] transition-colors hover:bg-[#E4D3BE] focus-within:ring-2 focus-within:ring-[#C85A32]"
                >
                  <ImagePlus className="h-4 w-4 text-[#C85A32]" />
                  {t('Choose photos')}
                </label>

                {feedbackImageError && (
                  <p role="alert" className="mt-2 text-sm font-medium text-rose-700">
                    {feedbackImageError}
                  </p>
                )}

                {feedbackImages.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {feedbackImages.map((image) => (
                      <div key={image.id} className="relative min-w-0 overflow-hidden rounded-xl border border-[#DFCBB4] bg-[#FAF5EE]">
                        <img
                          src={image.previewUrl}
                          alt={image.file.name}
                          loading="lazy"
                          decoding="async"
                          className="aspect-square w-full object-cover"
                        />
                        <p className="truncate px-2 py-1.5 text-xs text-[#5C3D2E]" title={image.file.name}>
                          {image.file.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleRemoveFeedbackImage(image)}
                          aria-label={`${t('Remove image')}: ${image.file.name}`}
                          className="absolute right-2 top-2 rounded-full bg-black/70 px-2 py-1 text-xs font-semibold text-white hover:bg-black"
                        >
                          {t('Remove image')}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <p className="rounded-xl bg-[#EFE4D6] px-4 py-3 text-xs leading-relaxed text-[#5C3D2E]">
                {t('This demo previews your feedback and photos in this browser only. It does not send or store them.')}
              </p>

              {feedbackError && (
                <p role="alert" className="text-sm font-medium text-rose-700">
                  {feedbackError}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-[#C85A32] to-[#A6421E] py-4 font-semibold text-white shadow-lg transition-all hover:from-[#B54D27] hover:to-[#8F3616]"
              >
                {t('Submit Feedback')}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#21110B] text-[#CDB69E] py-12 border-t border-[#3B2116]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C85A32] text-white flex items-center justify-center">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <p className="font-serif text-lg font-bold text-[#FAF5EE]">Chai Pe Charcha</p>
              <p className="text-xs text-[#9E826C]">
                {t('M5R, 27, Acharya Vihar, Bhubaneswar • Open 9 AM – 11 PM')}
              </p>
            </div>
          </div>

          <div className="space-y-2 text-center sm:text-right">
            <p className="text-xs text-[#9E826C]">
              {t('*Prices listed are approximate (~₹) café estimates. Crafted with warmth in Odisha.')}
            </p>
            <p className="text-[10px] text-[#8C705C]">
              {t('Weather data from')}{' '}
              <a className="underline underline-offset-2" href="https://open-meteo.com/" target="_blank" rel="noreferrer">
                Open-Meteo
              </a>{' '}
              (
              <a className="underline underline-offset-2" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
                CC BY 4.0
              </a>
              )
            </p>
          </div>
        </div>
      </footer>

      {/* ================= DISH DETAIL MODAL ================= */}
      {activeDish && (
        <div
          onClick={() => setActiveDish(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-card-enter bg-[#FAF5EE] w-full max-w-xl rounded-3xl border border-[#DFCBB4] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-[#2C1810] to-[#4A291B] text-[#FAF5EE] p-6 relative">
              <button
                onClick={() => setActiveDish(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label={t('Close modal')}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span
                  className={`w-4 h-4 rounded-sm border flex items-center justify-center bg-white ${activeDish.isVeg ? 'border-emerald-600' : 'border-rose-600'
                    }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${activeDish.isVeg ? 'bg-emerald-600' : 'bg-rose-600'
                      }`}
                  />
                </span>
                <span className="text-xs uppercase tracking-widest text-[#E5A93C] font-semibold">
                  {t(activeDish.category)}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold pr-8">
                {t(activeDish.name)}
              </h3>
              <p className="text-lg font-serif font-semibold text-[#E5A93C] mt-1">
                ~₹{activeDish.price}{' '}
                <span className="text-xs font-sans font-normal text-[#D6C1AC]">
                  {t('(Approx. Bhubaneswar Café Pricing)')}
                </span>
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5">
              <p className="text-sm sm:text-base text-[#3D2418] leading-relaxed">
                {t(activeDish.description)}
              </p>

              {/* Taste Profile Badges */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C5843] mb-2">
                  {t('Taste Profile')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeDish.tasteProfile.map((note) => (
                    <span
                      key={note}
                      className="px-3 py-1 rounded-full bg-[#EFE4D6] text-[#2C1810] text-xs font-semibold border border-[#D8BEA0]"
                    >
                      {t(note)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-white border border-[#E5D5C3]">
                  <span className="text-[11px] uppercase tracking-wider text-[#8C5843] font-bold block">
                    {t(activeDish.intensityLabel)}
                  </span>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <span
                        key={lvl}
                        className={`h-2.5 flex-1 rounded-full ${lvl <= activeDish.intensity ? 'bg-[#C85A32]' : 'bg-[#EFE4D6]'
                          }`}
                      />
                    ))}
                    <span className="text-xs font-bold text-[#2C1810] ml-1">
                      {activeDish.intensity}/5
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-[#E5D5C3]">
                  <span className="text-[11px] uppercase tracking-wider text-[#8C5843] font-bold block">
                    {t('Estimated Prep Time')}
                  </span>
                  <div className="flex items-center gap-1.5 mt-1 text-sm font-bold text-[#2C1810]">
                    <Clock className="w-4 h-4 text-[#C85A32]" />
                    <span>{translatePrepTime(activeDish.prepTime)}</span>
                  </div>
                </div>
              </div>

              {/* Key Ingredients */}
              <div className="p-4 rounded-2xl bg-white border border-[#E5D5C3]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8C5843] mb-1">
                  {t('Key Ingredients')}
                </h4>
                <p className="text-xs sm:text-sm text-[#4A2E20] leading-relaxed">
                  {t(activeDish.ingredients)}
                </p>
              </div>

              {/* Chef's Pairing */}
              <div className="p-4 rounded-2xl bg-[#FBE8DC] border border-[#EBC5AF] flex items-start gap-3">
                <ChefHat className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#9E3D1B]">
                    {t('Chef’s Pairing Recommendation')}
                  </h4>
                  <p className="text-sm font-semibold text-[#2C1810] mt-0.5">
                    {t(activeDish.pairing)}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="p-5 bg-white border-t border-[#E5D5C3]">
              <button
                onClick={() => setActiveDish(null)}
                className="w-full rounded-xl bg-[#C85A32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A6421E]"
              >
                {t('Continue Browsing')}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}