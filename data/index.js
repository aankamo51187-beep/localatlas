// Centralized placeholder data for LocalAtlas
// Designed to be swapped with real data from PostgreSQL + PostGIS later.

export const STATS = [
  { label: 'Places', value: '20M+', color: 'blue' },
  { label: 'States', value: '50', color: 'sky' },
  { label: 'Cities', value: '25K+', color: 'emerald' },
  { label: 'Categories', value: '300+', color: 'amber' },
]

export const QUICK_CATEGORIES = [
  { name: 'Restaurants', icon: 'UtensilsCrossed', color: '#F97316' },
  { name: 'Hotels', icon: 'Hotel', color: '#3B82F6' },
  { name: 'Hospitals', icon: 'HeartPulse', color: '#EF4444' },
  { name: 'Parks', icon: 'Trees', color: '#22C55E' },
  { name: 'Gas Stations', icon: 'Fuel', color: '#EAB308' },
]

export const CATEGORIES = [
  { slug: 'restaurants', name: 'Restaurants', icon: 'UtensilsCrossed', count: '245K Places', color: '#F97316' },
  { slug: 'cafes', name: 'Cafes', icon: 'Coffee', count: '82K Places', color: '#A855F7' },
  { slug: 'hotels', name: 'Hotels', icon: 'Hotel', count: '34K Places', color: '#2563EB' },
  { slug: 'hospitals', name: 'Hospitals', icon: 'HeartPulse', count: '12K Places', color: '#EF4444' },
  { slug: 'parks', name: 'Parks', icon: 'Trees', count: '18K Places', color: '#22C55E' },
  { slug: 'gas-stations', name: 'Gas Stations', icon: 'Fuel', count: '28K Places', color: '#0EA5E9' },
  { slug: 'schools', name: 'Schools', icon: 'GraduationCap', count: '22K Places', color: '#8B5CF6' },
  { slug: 'shopping', name: 'Shopping', icon: 'ShoppingBag', count: '27K Places', color: '#EC4899' },
  { slug: 'banks', name: 'Banks', icon: 'Landmark', count: '15K Places', color: '#14B8A6' },
  { slug: 'more', name: 'More', icon: 'MoreHorizontal', count: 'View all', color: '#64748B' },
]

