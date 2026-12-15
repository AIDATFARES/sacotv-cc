import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-15';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“SacoTV”, “we”, “us”)` : 'SacoTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'SacoTV Terms of Service | Orders, Screens, Support',
    metaDescription: 'SacoTV terms of service in everyday English: how an order and activation work, the screen limit, household use, refunds and support, all before you subscribe.',
    description: 'The ground rules for using this website and buying a SacoTV plan.',
    sections: [
      { h: '1. Scope', p: [`These terms cover everyone who visits ${domain} and every subscription provided by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['SacoTV gives you access to a television service delivered over the internet. After your order is confirmed we send login details to type into a compatible player app that someone else makes. We neither build nor control those apps.', 'Channels and VOD titles change over time. If one channel matters a lot to you, ask the [team](/contact/) before paying or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and payment', p: ['You order by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and [order form](/order/), which only write that message for you. This website does not process payments.', facts.paymentMethods.length ? `Accepted methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment methods available in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to play at once. You may install the player on more devices, but no more than that number can stream together.', 'Your login is for your own household. Sharing it outside your home, reselling it or posting it online is not allowed and the line may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Acceptable use', p: ['You agree to use the service lawfully, not to disrupt it, not to record or redistribute streams and not to bypass technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We aim to keep the service running smoothly, but your experience also depends on your internet line, your device and third-party apps outside our control. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['To the extent the law allows, SacoTV is not responsible for indirect or consequential loss arising from use of the service. Your statutory consumer rights are unaffected.'] },
      { h: '10. Changes', p: ['We may update these terms from time to time. The date at the top of the page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Questions', p: [`If anything here is unclear, contact us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'SacoTV Privacy Policy | No Accounts, No Tracking',
    metaDescription: 'SacoTV privacy policy: no accounts, no tracking cookies, forms that only open WhatsApp, the little subscription data we keep and how to use your rights.',
    description: 'What this website and the SacoTV team collect, why, and what you can do about it.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the site collects', p: ['There are no customer accounts and the site does not store what you type in forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work in your browser and open WhatsApp with a drafted message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data such as IP address, browser type and the pages requested, in order to serve the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We do not use advertising or analytics cookies. The site stores one session flag in your browser so the WhatsApp tip stays closed once dismissed. If this changes, we will update this policy and ask for consent where the law requires.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to reply, process your order and give support. WhatsApp is operated by WhatsApp LLC / Meta, whose privacy policy governs how messages are handled.'] },
      { h: '5. Subscription data', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are kept while we need them to provide the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers needed to run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you more rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'SacoTV Refund Policy | 5-Day Window & How to Claim',
    metaDescription: 'SacoTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, you may request a refund. Steps and conditions.',
    description: 'When a SacoTV plan qualifies for a refund and how to request one.',
    sections: [
      { h: '1. Before buying', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it is still unsolved by then, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To request one, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When refunds do not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply when the cause is a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Give support a chance first', p: ['Most issues, such as a [login error](/support/troubleshooting/#login-error), picking a player or [buffering](/blog/stop-iptv-buffering/), are solved quickly. Please let the team try before a refund is processed.'] },
      { h: '5. How you are repaid', p: ['Approved refunds go back through the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing in this policy limits the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'SacoTV DMCA & Copyright Policy | Takedown Notices',
    metaDescription: 'SacoTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with SacoTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['SacoTV respects content owners and expects its customers to do the same. We review every copyright notice and act on valid ones, which can mean removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
