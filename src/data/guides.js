import { devices } from './devices';

/**
 * Install guides, one per supported device. Steps are app-neutral: the
 * SacoTV team tells each customer which login type applies
 * (Xtream Codes, M3U link or MAG portal) and which player suits their hardware.
 */

const loginStep = {
  title: 'Enter your login details',
  body: 'Fill in the [login type](/support/getting-started/#login-details) we sent: Xtream Codes (server address, username, password) or an M3U link. Take your time. Logins are case-sensitive, and a space left after the password is the most common reason for a “login failed” message.',
};

const firstLoadStep = {
  title: 'Let it load, then save your favourites',
  body: 'The first sign-in downloads the channel list and guide, which can take a minute or two. Open a group, play a channel and star the ones you watch daily so they appear at the top.',
};

const sharedRequirements = [
  'A live SacoTV plan or free trial, with the login we sent on WhatsApp',
  'A stable internet line (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says my login is wrong',
    a: 'Type the details yourself instead of pasting. Compare capital letters, zero against the letter O, and check the server address starts with “http://” and includes its port number. Still refused? Send a screenshot on the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or buffer',
    a: 'Restart the device and router, use a cable where possible and pause big downloads. Check you are within the screens of [your plan](/pricing/). The [buffering guide](/blog/stop-iptv-buffering/) covers every check.',
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data may take a few minutes after the first login. If it stays blank, choose “Refresh EPG” or “Update guide” in the app settings, or read the [blank guide fix](/support/troubleshooting/#blank-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes almost any HDMI television a SacoTV screen. Download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-details) once, and the channel list is waiting every time you power on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV, signed in with an Amazon account'],
    steps: [
      { title: 'Use Find, then Search', body: 'On the Fire TV home screen, move to Find and choose Search. You can also hold the microphone button and say the name of the player our team suggested.' },
      { title: 'Get the player', body: 'Open the app page, press Get or Download and wait until the button reads Open. Not sure which app to pick? [Ask us](/contact/) before installing.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or closes by itself', a: 'Go to Settings, Applications, Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart via Settings, My Fire TV, Restart. A nearly full stick is the usual cause, so remove apps you do not use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield install players straight from Google Play. After sign-in it feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in with a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and pick Search for apps. On older Android TV models, start the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (see [getting started](/support/getting-started/)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app freezes on its splash screen', a: 'Go to Settings, Apps, pick the player and clear its cache and storage. Restart from Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have a store with a few IPTV players. Some take your SacoTV login on the TV itself; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow nearly the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in with a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, select Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install, then open', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or PC, enter the code and add your M3U link or Xtream details there. Other apps let you sign in on the TV. You can also send the code to the [team](/contact/) for a double check.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'App lists vary by country and TV year. Ask for another player that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Add a player there and SacoTV plays on the TV itself, with no extra box. The steps resemble those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store (some models call it Apps).' },
      { title: 'Install the player', body: 'Search for the player we suggested, select Install and start it from the home bar when it finishes.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website together with your playlist. Otherwise type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture menu and use a network cable if you can. The [buffering guide](/blog/stop-iptv-buffering/) explains why a wired line copes better.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, SacoTV runs in an App Store player driven by the Siri Remote, one of the neatest living-room setups. Other screens are covered by the [install guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS'],
    steps: [
      { title: 'Launch the App Store', body: 'From the home screen, open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Look for the player we named, select Get and open it once the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not open after a tvOS update', a: 'Hold the TV button and select Restart, or go to Settings, System, Restart. If that fails, delete and reinstall the app, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no app. They load SacoTV from a portal that identifies the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-details) for you to type into the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (usually beginning 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Go to the portal settings', body: 'On the box, open Settings, System settings, Servers, Portals.' },
      { title: 'Add the portal', body: 'Name Portal 1 “SacoTV”, enter the portal URL exactly as sent and press OK.' },
      { title: 'Restart the box', body: 'Choose Restart portal or unplug the box for ten seconds. The channel list loads as it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker character by character, check the portal URL for typos and restart. The [login help](/support/getting-started/#login-details) explains how portals work.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, SacoTV follows your iPhone or iPad to the kitchen, the garden or a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses plenty, so see the [buffering guide](/blog/stop-iptv-buffering/) for ways to cut it down.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so SacoTV can travel anywhere you have a [steady connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during playback to send the channel to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, use an IPTV player from the Microsoft Store or load your playlist into a media player such as VLC. The [Mac guide](/installation/mac/) is almost identical.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Open the playlist', body: 'In an IPTV player, sign in as in the next step. In VLC, choose Media, Open Network Stream, paste your [M3U link](/support/getting-started/#login-details) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to show the whole playlist. A dedicated IPTV player adds groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch SacoTV in a native Mac App Store player or open the playlist in VLC, the same idea as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or get VLC from its official site.' },
      { title: 'Open the playlist', body: 'In an IPTV player, enter your login. In VLC, choose File, Open Network, paste your [M3U link](/support/getting-started/#login-details) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS will not open the app', a: 'Apps from outside the App Store may need approval in System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `What is the best player for ${d.short}?`,
          a: 'Apps change often, so the [SacoTV team](/contact/) will name one that runs well on your exact model right now. Just ask on WhatsApp.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. Only the [screens in your plan](/pricing/) limit how many can stream together.',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
