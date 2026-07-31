import { Product } from '../app/types';

export const PRODUCTS: Product[] = [
  {
    id: 'ax-01',
    name: 'Ayurvedic Glow Face Elixir',
    tagline: 'Pure Saffron & Sandalwood Radiance Serum',
    price: 49,
    originalPrice: 65,
    category: 'Skincare',
    rating: 4.9,
    reviewCount: 142,
    images: [
      'https://images.unsplash.com/photo-1608248597359-f58c9284249d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'An ancient royal formulation designed to restore natural skin lustre. Infused with pure Kashmiri saffron, authentic sandalwood extract, and nutrient-dense cold-pressed organic oils to deeply nourish, brighten blemishes, and balance your skin doshas.',
    features: [
      '100% natural Ayurvedic formulation with pure Kashmiri Saffron',
      'Infused with royal Sandalwood and cold-pressed Sesame oil base',
      'Helps diminish dark spots and uneven skin pigmentation',
      'Absorbs quickly without leaving a heavy greasy residue',
      'Free from synthetic fragrances, parabens, and mineral oils'
    ],
    specs: [
      { name: 'Volume', value: '30ml / 1.01 fl oz' },
      { name: 'Skin Type', value: 'All Dosha Types (Vata, Pitta, Kapha)' },
      { name: 'Main Herbs', value: 'Kashmiri Saffron, Sandalwood, Manjistha' },
      { name: 'Base Oil', value: 'Sesame & Almond Cold-Pressed Oil' },
      { name: 'Shelf Life', value: '24 Months' },
      { name: 'Origin', value: 'Handcrafted in Small Batches' }
    ],
    options: [
      {
        name: 'Bottle Size',
        choices: ['Standard (30ml)', 'Value Pack (50ml)']
      },
      {
        name: 'Formula Type',
        choices: ['Classic Saffron', 'Lotus & Rose Infusion']
      }
    ],
    reviews: [
      {
        id: 'r-01',
        author: 'Ananya Sharma',
        rating: 5,
        date: '2026-05-12',
        comment: 'This facial oil has completely transformed my dry skin. The authentic saffron scent is divine, and it gives me a natural glowing look every morning. Absolute holy grail product!',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop'
      },
      {
        id: 'r-02',
        author: 'Priya Patel',
        rating: 5,
        date: '2026-06-02',
        comment: 'Pure ayurvedic perfection. It cleared up my uneven texture within two weeks of nightly application. Highly recommend to anyone seeking natural skincare.',
        avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: true,
    isNew: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'ax-02',
    name: 'Herbal Neem & Tulsi Face Cleanser',
    tagline: 'Deep Purifying Ayurvedic Herbal Wash',
    price: 28,
    category: 'Cleansers',
    rating: 4.8,
    reviewCount: 98,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608248597359-f58c9284249d?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A gentle yet deep-cleansing herbal face wash powered by fresh Neem leaves and holy Tulsi. Effectively clears impurities, excess oil, and acne-causing bacteria while preserving your skin natural moisture barrier.',
    features: [
      'Formulated with organic Neem and holy Basil (Tulsi) extracts',
      'Natural antibacterial properties help prevent breakouts',
      'Enriched with soothing Aloe Vera juice and honey',
      'Maintains natural pH balance without stripping moisture',
      'Suitable for daily use on acne-prone and sensitive skin'
    ],
    specs: [
      { name: 'Volume', value: '150ml / 5.07 fl oz' },
      { name: 'Skin Type', value: 'Oily & Combination Skin' },
      { name: 'Key Ingredients', value: 'Neem, Tulsi, Aloe Vera, Tea Tree' },
      { name: 'Texture', value: 'Gentle Gel Cleanser' }
    ],
    options: [
      {
        name: 'Packaging',
        choices: ['Pump Bottle', 'Travel Tube']
      }
    ],
    reviews: [
      {
        id: 'r-03',
        author: 'Kavita Menon',
        rating: 5,
        date: '2026-04-18',
        comment: 'My skin feels so refreshed and clean after every wash. The neem and tulsi combination works wonders on occasional breakouts without causing any dryness.',
        avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'ax-03',
    name: 'Bhringraj & Amla Hair Growth Oil',
    tagline: 'Traditional Ayurvedic Scalp & Root Nourishment',
    price: 36,
    originalPrice: 42,
    category: 'Hair Care',
    rating: 4.9,
    reviewCount: 175,
    images: [
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Known as the King of Herbs for hair. This slow-cooked traditional Tailam combines Bhringraj, Amla, Brahmi, and virgin coconut oil to strengthen hair follicles, prevent premature greying, and stimulate healthy hair growth.',
    features: [
      'Slow-cooked using ancient Ayurvedic Tail Pak Vidhi method',
      'Infused with fresh Bhringraj, Amla, and Hibiscus flowers',
      'Nourishes the scalp and deep conditions dry strands',
      'Promotes thick, lustrous, and manageable hair',
      'Free of mineral oils, silicones, and artificial colors'
    ],
    specs: [
      { name: 'Volume', value: '200ml / 6.76 fl oz' },
      { name: 'Hair Type', value: 'All Hair Types & Thinning Hair' },
      { name: 'Primary Herbs', value: 'Bhringraj, Amla, Brahmi, Jatamansi' },
      { name: 'Base Oil', value: 'Pure Coconut & Sesame Oil' }
    ],
    options: [
      {
        name: 'Bottle Size',
        choices: ['Standard (200ml)', 'Family Size (400ml)']
      }
    ],
    reviews: [
      {
        id: 'r-04',
        author: 'Meera Nair',
        rating: 5,
        date: '2026-06-21',
        comment: 'This oil is pure magic. My hairfall has reduced drastically, and my scalp feels so healthy. The traditional herbal aroma is very calming during a weekend champi.',
        avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: false,
    stockStatus: 'In Stock'
  },
  {
    id: 'ax-04',
    name: 'Rose & Jasmine Body Ubtan',
    tagline: 'Exfoliating Herbal Body Scrub & Polish',
    price: 32,
    category: 'Body Care',
    rating: 4.7,
    reviewCount: 112,
    images: [
      'https://images.unsplash.com/photo-1512290900722-9a70f8427d2c?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'An aromatic traditional body scrub crafted from ground chickpea flour, wild turmeric, crushed rose petals, and pure jasmine oil. Buffs away dead skin cells to reveal soft, radiant, and delicately perfumed skin.',
    features: [
      'Traditional Ubtan recipe with organic chickpea and turmeric',
      'Infused with real Damascus rose petals and Jasmine essential oil',
      'Gentle natural physical exfoliation for glowing skin',
      'Improves skin texture and enhances natural radiance',
      'Completely chemical-free and biodegradable powder formula'
    ],
    specs: [
      { name: 'Net Weight', value: '250g / 8.8 oz' },
      { name: 'Skin Type', value: 'Normal to Dry Skin' },
      { name: 'Key Ingredients', value: 'Wild Turmeric, Chickpea Flour, Rose, Jasmine' }
    ],
    options: [
      {
        name: 'Aroma Variant',
        choices: ['Rose & Jasmine', 'Sandalwood & Vetiver']
      }
    ],
    reviews: [
      {
        id: 'r-05',
        author: 'Rohan Verma',
        rating: 5,
        date: '2026-05-30',
        comment: 'Leaves the skin feeling incredibly smooth and smelling like a fresh garden. Excellent natural alternative to plastic bead scrubs.',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: true,
    isNew: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'ax-05',
    name: 'Kumkumadi Miraculous Night Cream',
    tagline: 'Deep Hydrating Anti-Aging Herbal Moisturizer',
    price: 54,
    originalPrice: 68,
    category: 'Skincare',
    rating: 4.9,
    reviewCount: 84,
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608248597359-f58c9284249d?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A luxurious overnight recovery cream infused with authentic Kumkumadi Tailam. Works while you sleep to repair skin cells, smooth fine lines, and impart a youthful, glowing complexion by morning.',
    features: [
      'Packed with authentic Kumkumadi oil concentrate',
      'Deeply hydrates and restores skin elasticity overnight',
      'Reduces appearance of dark spots and fine lines',
      'Rich buttery texture that melts smoothly into skin',
      'Dermatologically tested and certified organic'
    ],
    specs: [
      { name: 'Volume', value: '50g / 1.76 oz' },
      { name: 'Skin Type', value: 'Dry & Combination Skin' },
      { name: 'Application', value: 'Nighttime use before sleep' }
    ],
    options: [
      {
        name: 'Jar Size',
        choices: ['Standard Jar (50g)', 'Value Jar (100g)']
      }
    ],
    reviews: [
      {
        id: 'r-06',
        author: 'Neha Sharma',
        rating: 5,
        date: '2026-07-01',
        comment: 'Wake up with baby-soft glowing skin every single day. Worth every penny!',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: false,
    isNew: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'ax-06',
    name: 'Sandalwood & Vetiver Lip Balm',
    tagline: 'Intensive Nourishing Organic Lip Treatment',
    price: 16,
    originalPrice: 20,
    category: 'Lip Care',
    rating: 4.8,
    reviewCount: 210,
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Heal and soften chapped lips with pure organic beeswax, cold-pressed almond butter, and soothing sandalwood essential oil. Provides long-lasting hydration and restores natural lip tone.',
    features: [
      'Made with 100% natural beeswax and plant butter',
      'Infused with calming Sandalwood and cooling Vetiver',
      'Heals cracked and dry lips instantly',
      'Provides a subtle natural sheen without stickiness'
    ],
    specs: [
      { name: 'Net Weight', value: '10g / 0.35 oz' },
      { name: 'Key Ingredients', value: 'Beeswax, Almond Oil, Sandalwood, Shea Butter' }
    ],
    options: [
      {
        name: 'Flavor',
        choices: ['Sandalwood & Vetiver', 'Rose & Honey']
      }
    ],
    reviews: [
      {
        id: 'r-07',
        author: 'Simran Kaur',
        rating: 5,
        date: '2026-03-11',
        comment: 'The best organic lip balm I have ever used. Keeps my lips moisturized for hours.',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'ax-07',
    name: 'Aloe & Cucumber Eye Gel',
    tagline: 'Refreshing Anti-Puffiness Herbal Eye Treatment',
    price: 34,
    category: 'Skincare',
    rating: 4.7,
    reviewCount: 65,
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608248597359-f58c9284249d?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Soothe tired eyes and reduce dark circles with pure Himalayan aloe vera juice, fresh cucumber extract, and green tea polyphenols. Lightweight gel formula that instantly cools and revitalizes delicate under-eye skin.',
    features: [
      'Cooling formula with pure Cucumber and Aloe Vera',
      'Reduces puffiness and under-eye dark circles',
      'Infused with Green Tea and Almond oil extract',
      'Non-greasy, fast-absorbing soothing gel'
    ],
    specs: [
      { name: 'Volume', value: '25ml / 0.84 fl oz' },
      { name: 'Skin Type', value: 'All Skin Types' }
    ],
    options: [
      {
        name: 'Size',
        choices: ['Standard (25ml)']
      }
    ],
    reviews: [
      {
        id: 'r-08',
        author: 'Deepika Roy',
        rating: 5,
        date: '2026-06-15',
        comment: 'Feels so cooling and refreshing on tired eyes after long screen hours.',
        avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: false,
    stockStatus: 'In Stock'
  },
  {
    id: 'ax-08',
    name: 'Pure Rose Water Facial Toner',
    tagline: 'Hydrating & Pore-Tightening Ayurvedic Mist',
    price: 24,
    originalPrice: 30,
    category: 'Skincare',
    rating: 4.9,
    reviewCount: 188,
    images: [
      'https://images.unsplash.com/photo-1608248597359-f58c9284249d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Distilled from hand-picked Kannauj roses using traditional hydro-distillation. This pure facial toner balances skin pH, tightens pores naturally, and leaves a refreshing floral mist on your face.',
    features: [
      '100% pure steam-distilled Kannauj rose water',
      'Naturally balances skin pH and tightens open pores',
      'Hydrates and refreshes skin throughout the day',
      'Contains zero synthetic additives, alcohol, or artificial scents'
    ],
    specs: [
      { name: 'Volume', value: '200ml / 6.76 fl oz' },
      { name: 'Skin Type', value: 'All Skin Types' },
      { name: 'Extraction Method', value: 'Traditional Copper Distillation' }
    ],
    options: [
      {
        name: 'Bottle Size',
        choices: ['Spray Bottle (200ml)', 'Travel Mist (100ml)']
      }
    ],
    reviews: [
      {
        id: 'r-09',
        author: 'Sunita Rao',
        rating: 5,
        date: '2026-07-10',
        comment: 'Authentic rose fragrance and incredibly refreshing. Use it every morning and night.',
        avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: false,
    stockStatus: 'In Stock'
  }
];

export const INITIAL_PROFILE = {
  name: 'Ananya Sharma',
  email: 'ananya.sharma@aurex.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  tier: 'Gold Lotus' as const,
  points: 12450,
  joinedDate: 'October 2024',
  phone: '+1 (555) 739-1092',
  address: '42 Herbal Lane, Wellness Grove, CA 94025'
};

export const INITIAL_ORDERS = [
  {
    id: 'AX-9824',
    date: 'July 18, 2026',
    status: 'Shipped' as const,
    items: [
      {
        productName: 'Ayurvedic Glow Face Elixir',
        price: 49,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1608248597359-f58c9284249d?q=80&w=300&auto=format&fit=crop'
      },
      {
        productName: 'Pure Rose Water Facial Toner',
        price: 24,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1608248597359-f58c9284249d?q=80&w=300&auto=format&fit=crop'
      }
    ],
    totalAmount: 73,
    trackingNumber: 'TRK-882710293-US',
    estimatedDelivery: 'July 23, 2026',
    shippingAddress: '42 Herbal Lane, Wellness Grove, CA 94025',
    timeline: [
      { status: 'Order Confirmed', description: 'Your order was placed successfully and secure payment has been verified.', time: 'July 18, 10:30 AM', completed: true },
      { status: 'Herbal Formulation & Packing', description: 'Ayurvedic quality assurance division completed botanical verification and secure packaging.', time: 'July 19, 2:15 PM', completed: true },
      { status: 'Shipped', description: 'Package handed over to priority transport facility.', time: 'July 20, 8:40 AM', completed: true },
      { status: 'Out for Delivery', description: 'Consignment routing to regional distribution warehouse near destination.', time: 'In Progress', completed: false },
      { status: 'Delivered', description: 'Secure handover at recipient residence.', time: 'Expected Thursday', completed: false }
    ]
  },
  {
    id: 'AX-9102',
    date: 'April 14, 2026',
    status: 'Delivered' as const,
    items: [
      {
        productName: 'Bhringraj & Amla Hair Growth Oil',
        price: 36,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=300&auto=format&fit=crop'
      }
    ],
    totalAmount: 36,
    trackingNumber: 'TRK-293810245-US',
    estimatedDelivery: 'April 17, 2026',
    shippingAddress: '42 Herbal Lane, Wellness Grove, CA 94025',
    timeline: [
      { status: 'Order Confirmed', description: 'Order payment verified.', time: 'April 14, 4:00 PM', completed: true },
      { status: 'Herbal Formulation & Packing', description: 'Quality inspection completed.', time: 'April 15, 9:00 AM', completed: true },
      { status: 'Shipped', description: 'Package dispatched.', time: 'April 15, 3:20 PM', completed: true },
      { status: 'Out for Delivery', description: 'Out for local delivery.', time: 'April 17, 8:15 AM', completed: true },
      { status: 'Delivered', description: 'Package delivered at front desk.', time: 'April 17, 12:45 PM', completed: true }
    ]
  }
];