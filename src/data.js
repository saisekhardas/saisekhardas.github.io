// All site content lives here, so it is easy to update later.

export const profile = {
  name: 'Sai Sekhar Das',
  first: 'Sai',
  role: 'AI Video Editor & Creative Designer',
  location: 'Bhubaneswar, Odisha, India',
  email: 'saisekhardas33@gmail.com',
  whatsapp: '919090361315',
  whatsappText: "Hi Sai, I saw your portfolio and I'd like to talk about a project.",
  languages: ['English', 'Hindi', 'Odia'],
};

// Videos stream from Google Drive (the files are shared publicly), so the website stays light.
// Only a small preview image of each video is stored on the site.
// To add a video: share it on Drive, copy the ID from its link (drive.google.com/file/d/ID/view)
// and add a line below. type: 'ai' or 'talk'. look: 'human' (shown in the 3D carousel),
// 'cinematic', 'cartoon' or 'talk'. The order here is the order on the site.
const V = (id, slug, title, type, look) => ({ id, thumb: `${import.meta.env.BASE_URL}assets/videos/${slug}.webp`, title, type, look });

export const videos = [
  // Realistic AI humans (featured in the 3D carousel)
  V('18pkX039DuAcml-c7jUDtgXt1LyZXSsLS', 'autotake-ai-girl', 'AI Spokesperson Reel', 'ai', 'human'),
  V('17bLACNCh4rz0ZLk70df2V2HzBqp1U3tQ', 'video-editing-199-ad', 'Video Editing ₹199 Ad', 'ai', 'human'),
  V('1RuU1Xd--aE4_Clr6WNADpTkizvtcjM7W', 'eluxx-puja-offer', 'Car Care Puja Offer', 'ai', 'human'),
  V('1W-fpkaY7KpRrpOZJyLFhaWxGH1Nz6UBa', 'inature-gym', 'Gym Routine AI Ad', 'ai', 'human'),
  V('1aMrW7Yix4KTj91kHnPZRiUebvLVEXctl', 'inature-girl-morning', 'Morning Routine AI UGC', 'ai', 'human'),
  V('1NTpko95kyUjTRCGqwedX0RMfFvYp8Oze', 'mi-ai-video', 'AI Presenter Explainer', 'ai', 'human'),
  V('1FxldzecyhUI6nfcaA_BuoXoPn35VxUE6', 'tm-gift-ai', 'Gifting AI Ad', 'ai', 'human'),
  V('1Z3Ze6QxAs4C2BoJ4Q5M6pSGf08twZfIk', 'rajkamal-august', 'Palace Bridal Reel', 'ai', 'human'),
  V('1Dt9443jYlfOL35aRhSFnHi8CPrkhG40V', 'rajkamal-bedroom', 'Luxury Suite AI Reel', 'ai', 'human'),
  V('185EhksZnFpGPebQdJ_t0cM-OeKqyQksx', 'force-ai-children', 'Back to School AI Ad', 'ai', 'human'),
  V('1W_KWQfXHcqkUQDNre4kEy4PFobVsmRQ8', 'inature-rakhi', 'Rakhi AI Reel', 'ai', 'human'),
  V('1nsjEIOnqg862vhS0LFPjs3Z9lwl1HYHD', 'raj-ai-offer', 'Festive Offer AI Ad', 'ai', 'human'),
  V('1iPvCgduKy2Hxc6voA9hGK0zqnWKFfNzv', 'inature-raja', 'Raja Festival Reel', 'ai', 'human'),
  V('1OZkXvfmW-CTJz9Da9o6dN7Ow-k-_Tw2O', 'homeshop-ginie', 'Store Walkthrough Reel', 'ai', 'human'),
  // Cinematic AI scenes
  V('156MuBkOg9PWZM2Xr1mC8Tlu3xZ8j7IWQ', 'inature-janmashtami', 'Janmashtami AI Reel', 'ai', 'cinematic'),
  V('1zaet9jVxePmGzDkRDWKexyj9knRQj78G', 'inature-navami', 'Navami AI Reel', 'ai', 'cinematic'),
  V('1s1hOSmLQ3WGdoFY0aI7jJ6I8Dq3DgpPI', 'rajkamal-cinematic', 'Palace Cinematic Reel', 'ai', 'cinematic'),
  V('1Qyv8C4z8ML8HZfM-TyKlJ3It53X4jaXO', 'rajkamal-wedding', 'Wedding Season Reel', 'ai', 'cinematic'),
  V('1YjsskQUa7AycIsr2GBzXjCNWLZtrj63_', 'rajkamal-september', 'Palace Night Reel', 'ai', 'cinematic'),
  V('1KRPZcFkJ_WUOKiKdXZhcjefIVd3viLlf', 'tm-desi-batman', 'Desi Batman', 'ai', 'cinematic'),
  // Animated / cartoon style
  V('19ubTjWGSEzEnRe8vcHgrM92GuTnSKvC-', 'inature-dussehra', 'Dussehra: Goddess in the Clouds', 'ai', 'cartoon'),
  V('14Xc-BMF8huQb9uyh7IF8meE-xt78xQ_4', 'herapanchami', 'Herapanchami Animated Reel', 'ai', 'cartoon'),
  V('1IbQ5HLPptYS8SqC0qFedcoBlLMCCUpE-', 'inature-rathayatra-2', 'Rath Yatra: Day 1, Part 2', 'ai', 'cartoon'),
  V('1IOor_SlXBFHvYeNX3G1BjobUTbWmq9-A', 'inature-last', 'Rath Yatra Celebration', 'ai', 'cartoon'),
  V('1XWJ-KWGChagclTwEuvss9Bz4jRHMo7eY', 'tm-ai-card', 'AI Invitation Card', 'ai', 'cartoon'),
  V('1gILHrcRrhFB4VKNXfNUPAP8jv5JUqEtA', 'rathayatra-day1', 'Rath Yatra: Day 1', 'ai', 'cartoon'),
  // Talking-head edits
  V('1J0HdWa0oj1CB4Jc9Ev1HW5F-3TpdC-qp', 'invassure-health-zaroori', 'Why Health Insurance Matters', 'talk', 'talk'),
  V('1OXu1hlK5t2pEsuzrTd4yxJHF5ra9j5wT', 'invassure-mutual-fund', 'Mutual Funds, Explained', 'talk', 'talk'),
  V('13XvbZr_x2r60jsOx0vOJ59GlMuIbe4d0', 'invassure-financial-goal', 'Financial Goals in 1–3 Years', 'talk', 'talk'),
  V('1OYE7Z50GYUw7YH_evTf_2U79mlBeH-Uh', 'invassure-health-cover', 'Choosing Health Cover', 'talk', 'talk'),
  V('15Rsvjd2SMeSNXPMTH7BViSRUFnoqZV-G', 'invassure-portfolio', 'A Well-Structured Portfolio', 'talk', 'talk'),
];

