/**
 * SacoTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'SacoTV',
  shortName: 'SacoTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Saco TV', 'SACOTV', 'Saco TV IPTV', 'SacoTV IPTV', 'sacotv.cc'],
  contentUpdated: '2026-12-15',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.sacotv.cc',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, sport and films that stream over your home internet.',
  description:
    'SacoTV is an IPTV subscription for homes in the USA, Canada and Europe, with 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD, an EPG guide and 24/7 WhatsApp help.',
  ogImage: '/og/sacotv-share.png',
  themeColor: '#f4f6f5',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'SacoTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hi ${B}, which plan would you recommend for my home?`,
  header: `Hello ${B}, I have a quick question before ordering.`,
  support: `Hello ${B}, my setup is not working and I need help.`,
  help: (topic) => `Hello ${B}, I read "${topic}" in the help centre but the problem is still there.`,
  installation: (device) => `Hello ${B}, I am installing on my ${device}. Could you walk me through it?`,
  plan: (planLabel, devices) =>
    `Hi ${B}, I am interested in the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''}. How do I continue?`,
  planPrice: (planLabel, devices, price) =>
    `Hi ${B}, I am interested in the ${planLabel} plan with ${devices} screen${devices > 1 ? 's' : ''} at ${price}. How do I continue?`,
  channels: `Hello ${B}, could you check whether a channel I watch is in your line-up?`,
  category: (name) => `Hello ${B}, please tell me more about the ${name} group.`,
  freeTrial: `Hello ${B}, can I get a free trial to test the service?`,
  reseller: (credits, price) =>
    credits
      ? `Hello ${B}, I am thinking about the ${credits}-credit reseller pack (${price}).`
      : `Hello ${B}, can you explain how the reseller programme works?`,
  resellerDemo: `Hello ${B}, could I see the reseller panel before buying credits?`,
  footer: `Hello ${B}, I would like to ask your team something.`,
};
