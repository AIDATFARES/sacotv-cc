import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'SacoTV – A Simple 4K IPTV Service for Home Viewers';
const description =
  'SacoTV is a plain-spoken 4K IPTV service for the USA, Canada and Europe with 50,000+ channels and 200,000+ VOD titles. See how we work and how to try it free.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything in the open', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you decide knowing the whole picture.' },
  { icon: 'devices', title: 'No new gear', text: 'It runs on [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you read only the steps that matter to you.' },
  { icon: 'chat', title: 'Real replies', text: 'Your message goes to a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About SacoTV"
        lead="SacoTV is a [4K IPTV service](/features/) for viewers who want live TV, sport and films with no cable contract, no satellite dish and no technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/sac-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What SacoTV is</h2>
            <p>
              Live channels and a VOD library that travel over your home internet in up to 4K. You add a player app to a <Link href="/devices/">device you already have</Link>, type the login we send, and the line-up shows up sorted by type and country.
            </p>
            <h2>About the name</h2>
            <p>
              We write it SacoTV, although many people search for Saco TV, SACOTV or Saco TV IPTV, and every one of those spellings should find us. The name stands for the same idea as everything else here: keep it easy. Most homes now use several screens and nobody wants a manual, so we keep <Link href="/pricing/">plans simple to read</Link>, offer a <Link href="/free-trial/">free trial</Link> before you commit and describe each step in everyday words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="SacoTV in figures">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four things we hold to" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            Our customers live in the USA, Canada and Europe, so national and local channels from those regions sit next to packages from the rest of the world. After something specific? Check the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A path for resellers</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs priced by volume.
          </p>
          <h2>Content owners come first</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Rather speak to a person?" text="Message the SacoTV team on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
