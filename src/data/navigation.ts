import type {
  ColorFilterOption,
  NavCategory,
  PriceRangeOption,
  SportCategory,
} from '../types';

export const NAV_CATEGORIES: NavCategory[] = [
  {
    label: 'New & Featured',
    to: '/new-featured',
    routeKey: 'new-featured',
    columns: [
      {
        title: 'Featured',
        links: [
          { label: 'New Arrivals', to: '/new-featured?sort=newest' },
          { label: 'Best Sellers', to: '/new-featured' },
          { label: 'Air Max Dn Collection', to: '/product/nike-air-max-dn' },
          { label: 'Member Exclusives', to: '/jordan' },
        ],
      },
      {
        title: 'Shop Icons',
        links: [
          { label: 'Air Force 1', to: '/product/nike-air-force-1-07' },
          { label: 'Air Jordan 1', to: '/product/air-jordan-1-retro-high-og' },
          { label: 'Dunk', to: '/product/nike-dunk-low-retro' },
          { label: 'Zoom Vomero 5', to: '/product/nike-zoom-vomero-5-womens' },
          { label: 'Blazer', to: '/product/nike-blazer-mid-77-vintage' },
        ],
      },
      {
        title: 'Shop by Sport',
        links: [
          { label: 'Running', to: '/new-featured?sport=Running' },
          { label: 'Basketball', to: '/new-featured?sport=Basketball' },
          { label: 'Training & Gym', to: '/new-featured?sport=Training' },
          { label: 'Lifestyle', to: '/new-featured?sport=Lifestyle' },
        ],
      },
    ],
  },
  {
    label: 'Men',
    to: '/men',
    routeKey: 'men',
    columns: [
      {
        title: 'Featured',
        links: [
          { label: 'New Releases', to: '/men?sort=newest' },
          { label: 'Best Sellers', to: '/men' },
          { label: 'Tech Fleece', to: '/product/nike-sportswear-tech-fleece-hoodie' },
          { label: 'Sale', to: '/sale?gender=men' },
        ],
      },
      {
        title: 'Shoes',
        links: [
          { label: 'All Men’s Shoes', to: '/men' },
          { label: 'Running', to: '/men?sport=Running' },
          { label: 'Basketball', to: '/men?sport=Basketball' },
          { label: 'Training & Gym', to: '/men?sport=Training' },
          { label: 'Lifestyle', to: '/men?sport=Lifestyle' },
        ],
      },
      {
        title: 'Trending Icons',
        links: [
          { label: 'Air Max Dn', to: '/product/nike-air-max-dn' },
          { label: 'Pegasus 41', to: '/product/nike-pegasus-41' },
          { label: 'Air Jordan 4 Retro', to: '/product/air-jordan-4-retro-bred' },
          { label: 'Metcon 9', to: '/product/nike-metcon-9' },
        ],
      },
    ],
  },
  {
    label: 'Women',
    to: '/women',
    routeKey: 'women',
    columns: [
      {
        title: 'Featured',
        links: [
          { label: 'New Releases', to: '/women?sort=newest' },
          { label: 'Best Sellers', to: '/women' },
          { label: 'Sale', to: '/sale?gender=women' },
        ],
      },
      {
        title: 'Shoes',
        links: [
          { label: 'All Women’s Shoes', to: '/women' },
          { label: 'Lifestyle', to: '/women?sport=Lifestyle' },
          { label: 'Running', to: '/women?sport=Running' },
          { label: 'Basketball', to: '/women?sport=Basketball' },
        ],
      },
      {
        title: 'Spotlight',
        links: [
          { label: 'Zoom Vomero 5', to: '/product/nike-zoom-vomero-5-womens' },
          { label: 'Air Jordan 1 Low', to: '/product/air-jordan-1-low-shadow' },
          { label: 'Nike Dunk Low', to: '/product/nike-dunk-low-womens' },
          { label: "Blazer Mid '77", to: '/product/nike-blazer-mid-77-vintage' },
        ],
      },
    ],
  },
  {
    label: 'Kids',
    to: '/kids',
    routeKey: 'kids',
    columns: [
      {
        title: 'Featured',
        links: [
          { label: 'New Releases', to: '/kids?sort=newest' },
          { label: 'Best Sellers', to: '/kids' },
          { label: 'Kids Sale', to: '/sale?gender=kids' },
        ],
      },
      {
        title: 'Shoes',
        links: [
          { label: 'All Kids’ Shoes', to: '/kids' },
          { label: 'Lifestyle', to: '/kids?sport=Lifestyle' },
          { label: 'Basketball', to: '/kids?sport=Basketball' },
        ],
      },
      {
        title: 'Classics for Kids',
        links: [
          { label: 'Nike Dunk Low', to: '/product/nike-dunk-low-kids' },
          { label: 'Air Jordan 1 Mid', to: '/product/air-jordan-1-mid-kids' },
          { label: 'Air Force 1 LE', to: '/product/nike-air-force-1-kids' },
        ],
      },
    ],
  },
  {
    label: 'Jordan',
    to: '/jordan',
    routeKey: 'jordan',
    columns: [
      {
        title: 'Jordan Brand',
        links: [
          { label: 'Explore Jordan Hub', to: '/jordan' },
          { label: 'New Releases', to: '/jordan#releases' },
          { label: 'Jordan Sport', to: '/jordan#sport' },
          { label: 'Heritage Icons', to: '/jordan#heritage' },
        ],
      },
      {
        title: 'Iconic Silhouettes',
        links: [
          { label: 'Air Jordan 1 Retro High OG', to: '/product/air-jordan-1-retro-high-og' },
          { label: 'Air Jordan 4 Retro "Bred"', to: '/product/air-jordan-4-retro-bred' },
          { label: 'Air Jordan 1 Low', to: '/product/air-jordan-1-low-shadow' },
          { label: 'Jordan Luka 3', to: '/product/jordan-luka-3' },
        ],
      },
      {
        title: 'Shop by Category',
        links: [
          { label: 'Men’s Jordan', to: '/jordan?tab=men' },
          { label: 'Women’s Jordan', to: '/jordan?tab=women' },
          { label: 'Kids’ Jordan', to: '/jordan?tab=kids' },
        ],
      },
    ],
  },
  {
    label: 'Sale',
    to: '/sale',
    routeKey: 'sale',
    columns: [
      {
        title: 'Limited-Time Markdowns',
        links: [
          { label: 'Shop All Sale', to: '/sale' },
          { label: 'Price: Low to High', to: '/sale?sort=price_asc' },
          { label: 'Under $100', to: '/sale?price=under-100' },
        ],
      },
      {
        title: 'Sale by Category',
        links: [
          { label: 'Men’s Sale', to: '/sale?gender=men' },
          { label: 'Women’s Sale', to: '/sale?gender=women' },
          { label: 'Kids’ Sale', to: '/sale?gender=kids' },
        ],
      },
      {
        title: 'Sale by Sport',
        links: [
          { label: 'Training Sale', to: '/sale?sport=Training' },
          { label: 'Basketball Sale', to: '/sale?sport=Basketball' },
          { label: 'Lifestyle Sale', to: '/sale?sport=Lifestyle' },
        ],
      },
    ],
  },
];

