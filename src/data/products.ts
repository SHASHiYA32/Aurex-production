import { Product } from '../app/types';

export const PRODUCTS: Product[] = [
  {
    id: 'ds-01',
    name: 'AeroShift Pro v2',
    tagline: 'Gasket-Mounted CNC Aluminum Mechanical Keyboard',
    price: 349,
    originalPrice: 420,
    category: 'Keyboards',
    rating: 4.9,
    reviewCount: 124,
    images: [
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Designed exclusively for developers and typing connoisseurs. The AeroShift Pro features a fully custom gasket mount system, sandblasted brass weight, high-density plate foam, and hot-swappable sockets enclosed in a monolithic, CNC-machined aerospace-grade aluminum chassis.',
    features: [
      '65% Exploded Layout with custom rotary knob',
      'South-facing RGB LEDs with premium polycarbonate diffusers',
      'Screw-in stabilizers pre-lubed with Krytox 205g0',
      'Solderless hot-swappable 5-pin PCB support',
      'Supports VIA/QMK open-source firmware out-of-the-box'
    ],
    specs: [
      { name: 'Case Material', value: 'CNC 6063 Aluminum' },
      { name: 'Mounting Style', value: 'Double Gasket Mount' },
      { name: 'Plate', value: 'Flex-cut FR4 / Polycarbonate' },
      { name: 'Connectivity', value: 'USB-C / 2.4Ghz Wireless / Bluetooth 5.1' },
      { name: 'Battery', value: '4000mAh Lithium Polymer' },
      { name: 'Weight', value: '1.85 kg (Assembled)' }
    ],
    options: [
      {
        name: 'Case Color',
        choices: ['Obsidian Black', 'Aurora Silver', 'Nebula Purple']
      },
      {
        name: 'Switch Profile',
        choices: ['Linear Slate (Silent)', 'Tactile Copper (Thocky)', 'Clicky Jade (Audible)']
      }
    ],
    reviews: [
      {
        id: 'r-01',
        author: 'Marcus Vance',
        rating: 5,
        date: '2026-05-12',
        comment: 'This is the absolute peak of my mechanical keyboard journey. The thock sound signature out of the box is unreal. The layout is perfect for coding, and there is zero flex on the CNC shell. Worth every single penny.',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop'
      },
      {
        id: 'r-02',
        author: 'Elena Rostova',
        rating: 5,
        date: '2026-06-02',
        comment: 'The tactile coppers feel incredible! Transitioning from a stock gaming keyboard to this feels like moving from a tricycle to a spacecraft. Highly recommended for devs.',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: true,
    isNew: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'ds-02',
    name: 'SoundStage Studio Studio-X',
    tagline: 'Hi-Fi Open-Back Developer Headphones',
    price: 599,
    category: 'Audio',
    rating: 4.8,
    reviewCount: 92,
    images: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Immerse yourself into deep focus. The SoundStage Studio-X headphones utilize state-of-the-art planar magnetic drivers to provide an expansive, natural soundstage, incredible spatial imaging, and minimal distortion, allowing you to code in isolated pure audio bliss.',
    features: [
      '90mm Custom Planar Magnetic Drivers',
      'Open-back design for natural acoustic dispersion',
      'Premium memory foam ear cups wrapped in breathable lambskin',
      'Carbon fiber lightweight headband arc',
      'Detachable silver-plated OCC copper cable'
    ],
    specs: [
      { name: 'Frequency Response', value: '5Hz - 54,000Hz' },
      { name: 'Impedance', value: '32 Ohms' },
      { name: 'Sensitivity', value: '101 dB/mW' },
      { name: 'THD', value: '< 0.05% @ 1kHz' },
      { name: 'Weight', value: '320g' }
    ],
    options: [
      {
        name: 'Ear Cushion',
        choices: ['Genuine Leather', 'Premium Velour']
      }
    ],
    reviews: [
      {
        id: 'r-03',
        author: 'David Chen',
        rating: 5,
        date: '2026-04-18',
        comment: 'Planar magnetics are a game-changer. I wear these for 8 hours a day during coding sessions. Extremely comfortable, zero listening fatigue, and the bass response is super clean.',
        avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: true,
    stockStatus: 'Low Stock'
  },
  {
    id: 'ds-03',
    name: 'Horizon Desk Shelf System',
    tagline: 'Premium Walnut & Aluminum Workspace Hub',
    price: 189,
    originalPrice: 219,
    category: 'Workspace',
    rating: 4.7,
    reviewCount: 156,
    images: [
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Elevate your screens and restore desk space. Expertly crafted from solid American walnut and supported by an anodized aluminum structure, the Horizon system organizes your tools, aligns monitors with eye level, and hosts a glass-magnetic module shelf.',
    features: [
      'CNC machined solid American Walnut timber',
      'Scratch-resistant anodized aluminum framing',
      'Integrated cable routing corridors',
      'Modular slide-under desk organizers included',
      'Slightly curved design to complement ultra-wide monitors'
    ],
    specs: [
      { name: 'Width', value: '115 cm' },
      { name: 'Height', value: '11 cm' },
      { name: 'Depth', value: '23 cm' },
      { name: 'Max Weight Capacity', value: '45 kg' },
      { name: 'Wood Finish', value: 'Natural Linseed Oil & Beeswax' }
    ],
    options: [
      {
        name: 'Timber Selection',
        choices: ['Natural American Walnut', 'Midnight Dark Oak', 'Nordic White Ash']
      }
    ],
    reviews: [
      {
        id: 'r-04',
        author: 'Sarah Jenkins',
        rating: 5,
        date: '2026-06-21',
        comment: 'Beautiful wood grain, feels extremely sturdy. It fits my dual 27-inch setup perfectly and gave me so much space back. Absolute clean minimalist look.',
        avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: false,
    stockStatus: 'In Stock'
  },
  {
    id: 'ds-04',
    name: 'Lumina Prism LED Bar',
    tagline: 'Interactive Screen Lightbar with Ambient Backlight',
    price: 129,
    category: 'Lighting',
    rating: 4.9,
    reviewCount: 204,
    images: [
      'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Reduce eye strain during late-night build sessions. The Lumina Prism monitor light bar projects light forward at a precise angle to eliminate glare on your screen, while the rear addressable RGB bar projects stunning ambient visualizer waves against your office wall.',
    features: [
      'Asymmetric optical design prevents screen reflection',
      'Rear dynamic RGB ambient light syncing with music/screen data',
      'Wireless control puck with aluminum physical scroll wheel',
      'Color temperature tunable from 2700K to 6500K',
      'Stepless dimming and preset memory profiles'
    ],
    specs: [
      { name: 'Light Source', value: 'Dual-Color High Rendering Index (CRI >95) LEDs' },
      { name: 'Luminous Flux', value: '480 lm' },
      { name: 'Power Input', value: 'USB-C (5V, 2A)' },
      { name: 'Control Protocol', value: '2.4GHz RF Smart Puck' },
      { name: 'Clamp Compatibility', value: 'Curved and flat monitors up to 5cm thick' }
    ],
    options: [
      {
        name: 'Body Color',
        choices: ['Space Gray', 'Stealth Matte Black']
      }
    ],
    reviews: [
      {
        id: 'r-05',
        author: 'Aiden Vance',
        rating: 5,
        date: '2026-05-30',
        comment: 'The wireless controller puck is brilliant. Swiping it to change ambient brightness or double clicking to toggle the backlighting is super satisfying. Late night coding is a pleasure now.',
        avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: true,
    isNew: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'ds-05',
    name: 'Orbit Glide Carbon Mouse',
    tagline: 'Ultra-Lightweight Carbon Fiber Ergonomic Mouse',
    price: 179,
    originalPrice: 199,
    category: 'Accessories',
    rating: 4.8,
    reviewCount: 78,
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1625842268584-8f3290416977?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A masterpiece of precision engineering. Formed with an authentic carbon fiber outer shell, the Orbit Glide weighs a mere 42 grams while maintaining high structural rigidity. Backed by an industry-leading 32K optical sensor for flawless tracking.',
    features: [
      'High-grade hand-woven 3K Carbon Fiber composite chassis',
      'PixArt PAW3395 sensor (Up to 32,000 DPI, 650 IPS)',
      'Sub-0.2ms optical switches rated for 90M clicks',
      'True 4000Hz polling rate wireless receiver included',
      'Premium PTFE curved skate feet'
    ],
    specs: [
      { name: 'Weight', value: '42 grams (±2g)' },
      { name: 'Polling Rate', value: '125Hz - 4000Hz' },
      { name: 'Sensor Model', value: 'PixArt PAW3395' },
      { name: 'Battery Life', value: 'Up to 110 hrs (1000Hz mode)' },
      { name: 'Charging Port', value: 'USB-C Fast Charge (15 mins = 40 hours)' }
    ],
    options: [
      {
        name: 'Finish Type',
        choices: ['Matte Stealth Carbon', 'Glossy Liquid Carbon']
      }
    ],
    reviews: [
      {
        id: 'r-06',
        author: 'Sophia Kim',
        rating: 4,
        date: '2026-07-01',
        comment: 'It is so light it feels like moving air. The carbon weave is perfect and prevents sweaty palms. One star off because the software configuration interface is a bit basic, but the mouse itself is flawless.',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: false,
    isNew: true,
    stockStatus: 'In Stock'
  },
  {
    id: 'ds-06',
    name: 'Apex Throne Ergonomic Chair',
    tagline: 'Customizable Posture Support Task Chair',
    price: 899,
    originalPrice: 1050,
    category: 'Workspace',
    rating: 5.0,
    reviewCount: 46,
    images: [
      'https://images.unsplash.com/photo-1505797149-43b0069ec26b?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Engineered for developers spending infinite hours compiling and designing. The Apex Throne features reactive thoracic support, auto-adjusting posture lock, multi-dimensional armrests, and an breathable aerospace elastomer grid mesh.',
    features: [
      'Hyper-elastomer grid weave that matches spinal curvatures',
      'Fully customizable 4D armrests with soft polyurethane caps',
      'Dynamic lumbar sensor with infinite custom pressure locks',
      'Polished heavy-duty steel structure with structural nylon casings',
      'Oversized silent polyurethane rollerblade wheels'
    ],
    specs: [
      { name: 'Frame Material', value: 'Polished Cast Aluminum & Alloy Steel' },
      { name: 'Mesh Material', value: 'Premium German Krall+Roth Elastomer Grid' },
      { name: 'Max Load Weight', value: '160 kg' },
      { name: 'Tilt Mechanism', value: 'Synchronous-tilt locking system (90° to 135°)' },
      { name: 'Gas Lift', value: 'Class 4 Heavy Duty Cylinder' }
    ],
    options: [
      {
        name: 'Accent Framing',
        choices: ['Chassis Chrome', 'Stealth Core Black', 'Arctic White Matte']
      }
    ],
    reviews: [
      {
        id: 'r-07',
        author: 'Robert Sterling',
        rating: 5,
        date: '2026-03-11',
        comment: 'My chronic back pain literally evaporated after 2 weeks on this chair. The mesh is supportive without being hard. Highly adjustable and builds massive confidence.',
        avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: true,
    stockStatus: 'Low Stock'
  },
  {
    id: 'ds-07',
    name: 'Prism Wave Ambient Bar',
    tagline: 'RGB Ambient Desk Light Column',
    price: 89,
    category: 'Lighting',
    rating: 4.6,
    reviewCount: 110,
    images: [
      'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A structural light sculpture that paints your room in liquid colors. Prism Wave columns synchronize with code compiles, Spotify beats, or system loads, projecting vivid light patterns with zero latency.',
    features: [
      'Cast frosted glass pillar with internal high-density LED matrix',
      'Custom SDK for developer integration (HTTP API / MQTT / WebSockets)',
      '180 separate addressable micro-LED light pixels',
      'Heavy weighted solid copper base for ultimate stability',
      'Dynamic sound capture with active noise cancelling microphones'
    ],
    specs: [
      { name: 'Height', value: '45 cm' },
      { name: 'Base Diameter', value: '8 cm' },
      { name: 'Light Output', value: '350 Lumens per pillar' },
      { name: 'Power Connection', value: 'USB-C 10W' },
      { name: 'Wireless Spec', value: 'Wi-Fi 2.4Ghz & Bluetooth LE' }
    ],
    options: [
      {
        name: 'Column Base',
        choices: ['Brushed Raw Copper', 'Satin Obsidian Black']
      }
    ],
    reviews: [
      {
        id: 'r-08',
        author: 'Kira Nakamoto',
        rating: 5,
        date: '2026-06-15',
        comment: 'I configured this to flash green when my build succeeds and flash pulsing red when test suites fail. It adds an amazing physical feedback dimension to my dev cycle.',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: false,
    stockStatus: 'In Stock'
  },
  {
    id: 'ds-08',
    name: 'Nexus Shield Desk Mat',
    tagline: 'Premium Liquid-Repellent Cordura Desk Mat',
    price: 49,
    originalPrice: 59,
    category: 'Accessories',
    rating: 4.8,
    reviewCount: 340,
    images: [
      'https://images.unsplash.com/photo-1593642532400-2682810df593?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616440347437-b1c73416efc2?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Crafted from authentic high-tenacity military-grade Cordura fiber, the Nexus Shield stands up to coffee spills, heat, friction, and wear. It provides a balanced medium-glide surface optimized for optical mouse sensors.',
    features: [
      'Genuine military-spec CORDURA fabric top layer',
      'Hydrophobic nanotech coating makes liquid bead up immediately',
      'Dense anti-slip rubber compound under-layer prevents shifting',
      'Low-profile stitched edges that never fray or scratch your wrists',
      'Easy wash surface with a quick wipe'
    ],
    specs: [
      { name: 'Dimensions', value: '900mm x 400mm' },
      { name: 'Thickness', value: '4 mm' },
      { name: 'Material', value: 'CORDURA Nylon, Natural Tree Rubber' },
      { name: 'Liquid Protection', value: 'IPX4 Spill Resistant' },
      { name: 'Friction Class', value: 'Balanced Speed-Control Glide' }
    ],
    options: [
      {
        name: 'Size Class',
        choices: ['Standard XL (90x40cm)', 'Minimalist Medium (45x40cm)']
      },
      {
        name: 'Color Accent',
        choices: ['Cyberpunk Neon Hex', 'Minimalist Slate Gray', 'Dev Monochromatic']
      }
    ],
    reviews: [
      {
        id: 'r-09',
        author: 'Alex Mercer',
        rating: 5,
        date: '2026-07-10',
        comment: 'Accidentally dumped a full cup of espresso on it during a production emergency. It literally pooled on top, wiped clean in 5 seconds. The mouse glide is incredibly consistent. Absolute gold.',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop'
      }
    ],
    isFeatured: false,
    stockStatus: 'In Stock'
  }
];

export const INITIAL_PROFILE = {
  name: 'Devon Carter',
  email: 'devon.carter@devshop.io',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
  tier: 'Platinum' as const,
  points: 12450,
  joinedDate: 'October 2024',
  phone: '+1 (555) 739-1092',
  address: '42 Orchid Lane, Silicon Valley, CA 94025'
};

export const INITIAL_ORDERS = [
  {
    id: 'DS-9824',
    date: 'July 18, 2026',
    status: 'Shipped' as const,
    items: [
      {
        productName: 'AeroShift Pro v2',
        price: 349,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=300&auto=format&fit=crop'
      },
      {
        productName: 'Nexus Shield Desk Mat',
        price: 49,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1593642532400-2682810df593?q=80&w=300&auto=format&fit=crop'
      }
    ],
    totalAmount: 398,
    trackingNumber: 'TRK-882710293-US',
    estimatedDelivery: 'July 23, 2026',
    shippingAddress: '42 Orchid Lane, Silicon Valley, CA 94025',
    timeline: [
      { status: 'Order Confirmed', description: 'Your order was placed successfully and secure payment has been verified.', time: 'July 18, 10:30 AM', completed: true },
      { status: 'Assembling & Inspection', description: 'Product QA division completed individual item verification and hand-tested the mechanical switches.', time: 'July 19, 2:15 PM', completed: true },
      { status: 'Shipped', description: 'Package handed over to DHL Express priority transport facility.', time: 'July 20, 8:40 AM', completed: true },
      { status: 'Out for Delivery', description: 'Consignment routing to regional distribution warehouse near destination.', time: 'In Progress', completed: false },
      { status: 'Delivered', description: 'Secure handover at recipient residence.', time: 'Expected Thursday', completed: false }
    ]
  },
  {
    id: 'DS-9102',
    date: 'April 14, 2026',
    status: 'Delivered' as const,
    items: [
      {
        productName: 'Lumina Prism LED Bar',
        price: 129,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=300&auto=format&fit=crop'
      }
    ],
    totalAmount: 129,
    trackingNumber: 'TRK-293810245-US',
    estimatedDelivery: 'April 17, 2026',
    shippingAddress: '42 Orchid Lane, Silicon Valley, CA 94025',
    timeline: [
      { status: 'Order Confirmed', description: 'Order payment verified.', time: 'April 14, 4:00 PM', completed: true },
      { status: 'Assembling & Inspection', description: 'QA division completed inspection.', time: 'April 15, 9:00 AM', completed: true },
      { status: 'Shipped', description: 'Package dispatched via FedEx.', time: 'April 15, 3:20 PM', completed: true },
      { status: 'Out for Delivery', description: 'Out for local delivery.', time: 'April 17, 8:15 AM', completed: true },
      { status: 'Delivered', description: 'Package signed and delivered at front desk.', time: 'April 17, 12:45 PM', completed: true }
    ]
  }
];
