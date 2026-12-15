import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'SacoTV on a Fire TV Stick in minutes: download a player from the Amazon Appstore, add your login and open 50,000+ channels in 4K. Help on WhatsApp 24/7.',
  'android-tv': 'SacoTV on Android TV or Google TV: add a Google Play player and stream live TV plus 200,000+ VOD titles on the big screen, with quick fixes for common errors.',
  'samsung-tv': 'SacoTV needs no extra box on a Samsung Smart TV: pick a player in Smart Hub, link your playlist and watch 4K channels with the EPG guide.',
  'lg-tv': 'SacoTV on an LG webOS TV: get a player from the LG Content Store, add your playlist and stream live sport and movies without any extra hardware.',
  'apple-tv': 'SacoTV on Apple TV: download an App Store player, sign in with the Siri Remote and enjoy live channels and 4K films on tvOS.',
  mag: 'SacoTV on a MAG box: send the MAC address, enter the portal URL, restart and the channels load with the EPG. Error fixes and 24/7 WhatsApp help included.',
  iphone: 'SacoTV on iPhone and iPad: install an App Store player, sign in and take live TV and series anywhere, then AirPlay it to your TV when home.',
  android: 'SacoTV on Android phones and tablets: install a Google Play player, sign in to watch live TV on the move, or cast it to your TV with a tap.',
  windows: 'SacoTV on a Windows PC with a Microsoft Store player, or VLC and your M3U link, to watch live TV and 4K movies. Steps and quick fixes included.',
  mac: 'SacoTV turns a MacBook or iMac into a TV: use a native player or VLC to open 50,000+ live channels and 200,000+ VOD titles. Simple steps inside.',
};

const guideTitle = (name) => {
  const long = `SacoTV on ${name}: Easy Install Guide`;
  return long.length <= 60 ? long : `SacoTV on ${name}: Install Guide`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `SacoTV setup guide for ${g.device.seoName || g.device.name}: install a player, type in your login and open 50,000+ channels, with 24/7 WhatsApp help whenever you need it.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Install guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Walk me through it
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you begin</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up SacoTV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>When {g.device.short} misbehaves</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>Questions about {g.device.short}</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Need a hand?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or browse the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Also useful</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/">Getting started</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready for SacoTV on ${g.device.short}?`}
        text="Choose a [SacoTV plan](/pricing/) or [request a free trial](/free-trial/). Your login arrives on WhatsApp as soon as the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message the team"
      />
    </>
  );
}