export const videoFilters = [
  { key: 'all', label: 'All videos' },
  { key: 'ai', label: 'AI Videos' },
  { key: 'talk', label: 'Talking Head' },
];

// Design work, category by category. Images: public/assets/creatives/<category>/<slug>.webp (grid)
// and .../full/<slug>.webp (lightbox). Line order = order on the site, best first.
// D(slug, title, width, height): width/height of the grid image, so the layout doesn't jump while loading.
const D = (cat) => (slug, title, w, h) => ({
  title, w, h,
  src: `${import.meta.env.BASE_URL}assets/creatives/${cat}/${slug}.webp`,
  full: `${import.meta.env.BASE_URL}assets/creatives/${cat}/full/${slug}.webp`,
});
const cat = (key, name, blurb, list) => ({ key, name, blurb, items: list.map((a) => D(key)(...a)) });

export const workCats = [
  cat('real-estate', 'Real Estate & Stays', 'Launch campaigns, offers and project posts for builders, villas and hotels.', [
    ['gb-developers-unlock-a-luxurious-life', 'Unlock a Luxurious Life', 560, 700],
    ['rainbow-gardenia-post', 'Premium Lifestyle Awaits', 560, 700],
    ['kaibalya-bliss-bhubaneswar-times', 'Affordable Long Stays', 560, 700],
    ['10', 'Luxury Villas for Sale', 560, 560],
    ['gb-developers-your-new-chapter-starts-here', 'Your New Chapter Starts Here', 560, 700],
    ['kaibalya-summer-getaway-2026', 'Summer Getaway', 560, 700],
    ['13', 'Make Your Life Memorable', 560, 560],
    ['rainbow-khusi-vega', 'Premium 3 BHK Homes', 560, 700],
    ['kaibalya-bliss-reserve-your-place', 'Reserve Your Place', 560, 700],
    ['gb-developers-discover-urban-elegance', 'Discover Urban Elegance', 560, 700],
    ['tgs-retail-shop-square-ad-4', 'The Grand Street: Retail Shops', 560, 560],
    ['live-in-luxury', 'Live in Harmony with Luxury', 560, 560],
    ['gb-developers-unveling-soon', 'Unveiling Soon', 560, 700],
    ['kaibalya-bliss-valentine-offer', 'Valentine\'s Day Offer', 560, 700],
    ['rainbow-orimark-1519-sqft-bjb-nagar-post', '1519 Sq.ft Carpet Area', 560, 700],
    ['interior-design-ad-square', 'Interior Design from ₹3.99 Lakh', 560, 560],
    ['kaibalya-bliss-best-stay-in-bhubaneswar', 'Best Stay in Bhubaneswar', 560, 700],
    ['gb-developers-close-to-city-close-to-nature', 'Close to City, Close to Nature', 560, 700],
    ['img-20230719-wa0015-1', 'Comfortable Living at Its Core', 560, 560],
    ['samridhi-ready-to-move', 'Ready-to-Move Luxury Apartments', 560, 700],
    ['kaibalya-bliss-best-corporate-stay-post', 'Best Corporate Stay', 560, 700],
    ['rainbow-project-9-4-26', 'Book Your Dream Home Now', 560, 700],
    ['gb-developers-near-highway', 'No More Wrong Turns', 560, 700],
    ['kaibalya-biriyani-post', 'Special Biriyani Offer', 560, 700],
    ['rainbow-akshaya-tritiya-offer-2026', 'Akshaya Tritiya Offer', 560, 700],
    ['gb-developers-3bhk-flat', '3 BHK Flat near Cuttack', 560, 700],
    ['kaibalya-bliss-your-blissful-stay', 'Your Blissful Stay', 560, 700],
    ['living-space', 'A Transformative Living Space', 560, 560],
    ['rainbow-royal-lagoon-resale-property', 'Premium Resale Property', 560, 700],
    ['kaibalya-bliss-what-makes-it-perfect-stay-post', 'What Makes the Perfect Stay', 560, 700],
    ['gb-developers-helping-you-find', 'Your Dream Home', 560, 700],
    ['kaibalya-bliss-your-perfect-staycation', 'Your Perfect Staycation', 560, 700],
    ['superior-strength-jogeshwar', 'Superior Strength, Stunning Finish', 560, 560],
    ['kaibalya-long-stay-for-corporate-employees', 'Long Stays for Corporate Teams', 560, 700],
    ['tgs-retail-shop-square-ad-3', 'The Grand Street: Book Your Shop', 560, 560],
  ]),
  cat('tech', 'Tech, AI & SaaS', 'Ad creatives for SaaS, AI and logistics brands: clear message, sharp visuals.', [
    ['zaptick-whatsapp-sales-channel', 'WhatsApp Is the New Sales Channel', 560, 560],
    ['every-ai-prompt', 'Every AI Prompt Carries Risk', 560, 560],
    ['mi-expired-e-way-bill-detained-truck', 'An Expired E-Way Bill', 560, 560],
    ['ai-powered-customer-engagement', 'AI-Powered Customer Engagement', 560, 560],
    ['proximity-linkdin-ad-1', 'AI Will Reshape Sports', 560, 560],
    ['manual-fleet-tracking', 'Manual Fleet Tracking Costs You', 560, 560],
    ['zaptick-competitor-replied-first', 'Your Competitor Replied First', 560, 560],
    ['ai-that-knows-more', 'AI That Knows More', 560, 560],
    ['smart-home-solution-indira-4', 'A Smarter, Simpler Lifestyle', 560, 560],
    ['manage-thousands-of-vehicle-1', 'Manage Thousands of Vehicles', 560, 560],
    ['p3-iso-9001-is-not-a-certificate-blue', 'ISO 9001 Is Proof', 560, 560],
    ['proximity-linkdin-ad-version-2', 'The AI Playbook for Sports', 560, 560],
    ['track-every-vehicle-1', 'Track Every Vehicle in Real Time', 560, 560],
    ['end-to-end-iso-square-ad', 'End-to-End ISO Compliance', 560, 560],
    ['masters-india-manage-thousands-of-vehicle-square-2', 'No GPS? No Worries.', 560, 560],
    ['real-time-tracking', 'Real-Time Fleet Tracking', 560, 560],
    ['iso-9001-square-ad', 'ISO 9001 Compliance, Simplified', 560, 560],
    ['mi-alu-5-2', 'Notices for Bogus GST Invoices?', 560, 560],
    ['gorakhnath-square', 'Everything in One App', 560, 560],
    ['masters-india-no-gps-square', 'Track Vehicles Without GPS', 560, 560],
    ['growedge-fb-banner', 'Digital Growth & Success', 560, 315],
  ]),
  cat('branding', 'Logos & Branding', 'Logos, brand marks and business cards, shown as they live in the real world.', [
    ['arvaani-logo', 'ARVAANI', 560, 420],
    ['arvaani-logo-mockup-3', 'ARVAANI: Storefront Signage', 560, 420],
    ['digital-narada-final-logo-04', 'Digital Narada', 560, 420],
    ['utkal-union-logo', 'Utkal Union', 560, 420],
    ['aurametic-profile-picture', 'Aurametric', 560, 420],
    ['mockup', 'ARVAANI: Business Cards', 560, 420],
    ['dream-box-library-logo-01', 'Dream Box Library', 560, 420],
    ['next-level-final-logo-09', 'Next Level', 560, 420],
    ['cs-abhijit-business-card-02', 'Business Card Design', 560, 420],
    ['nabanna-foundation-logo-01', 'Naabannaa Foundation', 560, 420],
    ['arvaani-logo-mockup-1', 'ARVAANI: Glass Wall Logo', 560, 420],
    ['rsyc-logo', 'RSYC', 560, 420],
    ['the-learners-logo', 'The Learners', 560, 420],
    ['rr-realtech-logo', 'RR Realtech & Construction', 560, 420],
    ['dwi-logo-02', 'Dog Welfare India', 560, 420],
    ['prompt-verse-logo', 'Prompt Verse 2025', 560, 420],
    ['sarvyon-logo-03', 'SARVYON', 560, 420],
    ['arvaani-logo-mockup-2', 'ARVAANI: Brand Pattern', 560, 420],
    ['growedge-logo', 'Growedge Solutions', 560, 420],
    ['divine-silvers-logo', 'Divine Silvers', 560, 420],
    ['copy-of-rn-photography-black', 'RN Photography', 560, 420],
    ['ta-long', 'Travel Arrangers', 560, 420],
  ]),
  cat('education', 'Education', 'Admission campaigns for schools, colleges and coaching centres.', [
    ['cis-foundation-square-ad', 'A Foundation That Never Shakes', 560, 560],
    ['ca-fuel-her-dreams', 'Fuel Her Dreams', 560, 700],
    ['navajyoti-your-future-starts', 'Your Future Starts Here', 560, 560],
    ['ca-today-a-student-baramati', 'Today a Student, Tomorrow a Story', 560, 700],
    ['driems-electrical-engineering', 'Enroll in Excellence', 560, 560],
    ['big-dreams-post', 'Big Dreams, Brighter Tomorrows', 560, 700],
    ['disha-ssc-coaching', 'Feeling the SSC Pressure?', 560, 560],
    ['why-choose-chaitanya-s-academy-square-ad', 'Proven Results, Every Year', 560, 560],
    ['cis-lkg-to-12-square-ad', 'Admissions Open: LKG to 12', 560, 560],
    ['navajyoti-admission-open', 'Apply Now for Admissions', 560, 560],
  ]),
  cat('healthcare', 'Healthcare', 'Trust-first posts for hospitals and wellness brands.', [
    ['periods-proof-shedays', 'Periods Can\'t Hold You Back', 560, 560],
    ['ananya-is-ivf-safe', 'Is IVF Safe?', 560, 560],
    ['rest-easy-shedays', 'Rest Easy All Night', 560, 560],
    ['ananya-nicu', 'Advanced NICU Care', 560, 560],
    ['shedays-beat-the-heat', 'Beat the Summer Heat', 560, 560],
  ]),
  cat('food', 'Food & Beverage', 'Mouth-watering offers and menus for cafés, sweets and food brands.', [
    ['govardhan-annakshetra-a-meal-today', 'A Meal Today, Hope for Tomorrow', 560, 560],
    ['almond-post-waffletino-1', 'Delicious Almond Waffle', 560, 560],
    ['untitled-2', 'Cheese Burst Fest', 560, 560],
    ['buy-1-get-1-free-waffletino', 'Buy 1 Get 1 Free', 560, 560],
    ['satvik-culinary-ad-2', 'Satvik Culinary Arts', 560, 560],
    ['govinda-pan-india-delivery-square', 'Sweets Delivered Pan-India', 560, 560],
    ['delicious-waffle', 'Waffles from ₹110', 560, 560],
    ['govinda-soan-papdi-banner-1', 'Authentic Soan Papdi', 560, 178],
  ]),
  cat('jewellery', 'Jewellery', 'Festive offers and occasion posts for jewellers.', [
    ['binnayak-drop-ganesha-locket', 'Divine Ganesha Locket', 560, 700],
    ['binnayak-drop-earrings', 'Drop Earrings', 560, 700],
    ['binnayak-jewellers-diwali-offer-gold-6-9-making-charge', 'Special Diwali Offer', 560, 700],
    ['binnayak-buy-gold-get-silver-free-square', 'Buy Gold, Get Silver Free', 560, 560],
    ['binnayak-akshya-tritiya-a5-2026', 'Akshaya Tritiya Offer', 560, 795],
    ['6-9-making-charge-on-customised-jewellery-light-board-4x6-feet', '6.9% Making Charge on Custom Jewellery', 560, 840],
    ['2', 'Happy Pahili Raja', 560, 841],
    ['1-1', 'Monsoon Offer', 560, 560],
    ['aids-day-binayak', 'World AIDS Day', 560, 560],
    ['1', 'Up to 50% Off Making Charges', 560, 564],
  ]),
  cat('party-event', 'Events & Nightlife', 'Party flyers and event campaigns that fill the room.', [
    ['gd-15', 'Fun Friday Party', 560, 558],
    ['nocci-22nd-aseema-square', 'Come Feel the Musical Vibes', 560, 560],
    ['couples-night', 'Couple\'s Night', 560, 560],
    ['gd-12', 'Sunday Chill Out', 560, 562],
    ['gd-6', 'Girls-Only Night Party', 560, 558],
    ['nocci-23rd-ananya-square', 'Groove at the Expo', 560, 560],
    ['gd-10', 'After Work Sunday', 560, 558],
    ['2-2', 'Party Night', 560, 560],
    ['gd-4', 'Friday Night Hangover', 560, 558],
    ['nocci-ad-third', 'Industrial Consumer & Auto Expo', 560, 560],
    ['gd-3', 'Friday After Party', 560, 556],
    ['gd-11', 'Sunday After Party', 560, 568],
    ['gd-5', 'Girls Night After Party', 560, 562],
    ['nocci-23dec-cultural', 'Cultural Night Line-up', 560, 996],
  ]),
  cat('other', 'Causes & Festive', 'NGO campaigns, festival greetings and retail offers.', [
    ['before-your-help-after-your-help', 'You Are the Difference', 560, 560],
    ['every-belly-deserves-to-be-fed', 'Every Belly Deserves to Be Fed', 560, 560],
    ['highway-eid', 'Eid Mubarak', 560, 560],
    ['anish-holi-car-wash-square', 'Happy Holi Car Wash', 560, 560],
    ['every-street-dog-deserves-care', 'Every Street Dog Deserves Care', 560, 560],
    ['train-accident', 'Pray for Odisha', 560, 560],
    ['how-we-help-community-dogs', 'How We Help Community Dogs', 560, 560],
    ['rupee-land-banner-20x25-inch', 'Why Pay More?', 560, 700],
    ['service-camp-anish', 'Car Service Camp', 560, 560],
    ['story', 'A Ride to Chilika', 560, 996],
    ['chaitanya', 'Nurturing Minds, Building Futures', 560, 341],
  ]),
  cat('reel-covers', 'Reel Covers', '9:16 covers that make people stop and tap.', [
    ['orthosphere-how-acl-surgery-done-reel-cover', 'How Is ACL Surgery Done?', 560, 996],
    ['ek-khoj-reel-cover-avin', 'Ek Khoj', 560, 996],
    ['rainbow-buying-property-stop-reel-cover', 'Buying Property? Stop.', 560, 996],
    ['highway-seat-tray-reel-cover', 'Top Gear Seat Tray', 560, 996],
    ['cb-reel-cover', '5 Things Before Buying a Used Laptop', 560, 996],
    ['invassure-nav-reel-cover', 'What Is NAV?', 560, 996],
    ['highway-reel-cover-harrier-ambient-light-installation', 'Harrier Ambient Light', 560, 996],
    ['sws-benefits-of-gi-reinforcement-in-upvc-window-reel-cover', 'GI Reinforcement in uPVC Windows', 560, 996],
  ]),
  cat('thumbnail', 'YouTube Thumbnails', 'Click-worthy thumbnails for music videos, gaming and creators.', [
    ['create-stunning-glowing-thumbnails-in-photoshop-boost-your-ctr-today', 'Creative Thumbnails, 13.6% CTR', 560, 315],
    ['6', 'Very Cool Thumbnail', 560, 315],
    ['oda-judu-budu-thumbnail-final', 'Oda Judu Budu: Official Video', 560, 315],
    ['gta-5-mission-1-thumbnail', 'GTA V: Mission 1', 560, 315],
    ['5', 'Solo Squad Win', 560, 315],
    ['he-durga-maa', 'Hey Durga Maa', 560, 315],
    ['ets-2-defender', 'Realistic Defender in ETS 2', 560, 315],
    ['2', 'Username Counter Win', 560, 315],
    ['to-seba-ra-fala', 'To Seba Ra Fala', 560, 315],
    ['4', 'Max Prestige Sniping', 560, 315],
    ['realistic-thar-in-ets-2', 'Realistic Thar in ETS 2', 560, 315],
    ['oda-judu-budu-thumbnail-2', 'Oda Judu Budu: Poster 2', 560, 373],
    ['shyamoli-bus-ets-2', 'Realistic Bus in ETS 2', 560, 315],
    ['oda-judu-budu-thumbnail', 'Oda Judu Budu: Poster 3', 560, 373],
    ['realistic-truck-in-ets-2-2', 'Realistic Truck in ETS 2', 560, 315],
  ]),
];
export const workTotal = workCats.reduce((n, c) => n + c.items.length, 0);

