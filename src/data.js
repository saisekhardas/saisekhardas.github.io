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

// tags: ai | social | thumbnail | branding | reelcover
const W = (folder, slug, title, tags, shape = 'square') => ({ src: `${import.meta.env.BASE_URL}assets/work/${folder}/${slug}.webp`, title, tags, shape });
const RC = (slug, title) => W('reel-covers', slug, title, ['reelcover'], 'tall');

export const works = [
  W('social', 'ai-reshape-sports', 'AI Will Reshape Sports', ['ai', 'social']),
  W('social', 'whatsapp-sales-channel', 'WhatsApp Is the New Sales Channel', ['ai', 'social']),
  RC('ek-khoj', 'Ek Khoj'),
  W('thumbnails', 'creative-thumbnails', 'Creative Thumbnails, 13.6% CTR', ['thumbnail'], 'wide'),
  W('social', 'fleet-ai-vehicles', 'Manage Thousands of Vehicles', ['ai', 'social']),
  W('social', 'every-ai-prompt', 'Every AI Prompt Carries Risk', ['ai', 'social']),
  RC('laptop-5-things', '5 Things Before Buying a Used Laptop'),
  W('branding', 'arvaani-storefront', 'ARVAANI Brand Identity', ['branding'], 'wide'),
  W('social', 'eway-bill-truck', 'An Expired E-Way Bill', ['ai', 'social']),
  W('social', 'before-after-dogs', 'You Are the Difference', ['social']),
  W('social', 'ai-playbook-sports', 'The AI Playbook', ['ai', 'social']),
  RC('trip-vs-travel-company', 'Ek Trip: Khud Se vs Travel Company'),
  W('thumbnails', 'counter-win', 'Counter Win', ['thumbnail'], 'wide'),
  W('social', 'competitor-replied-first', 'Your Competitor Replied First', ['ai', 'social']),
  W('social', 'fleet-manual-tracking', 'Manual Fleet Tracking Costs You', ['ai', 'social']),
  W('branding', 'digital-narada', 'Digital Narada', ['branding']),
  RC('buying-property-stop', 'Buying Property? STOP.'),
  W('social', 'keyhole-luxury', 'Unlock a Luxurious Life', ['social']),
  W('social', 'private-ai-infra', 'Private AI Infrastructure', ['ai', 'social']),
  W('social', 'meal-today', 'A Meal Today, Hope for Tomorrow', ['social']),
  W('thumbnails', 'very-cool-thumbnail', 'Very Cool Thumbnail', ['thumbnail'], 'wide'),
  RC('harrier-ambient-light', 'Harrier Ambient Light Install'),
  W('social', 'iso-proof', 'ISO 9001 Is Proof', ['ai', 'social']),
  W('branding', 'prompt-verse', 'Prompt Verse', ['branding'], 'wide'),
  W('social', 'fleet-realtime-tracking', 'Real-Time Fleet Tracking', ['ai', 'social']),
  W('social', 'unveiling-soon', 'Unveiling Soon', ['social']),
  RC('what-is-nav', 'What is NAV?'),
  W('social', 'ai-customer-engagement', 'AI-Powered Customer Engagement', ['ai', 'social']),
  W('social', 'govinda-pan-india', 'Pan-India Delivery', ['social']),
  W('branding', 'arvaani-cards', 'ARVAANI Business Cards', ['branding'], 'wide'),
  W('social', 'every-belly-fed', 'Every Belly Deserves to Be Fed', ['social']),
  RC('top-gear-seat-tray', 'Top Gear Seat Tray'),
  W('social', 'ai-knows-more', 'AI That Knows More', ['ai', 'social']),
  W('thumbnails', 'gta-mission', 'Mission 1', ['thumbnail'], 'wide'),
  W('social', 'iso-compliance', 'End-to-End ISO Compliance', ['ai', 'social']),
  W('branding', 'rr-realtech', 'RR Realtech & Construction', ['branding'], 'wide'),
  RC('acl-surgery', 'How is ACL Surgery Done?'),
  W('social', 'dream-home', 'Your Dream Home', ['social']),
  W('social', 'fun-friday', 'Fun Friday', ['social']),
  W('branding', 'dream-box-library', 'Dream Box Library', ['branding']),
  W('social', 'after-work-sunday', 'After Work Sunday', ['social']),
  RC('upvc-gi-reinforcement', 'GI Reinforcement in uPVC Windows'),
  W('branding', 'naabannaa', 'Naabannaa', ['branding']),
  W('branding', 'arvaani-wall', 'ARVAANI Signage', ['branding'], 'wide'),
  W('branding', 'aurametric', 'Aurametric', ['branding'], 'wide'),
];

export const filters = [
  { key: 'all', label: 'All work' },
  { key: 'ai', label: 'AI & Tech' },
  { key: 'social', label: 'Social Media' },
  { key: 'reelcover', label: 'Reel Covers' },
  { key: 'thumbnail', label: 'Thumbnails' },
  { key: 'branding', label: 'Branding' },
];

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
