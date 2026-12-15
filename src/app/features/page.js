import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'SacoTV Features · 4K, TV Guide, VOD & Three Screens';
const description =
  'SacoTV includes 50,000+ channels, 200,000+ VOD movies & series, 4K and Full HD, an EPG guide, three login types and 24/7 WhatsApp help in every IPTV plan.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels laid out like a TV guide',
    text: 'Every channel shows its logo and the programme on air now, grouped by type and country. Switch between sport, news and entertainment with the remote and keep favourites at the top.',
    points: ['50,000+ live channels', 'Now and next from the EPG', 'Favourites and recent channels in most apps'],
    image: '/images/player/sac-14.webp',
    alt: 'SacoTV player with network stations listed by city, a morning show playing and the guide timeline below',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD titles when you want to pick the show',
    text: 'Films and series have their own shelves with posters and ratings. Episodes are split by season, and most players pick up from the minute you stopped.',
    points: ['Films and complete series', 'Posters, ratings and plot summaries', 'Resume playback in most apps'],
    image: '/images/player/sac-01.webp',
    alt: 'SacoTV 4K series category with rows of series posters, years and ratings',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for TV, laptop and phone',
    text: 'Put the player on every device at home. Your plan sets how many play together, so a match, a drama and a cartoon can run at the same time.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'An install guide for every device'],
    image: '/images/sections/sac-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all running SacoTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="Everything inside a SacoTV subscription"
        lead="SacoTV puts live TV, a VOD library, a programme guide and three login types in one subscription. This is what each part means day to day, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every plan" id="all-features-title">
            Each one comes with every [plan](/pricing/), whatever the length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three login types" id="login-title">
            We send the type that suits your device. The [getting started help](/support/getting-started/#login-details) describes each in more detail.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, username and password. Groups, EPG and the VOD library load together, which is why most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>One web address that almost every player accepts, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Built for MAG set-top boxes and tied to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Try every feature on your own TV"
        text="Request a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Try it free"
      />
    </>
  );
}
