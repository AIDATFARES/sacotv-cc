/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'SacoTV Setup Help: Choose a Plan, Log In, Watch',
    metaDescription: 'SacoTV setup help in four steps: choose a plan, receive your Xtream, M3U or MAG login, add a player app and open 50,000+ channels in 4K. Free trial, 24/7 chat.',
    intro: 'Your first day, step by step: from picking a plan to the first live channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'What happens after you order',
        body: [
          'Pick your screens and plan length on the [pricing page](/pricing/) or in the [order form](/order/). Each one opens WhatsApp with your choice already typed, so you only press send.',
          'Someone from the team replies, confirms the price and payment method, then activates your line. This website never takes a payment itself.',
        ],
      },
      {
        slug: 'login-details',
        title: 'The kinds of login we send',
        body: [
          'You get one of three: **Xtream Codes** (server address, username and password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most modern players because groups, guide and VOD all load together. An M3U link opens in almost any player, VLC included. A MAG portal works only on MAG boxes and is tied to the box’s MAC address.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Which player app to install',
        body: [
          'SacoTV plays inside player apps made by other companies. The right one depends on your device, so the team recommends an app that currently runs well on your model.',
          'Install it, then follow the [guide for your device](/installation/). The same app can sit on several devices; your plan decides how many stream at once.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the details exactly as we sent them. Logins are case-sensitive and a stray space at the end causes an error. The first sync downloads the channel list and guide, which can take a minute or two.',
          'Once it has loaded, add your favourite channels to a favourites list so they appear first.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, player and the channels you want to test. It opens WhatsApp with your answers ready to send.',
          'The team sends back trial access. It costs nothing, and you only choose a plan if you like what you see. The [plan guide](/blog/pick-the-right-iptv-plan/) lists what to try.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'SacoTV Fixes: IPTV Buffering, Login & Guide Errors',
    metaDescription: 'SacoTV troubleshooting for the best IPTV experience: fix buffering, a refused login, an empty guide, a dead channel or a crashing app, with 24/7 WhatsApp help.',
    intro: 'Quick cures for the faults we see most. If none works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels stutter or freeze',
        body: [
          'Restart the device and the router, then replace Wi-Fi with a network cable. Pause downloads, game updates and any other streams in the house.',
          'Make sure you are within your plan’s screen count, because a phone or second TV left playing also counts. The [buffering guide](/blog/stop-iptv-buffering/) explains each step in depth.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects my login',
        body: [
          'Retype the details by hand. Watch for capital letters, a zero where a letter O belongs, and a missing “http://” or port number in the server address.',
          'If the error remains, send a photo of it on the [contact page](/contact/) and we will check your line and resend the details.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) shows nothing',
        body: [
          'Guide data often arrives a few minutes after first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'A few players display the guide only with an Xtream Codes login. If you use an M3U link, ask whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel is broken',
        body: [
          'Try two or three other channels. If they play, only that channel has a problem, so send us its exact name and group.',
          'If nothing plays, restart the player and router and work through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The app keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full memory is the usual reason.',
          'If it still crashes, reinstall the player or ask the team for another app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'SacoTV Billing & Refunds: Renew, Add Screens, 5 Days',
    metaDescription: 'SacoTV billing help for the best IPTV plans: how to renew, add a screen and use the 5-day refund window. Plans from $35 for 1 to 3 screens, no auto-renewal.',
    intro: 'Renewals, extra screens, refunds and keeping your login to yourself.',
    articles: [
      {
        slug: 'renewing',
        title: 'How to renew',
        body: [
          'Plans never renew on their own because this site holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Want one more screen? Send your current plan details through the [contact page](/contact/) and the team shows how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refund requests',
        body: [
          'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you may request your money back. The [refund policy](/refund-policy/) lists the conditions.',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keep your login private',
        body: [
          'Your login is for your own household. Do not post it online or pass it around: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