export const PRICE_RANGES: PriceRangeOption[] = [
  { id: 'under-100', label: 'Under $100', min: 0, max: 100 },
  { id: '100-150', label: '$100 - $150', min: 100, max: 150 },
  { id: 'over-150', label: 'Over $150', min: 150, max: null },
];

export const COLOR_SWATCHES: { name: ColorFilterOption; hex: string; border?: boolean }[] = [
  { name: 'Black', hex: '#111111' },
  { name: 'White', hex: '#FFFFFF', border: true },
  { name: 'Grey', hex: '#8E8E93' },
  { name: 'Red', hex: '#D43F21' },
  { name: 'Blue', hex: '#1D4ED8' },
  { name: 'Green', hex: '#556347' },
  { name: 'Volt', hex: '#CEFF00', border: true },
];

export const SPORTS_LIST: SportCategory[] = [
  'Running',
  'Basketball',
  'Lifestyle',
  'Training',
  'Skateboarding',
];

export const FILTER_SIZES: string[] = [
  '4Y',
  '5',
  '6',
  '7',
  '8',
  '8.5',
  '9',
  '9.5',
  '10',
  '10.5',
  '11',
  '12',
  '13',
  'M',
  'L',
  'XL',
];

export const POPULAR_SEARCHES: string[] = [
  'Air Force 1',
  'Jordan 1',
  'Dunk Low',
  'Air Max Dn',
  'Pegasus 41',
  'Vomero 5',
  'Tech Fleece',
  'Metcon 9',
];

