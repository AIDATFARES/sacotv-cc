/** Marketing content blocks. Every claim here must stay accurate for SacoTV. */

export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Live sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & TV networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'International' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, week after week', text: 'Domestic leagues, cup ties and international fixtures, with the start time listed in the guide long before kick-off.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'American sport', text: 'NBA, NHL, MLB and NFL on sports networks and one-game channels, so your fixture is easy to spot when many overlap.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Racing and fighting', text: 'Grand prix weekends, boxing nights and MMA cards sit together and are easy to find on the days they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films for every mood', text: 'New releases, old favourites and genre shelves inside 200,000+ VOD titles, each with a poster, rating and short plot.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Box sets you can binge', text: 'Series are split into seasons and episodes, so you can start from episode one or resume where you left off.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Ultra HD picks', text: 'Titles and channels in 4K live in one area, with Full HD alternatives nearby for slower lines and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'Round-the-clock news', text: 'Domestic and foreign news channels broadcasting day and night, from the morning bulletin to breaking stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'Major networks and their local stations arranged by city, each with what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, music and home', text: 'Travel, food, nature, reality and music channels for the evenings when no big game is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoons and kids’ shows are kept in their own groups, and most player apps can hide adult sections behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Movie night together', text: 'Animated features and family-friendly films in the VOD library for a relaxed evening with everyone on the sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, handy when your household speaks more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Pick 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/), or ask for a [free trial](/free-trial/) first.', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Send the order on WhatsApp', text: 'The plan you picked arrives as a ready-made chat message. Once payment is done, your [login details](/support/getting-started/#login-details) come back in that same conversation.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install and start watching', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list appears. If something sticks, the team answers in the chat.', href: '/installation/', cta: 'Pick your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'sac-01': [1920, 952], 'sac-02': [1920, 951], 'sac-03': [1920, 951], 'sac-04': [1920, 951], 'sac-05': [1920, 946],
  'sac-06': [1920, 946], 'sac-08': [1920, 950], 'sac-09': [1920, 946], 'sac-10': [1920, 946], 'sac-11': [1920, 952],
  'sac-12': [1920, 950], 'sac-13': [1920, 918], 'sac-14': [1920, 980], 'sac-16': [1920, 968], 'sac-17': [1920, 974],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'hockey', tag: 'Hockey', image: S('sac-16'), title: 'A live ice hockey game', text: 'The game plays in the preview window while the sports list and the programme timeline stay in view.' },
  { id: 'news-us', tag: 'News', image: S('sac-17'), title: 'Local news by city', text: 'Local news stations grouped by city, with the programme on air shown beside the picture.' },
  { id: 'series-4k', tag: '4K series', image: S('sac-01'), title: 'A shelf of Ultra HD series', text: 'Poster tiles with year and rating for a 4K series category, beside the list of series groups.' },
  { id: 'mlb', tag: 'Baseball', image: S('sac-06'), title: 'One channel per baseball game', text: 'Each game of a baseball package has its own channel, here with a batter at the plate.' },
  { id: 'anime', tag: 'Anime', image: S('sac-02'), title: 'Anime posters', text: 'A wall of anime posters mixing long-running series and recent seasons.' },
  { id: 'ucl-replay', tag: 'Football', image: S('sac-12'), title: 'Football match replays', text: 'A replay channel mid-match, with the list of replay channels at the left.' },
  { id: 'f1', tag: 'Motorsport', image: S('sac-10'), title: 'Race weekend channels', text: 'Motorsport channels in several languages; this one shows a paddock interview.' },
  { id: 'drama', tag: 'Premium', image: S('sac-13'), title: 'Premium drama group', text: 'An entertainment group with a period drama running in the preview pane.' },
  { id: 'cfb', tag: 'Football', image: S('sac-04'), title: 'College football Saturday', text: 'A college game on a sports network, with the other games of the day in the same group.' },
  { id: 'morning', tag: 'Networks', image: S('sac-14'), title: 'Local affiliates of a big network', text: 'City stations of a major network, a morning show playing and the guide listing the next programmes.' },
  { id: 'nba', tag: 'Basketball', image: S('sac-05'), title: 'Basketball by fixture', text: 'Basketball channels named after each game, with a final score on the preview screen.' },
  { id: 'world-news', tag: 'World news', image: S('sac-08'), title: 'News from around the world', text: 'A news category of 24-hour channels, the current programme shown next to the picture.' },
];

/** Movie and series posters for the sliding strip (files in /images/posters). */
export const posterList = [14, 3, 21, 8, 17, 1, 11, 24, 6, 19, 4, 13, 22, 9, 16, 2, 20, 7].map((n) => `p${String(n).padStart(2, '0')}`);

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Crisp 4K picture', text: 'Many channels and titles come in 4K and the rest in Full HD. The result also depends on your screen and on [your internet speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide that fills itself', text: 'The [programme guide](/support/troubleshooting/#blank-guide) loads inside supported apps, so you see tonight’s schedule at a glance.' },
  { icon: 'devices', title: 'Works with what you own', text: 'Install a player app on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: 'Xtream Codes, an M3U link or a MAG portal. The [getting started help](/support/getting-started/#login-details) explains which one your app wants.' },
  { icon: 'grid', title: 'Channels in tidy groups', text: 'Sport, news, films, kids and world TV are sorted by type and country, so the [line-up](/channels/) is quick to browse.' },
  { icon: 'screens', title: 'Up to three screens', text: 'Put the app on as many devices as you like. The [number of screens in your plan](/pricing/) is how many can play together.' },
  { icon: 'chat', title: 'A person answers the chat', text: 'Write to the [support team](/support/) at any hour and a real person looks at your setup.' },
  { icon: 'gift', title: 'Try before you pay', text: 'Ask for a [free trial](/free-trial/) and judge picture and speed on your own TV and connection.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'See SacoTV on your own screen with a [free trial](/free-trial/) before you spend anything.' },
  { icon: 'plans', title: 'Clear prices', text: 'Every [plan](/pricing/) lists its total price, length and screens. No lock-in and no extras added later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) applies for 5 days.' },
  { icon: 'globe', title: 'For three home regions', text: 'Aimed at viewers in the USA, Canada and Europe, with channels from every part of the world.' },
];