export const TOP_RATED = [
  { id: 'cleveland-clinic', name: 'Cleveland Clinic', category: 'Hospital', location: 'Cleveland, OH', rating: 4.9, reviews: 2100, image: 'https://images.pexels.com/photos/31499386/pexels-photo-31499386.jpeg' },
  { id: 'central-park', name: 'Central Park', category: 'Park', location: 'New York, NY', rating: 4.9, reviews: 3400, image: 'https://images.unsplash.com/photo-1568480289356-5a75d0fd47fc' },
  { id: 'golden-gate', name: 'Golden Gate Park', category: 'Park', location: 'San Francisco, CA', rating: 4.8, reviews: 1300, image: 'https://images.unsplash.com/photo-1450149632596-3ef25a62011a' },
  { id: 'grand-hyatt-ny', name: 'Grand Hyatt Hotel', category: 'Hotel', location: 'New York, NY', rating: 4.7, reviews: 890, image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa' },
  { id: 'copper-lantern', name: 'The Copper Lantern', category: 'Restaurant', location: 'Brooklyn, NY', rating: 4.9, reviews: 1284, image: 'https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg' },
  { id: 'starbucks-chicago', name: 'Starbucks', category: 'Cafe', location: 'Chicago, IL', rating: 4.8, reviews: 1200, image: 'https://images.pexels.com/photos/3952080/pexels-photo-3952080.jpeg' },
]

export const FEATURED_PLACES = [
  {
    id: 'starbucks-chicago',
    name: 'Starbucks',
    category: 'Cafe',
    location: 'Chicago, IL',
    address: '233 S Wacker Dr, Chicago',
    rating: 4.8,
    reviews: 1200,
    open: true,
    verified: true,
    image: 'https://images.pexels.com/photos/3952080/pexels-photo-3952080.jpeg',
  },
  {
    id: 'grand-hyatt-ny',
    name: 'Grand Hyatt Hotel',
    category: 'Hotel',
    location: 'New York, NY',
    address: '109 E 42nd St, New York',
    rating: 4.7,
    reviews: 890,
    open: true,
    verified: true,
    image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa',
  },
  {
    id: 'cleveland-clinic',
    name: 'Cleveland Clinic',
    category: 'Hospital',
    location: 'Cleveland, OH',
    address: '9500 Euclid Ave, Cleveland',
    rating: 4.9,
    reviews: 2100,
    open: true,
    verified: true,
    image: 'https://images.pexels.com/photos/31499386/pexels-photo-31499386.jpeg',
  },
  {
    id: 'central-park',
    name: 'Central Park',
    category: 'Park',
    location: 'New York, NY',
    address: '5th Ave to Central Park West',
    rating: 4.8,
    reviews: 3400,
    open: true,
    verified: true,
    image: 'https://images.unsplash.com/photo-1568480289356-5a75d0fd47fc',
  },
  {
    id: 'shell-houston',
    name: 'Shell Gas Station',
    category: 'Fuel',
    location: 'Houston, TX',
    address: '2503 Smith St, Houston',
    rating: 4.5,
    reviews: 780,
    open: true,
    verified: false,
    image: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?q=80&w=1600',
  },
  {
    id: 'copper-lantern',
    name: 'The Copper Lantern',
    category: 'Restaurant',
    location: 'Brooklyn, NY',
    address: '189 Bedford Ave, Brooklyn',
    rating: 4.9,
    reviews: 1284,
    open: true,
    verified: true,
    image: 'https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg',
  },
  {
    id: 'atlas-mercantile',
    name: 'Atlas Mercantile',
    category: 'Shopping',
    location: 'SoHo, New York',
    address: '450 Broome St, New York',
    rating: 4.6,
    reviews: 538,
    open: false,
    verified: true,
    image: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735',
  },
]

export const POPULAR_CITIES = [
  { slug: 'new-york', name: 'New York', state: 'New York', count: '92,430', image: 'https://images.unsplash.com/photo-1541336032412-2048a678540d' },
  { slug: 'los-angeles', name: 'Los Angeles', state: 'California', count: '74,120', image: 'https://images.pexels.com/photos/35291216/pexels-photo-35291216.jpeg' },
  { slug: 'chicago', name: 'Chicago', state: 'Illinois', count: '58,940', image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df' },
  { slug: 'houston', name: 'Houston', state: 'Texas', count: '46,720', image: 'https://images.unsplash.com/photo-1557335200-a65f7f032602' },
  { slug: 'miami', name: 'Miami', state: 'Florida', count: '46,210', image: 'https://images.unsplash.com/photo-1535498730771-e735b998cd64' },
  { slug: 'seattle', name: 'Seattle', state: 'Washington', count: '38,780', image: 'https://images.unsplash.com/photo-1502175353174-a7a70e73b362' },
  { slug: 'san-francisco', name: 'San Francisco', state: 'California', count: '42,180', image: 'https://images.unsplash.com/photo-1450149632596-3ef25a62011a' },
  { slug: 'boston', name: 'Boston', state: 'Massachusetts', count: '32,560', image: 'https://images.unsplash.com/photo-1572947650440-e8a97ef053b2?q=80&w=1600' },
  { slug: 'philadelphia', name: 'Philadelphia', state: 'Pennsylvania', count: '29,840', image: 'https://images.unsplash.com/photo-1569761316261-9a8696fa2ca3?q=80&w=1600' },
  { slug: 'austin', name: 'Austin', state: 'Texas', count: '34,120', image: 'https://images.unsplash.com/photo-1531218150217-54595bc2b934?q=80&w=1600' },
  { slug: 'denver', name: 'Denver', state: 'Colorado', count: '27,510', image: 'https://images.unsplash.com/photo-1518309535414-1aabc2c1bb18?q=80&w=1600' },
  { slug: 'atlanta', name: 'Atlanta', state: 'Georgia', count: '31,290', image: 'https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?q=80&w=1600' },
]

export const POPULAR_STATES = [
  { slug: 'california', name: 'California', count: '2.1M', image: 'https://images.unsplash.com/photo-1450149632596-3ef25a62011a' },
  { slug: 'florida', name: 'Florida', count: '1.4M', image: 'https://images.unsplash.com/photo-1513907404652-d138942b8859' },
  { slug: 'texas', name: 'Texas', count: '1.8M', image: 'https://images.unsplash.com/photo-1557335200-a65f7f032602' },
  { slug: 'new-york', name: 'New York', count: '1.6M', image: 'https://images.unsplash.com/photo-1518235506717-e1ed3306a89b' },
  { slug: 'illinois', name: 'Illinois', count: '780K', image: 'https://images.unsplash.com/photo-1597933534024-debb6104af15' },
  { slug: 'washington', name: 'Washington', count: '512K', image: 'https://images.unsplash.com/photo-1502175353174-a7a70e73b362' },
  { slug: 'pennsylvania', name: 'Pennsylvania', count: '690K', image: 'https://images.unsplash.com/photo-1569761316261-9a8696fa2ca3?q=80&w=1600' },
  { slug: 'georgia', name: 'Georgia', count: '620K', image: 'https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?q=80&w=1600' },
  { slug: 'colorado', name: 'Colorado', count: '480K', image: 'https://images.unsplash.com/photo-1518309535414-1aabc2c1bb18?q=80&w=1600' },
  { slug: 'massachusetts', name: 'Massachusetts', count: '540K', image: 'https://images.unsplash.com/photo-1572947650440-e8a97ef053b2?q=80&w=1600' },
  { slug: 'arizona', name: 'Arizona', count: '430K', image: 'https://images.unsplash.com/photo-1605649461784-edc01e4caab7?q=80&w=1600' },
  { slug: 'nevada', name: 'Nevada', count: '360K', image: 'https://images.unsplash.com/photo-1605833556091-3ed16dde6e9e?q=80&w=1600' },
]

export const RECENTLY_ADDED = [
  { id: 'blue-bottle', name: 'Blue Bottle Coffee', category: 'Cafe', location: 'Austin, TX', added: '2 hours ago', image: 'https://images.pexels.com/photos/3952080/pexels-photo-3952080.jpeg' },
  { id: 'sunrise-medical', name: 'Sunrise Medical Center', category: 'Hospital', location: 'Phoenix, AZ', added: '5 hours ago', image: 'https://images.pexels.com/photos/31499386/pexels-photo-31499386.jpeg' },
  { id: 'riverside-park', name: 'Riverside Park', category: 'Park', location: 'Denver, CO', added: '1 day ago', image: 'https://images.unsplash.com/photo-1568480289356-5a75d0fd47fc' },
  { id: 'marriott-downtown', name: 'Marriott Downtown', category: 'Hotel', location: 'Nashville, TN', added: '1 day ago', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa' },
  { id: 'exxon-dallas', name: 'Exxon Gas Station', category: 'Fuel', location: 'Dallas, TX', added: '2 days ago', image: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?q=80&w=1600' },
]

export const RECENTLY_VIEWED = [
  { id: 'starbucks-chicago', name: 'Starbucks', category: 'Cafe', location: 'Chicago, IL', viewed: 'Just now', image: 'https://images.pexels.com/photos/3952080/pexels-photo-3952080.jpeg' },
  { id: 'central-park', name: 'Central Park', category: 'Park', location: 'New York, NY', viewed: '10 mins ago', image: 'https://images.unsplash.com/photo-1568480289356-5a75d0fd47fc' },
  { id: 'hyatt-regency', name: 'Hyatt Regency', category: 'Hotel', location: 'Chicago, IL', viewed: '1 hour ago', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa' },
  { id: 'shell-houston', name: 'Shell Gas Station', category: 'Fuel', location: 'Houston, TX', viewed: '2 hours ago', image: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?q=80&w=1600' },
  { id: 'cleveland-clinic', name: 'Cleveland Clinic', category: 'Hospital', location: 'Cleveland, OH', viewed: 'Yesterday', image: 'https://images.pexels.com/photos/31499386/pexels-photo-31499386.jpeg' },
]

export const WHY_FEATURES = [
  { icon: 'Layers', title: 'Comprehensive', desc: 'Millions of places across the USA' },
  { icon: 'BadgeCheck', title: 'Accurate', desc: 'Real-time data from trusted sources' },
  { icon: 'Zap', title: 'Easy to Use', desc: 'Find what you need in seconds' },
  { icon: 'Clock', title: 'Always Updated', desc: 'Fresh data added every day' },
  { icon: 'HeartHandshake', title: '100% Free', desc: 'No hidden fees, ever' },
]

export const BLOG_POSTS = [
  { slug: 'best-coffee-shops-new-york', title: 'The 12 best coffee shops in New York City right now', excerpt: 'From West Village hideaways to Brooklyn roasters — our editors\u2019 favorite cups in NYC.', category: 'Cafes', author: 'Maya Patel', date: 'Jun 18, 2025', readTime: '6 min', image: 'https://images.pexels.com/photos/3952080/pexels-photo-3952080.jpeg' },
  { slug: 'hidden-parks-los-angeles', title: '7 hidden parks in Los Angeles only locals know about', excerpt: 'Skip the crowds at Griffith. These quiet oases are LA\u2019s best-kept green secrets.', category: 'Parks', author: 'Diego Vargas', date: 'Jun 15, 2025', readTime: '5 min', image: 'https://images.unsplash.com/photo-1568480289356-5a75d0fd47fc' },
  { slug: 'boutique-hotels-miami', title: 'Where to stay in Miami: 10 boutique hotels with soul', excerpt: 'From Art Deco icons to design-forward newcomers \u2014 your guide to South Florida sleeps.', category: 'Hotels', author: 'Ava Chen', date: 'Jun 12, 2025', readTime: '8 min', image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa' },
  { slug: 'chicago-deep-dish-pizza', title: 'A pilgrim\u2019s guide to Chicago deep-dish pizza', excerpt: 'Pequod\u2019s, Lou Malnati\u2019s, Pizzano\u2019s \u2014 we tried them all so you don\u2019t have to.', category: 'Restaurants', author: 'Tomas Reyes', date: 'Jun 8, 2025', readTime: '7 min', image: 'https://images.pexels.com/photos/2387675/pexels-photo-2387675.jpeg' },
  { slug: 'ev-charging-roadtrip', title: 'EV charging guide: a 50-state road trip', excerpt: 'Planning a coast-to-coast electric trip? Here\u2019s where to plug in across America.', category: 'Gas Stations', author: 'Priya Shah', date: 'Jun 4, 2025', readTime: '9 min', image: 'https://images.unsplash.com/photo-1545459720-aac8509eb02c?q=80&w=1600' },
  { slug: 'shopping-soho-nyc', title: 'A perfect afternoon shopping in SoHo, NYC', excerpt: 'Concept stores, vintage gems and the boutiques worth the trip downtown.', category: 'Shopping', author: 'Lena Wright', date: 'May 30, 2025', readTime: '6 min', image: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735' },
]


  { href: '/', label: 'Home' },
  { href: '/categories', label: 'Categories' },
  { href: '/states', label: 'States' },
  { href: '/cities', label: 'Cities' },
  { href: '/add-business', label: 'Add Business' },
  { href: '/blog', label: 'Blog' },
]

export const FOOTER_COLS = [
  { title: 'Explore', links: [
    { href: '/categories', label: 'Categories' },
    { href: '/states', label: 'States' },
    { href: '/cities', label: 'Cities' },
    { href: '/featured', label: 'Popular Places' },
    { href: '/recent', label: 'Newly Added' },
  ]},
  { title: 'For Businesses', links: [
    { href: '/add-business', label: 'Add Business' },
    { href: '/login', label: 'Business Login' },
    { href: '/claim', label: 'Claim Your Business' },
    { href: '/api', label: 'Business API' },
  ]},
  { title: 'Resources', links: [
    { href: '/blog', label: 'Blog' },
    { href: '/help', label: 'Help Center' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/sitemap', label: 'Sitemap' },
  ]},
  { title: 'Legal', links: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
    { href: '/cookies', label: 'Cookie Policy' },
    { href: '/dmca', label: 'DMCA' },
  ]},
]