export const SHOP_BY_SPORT_CARDS = [
  {
    title: 'Running',
    subtitle: 'Road, trail, and race-day propulsion.',
    image: '/images/sport-running.jpg',
    to: '/new-featured?sport=Running',
  },
  {
    title: 'Basketball',
    subtitle: 'Engineered for court control and flight.',
    image: '/images/jordan-hero.jpg',
    to: '/new-featured?sport=Basketball',
  },
  {
    title: 'Training',
    subtitle: 'Stability built for every rep and set.',
    image: '/images/featured-women.jpg',
    to: '/new-featured?sport=Training',
  },
  {
    title: 'Lifestyle',
    subtitle: 'Icons designed for off-duty movement.',
    image: '/images/featured-men.jpg',
    to: '/new-featured?sport=Lifestyle',
  },
];

export const CLASSICS_SPOTLIGHT_CARDS = [
  {
    title: 'Air Force 1',
    image: '/images/prod-af1-white.jpg',
    to: '/product/nike-air-force-1-07',
  },
  {
    title: 'Dunk',
    image: '/images/prod-dunk-panda.jpg',
    to: '/product/nike-dunk-low-retro',
  },
  {
    title: 'Air Jordan 1',
    image: '/images/prod-dunk-crimson.jpg',
    to: '/product/air-jordan-1-retro-high-og',
  },
  {
    title: 'Air Max Dn',
    image: '/images/prod-airmax-dn.jpg',
    to: '/product/nike-air-max-dn',
  },
  {
    title: 'Vomero 5',
    image: '/images/prod-vomero-silver.jpg',
    to: '/product/nike-zoom-vomero-5-womens',
  },
  {
    title: 'Pegasus',
    image: '/images/prod-pegasus-volt.jpg',
    to: '/product/nike-pegasus-41',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Resources',
    links: [
      { label: 'Gift Cards', to: '/new-featured' },
      { label: 'Find a Store', to: '/new-featured' },
      { label: 'Become a Member', to: '/jordan' },
      { label: 'Nike Journal', to: '/new-featured' },
      { label: 'Site Feedback', to: '/new-featured' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Get Help', to: '/new-featured' },
      { label: 'Order Status', to: '/bag' },
      { label: 'Shipping and Delivery', to: '/bag' },
      { label: 'Returns', to: '/bag' },
      { label: 'Payment Options', to: '/bag' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Nike', to: '/' },
      { label: 'News', to: '/new-featured' },
      { label: 'Careers', to: '/' },
      { label: 'Investors', to: '/' },
      { label: 'Sustainability', to: '/sale' },
    ],
  },
  {
    title: 'Promotions & Discounts',
    links: [
      { label: 'Student', to: '/sale' },
      { label: 'Military', to: '/sale' },
      { label: 'Teacher', to: '/sale' },
      { label: 'First Responders', to: '/sale' },
      { label: 'Birthday', to: '/sale' },
    ],
  },
];
