export const faqCategories = [
  {
    id: 'basics',
    title: 'About SacoTV',
    items: [
      { q: 'What is SacoTV in plain words?', a: 'SacoTV is an IPTV subscription: television and on-demand films that reach your screen over the internet rather than through an aerial, a dish or a cable box. You install a free player app, enter one login and the whole line-up appears. Each popular device has its own [install guide](/installation/).' },
      { q: 'Is it spelled SacoTV, Saco TV or SACOTV?', a: 'All three are common, and some people add IPTV, as in Saco TV IPTV. They point to the same service, and each spelling should lead you to this site. We write it SacoTV.' },
      { q: 'What do I get with every subscription?', a: 'The complete line-up on every plan: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG guide. Plans differ only in length and screen count. See the [channels page](/channels/) for how it is organised.' },
      { q: 'Do I need a dish, an aerial or a cable box?', a: 'No. You need a broadband line, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Can I test it before paying?', a: 'Yes. Send the [trial form](/free-trial/) and the team replies on WhatsApp with test access, so you can check the picture on your own TV first.' },
      { q: 'Which countries is it for?', a: 'It is built for households in the USA, Canada and Europe, and the line-up also carries channels from many other countries. Living elsewhere? [Ask us first](/contact/) and we will answer straight.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan last?', a: 'Pick 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows the full price and the cost per month side by side.' },
      { q: 'What does “screen” mean here?', a: 'One screen is one device playing at a given moment. Install the app on as many devices as you like; the plan only caps how many play at once.' },
      { q: 'Is two screens cheaper than two separate plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually yes. [Write to the team](/contact/) with your current plan and they will explain how to add a screen or renew.' },
      { q: 'Will it renew automatically?', a: 'No. We do not keep card details on this site, so nothing is billed by itself. You renew when you choose to, over WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone, iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the details.' },
      { q: 'Which player app should I choose?', a: 'It depends on your device. When you order, the team suggests a player that runs well on your model, and the [login help](/support/getting-started/#login-details) explains what each type of app needs.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, as long as you stay within the screens of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How do I get my login?', a: 'After your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in the WhatsApp chat. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Can I set it up on my own?', a: 'In most cases yes. You install a player, enter the details and wait for the first load. Each [guide](/installation/) takes a few minutes, and the team can stay in the chat if you get stuck.' },
      { q: 'Is a TV guide included?', a: 'Yes, an EPG comes with every plan and shows in apps that support one. If yours is empty, try the [blank guide fix](/support/troubleshooting/#blank-guide).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How is payment handled?', a: 'Send your selection from the [pricing page or order form](/order/). The team gives you the payment options and switches your line on inside WhatsApp. This website never takes a payment itself.' },
      { q: 'What if it will not work on my equipment?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can ask for a refund. The [refund policy](/refund-policy/) lists the conditions.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Roughly 10 Mbps per screen for Full HD and 25 Mbps or more for 4K. A network cable beats Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) walks through each check in order.' },
      { q: 'One channel will not play. What now?', a: 'Try two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'Any hour of the day. People reply to WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the free trial cost anything?', a: 'No, and it needs no card. Your test access comes through WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'The live channels you actually watch, the TV guide and how the picture holds up on your own device and connection. List your must-have channels in the form, and see the [plan guide](/blog/pick-the-right-iptv-plan/) for more ideas.' },
  { q: 'What happens after the trial?', a: 'Nothing is charged. To keep going, choose a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I try it on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit covers one month for one client connection. A 12-month, 1-screen line uses 12 credits; a 3-month, 2-screen line uses 6.' },
  { q: 'Do I set my own prices?', a: 'Yes. The [profit calculator](/reseller/#calculator) gives a quick idea of your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your panel.' },
  { q: 'Can I see the panel first?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my customers?', a: 'You are their first contact. The SacoTV team backs you up 24/7 on WhatsApp, and your customers can read the public [install guides](/installation/).' },
];