export const services = [
  { no: '01', title: 'AI Reels & Shorts', text: 'Scroll-stopping 9:16 reels built with AI visuals, sharp cuts and captions that hold attention past the first second.', tags: ['9:16', 'Hooks', 'Captions'] },
  { no: '02', title: 'AI UGC Video Ads', text: 'Creator-style ad videos made with AI, ready for Instagram and Meta campaigns without a film crew.', tags: ['UGC', 'Ads', 'Performance'] },
  { no: '03', title: 'Video Editing & Motion', text: 'Editing, motion graphics and sound design in Premiere Pro and After Effects, finished to a premium feel.', tags: ['Premiere Pro', 'After Effects'] },
  { no: '04', title: 'Social Media Creatives', text: 'Campaign posts, carousels and ad creatives that stay on-brand and get the message across fast.', tags: ['Posts', 'Carousels', 'Ads'] },
  { no: '05', title: 'Thumbnails & Reel Covers', text: 'High-contrast YouTube thumbnails and reel covers designed to win the click.', tags: ['CTR', 'YouTube', 'Instagram'] },
  { no: '06', title: 'Brand Identity', text: 'Logos, business cards and brand assets that give a business a clear, memorable look.', tags: ['Logos', 'Print', 'Mockups'] },
];

export const process = [
  { no: '01', title: 'Brief', text: 'We lock the goal, the audience and the one message the piece must land.' },
  { no: '02', title: 'Script & Prompt', text: 'Hook, script and AI prompts written before anything is generated.' },
  { no: '03', title: 'Generate & Design', text: 'AI visuals, footage and layouts produced and art-directed to the brand.' },
  { no: '04', title: 'Edit & Motion', text: 'Cut to rhythm, motion graphics, captions, colour and sound.' },
  { no: '05', title: 'Deliver', text: 'Platform-ready 9:16 exports, with revisions until it feels right.' },
];

export const tools = [
  'Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'CorelDraw',
  'Higgsfield', 'Google Flow', 'Magnific', 'ChatGPT', 'Claude', 'Gemini',
];

export const stats = [
  { value: 4, suffix: '+', label: 'Years creating' },
  { value: 31, suffix: '', label: 'Videos on this page' },
  { value: tools.length, suffix: '', label: 'Pro & AI tools' },
  { value: 3, suffix: '', label: 'Languages' },
];

// Achievements section: "By the numbers". Counted from the real work (Dec 2026):
// 149 design files + 31 reels in the portfolio sources, ~58 different brands, 20+ brands with repeat work,
// 6 client accounts active in Dec 2026. Update these whenever the numbers grow.
export const achievements = [
  { value: 4, suffix: '+', label: 'Years of experience', note: 'Designing and editing since 2021' },
  { value: 50, suffix: '+', label: 'Brands served', note: 'From local shops to SaaS companies' },
  { value: 180, suffix: '+', label: 'Projects delivered', note: 'Reels, ads, posts, logos and covers' },
  { value: 6, suffix: '', label: 'Active clients', note: 'Working with me right now', live: true },
  { value: 20, suffix: '+', label: 'Repeat clients', note: 'Brands that came back for more' },
  { value: 10, suffix: '+', label: 'Industries', note: 'Real estate, healthcare, education, food, auto, tech' },
];

// Places I have worked with clients from (shown on the 3D globe). home: true = where I'm based.
export const places = [
  { city: 'Bhubaneswar', country: 'India', lat: 20.2961, lon: 85.8245, home: true, label: 'left' },
  { city: 'Cuttack', country: 'India', lat: 20.4625, lon: 85.8830, label: 'below' }, // label: 'below' / 'left' moves the globe label so close cities don't overlap
  { city: 'Kolkata', country: 'India', lat: 22.5726, lon: 88.3639 },
  { city: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090 },
  { city: 'Philadelphia', country: 'United States', lat: 39.9526, lon: -75.1652 },
];
