import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'SacoTV Reseller Program – Panel & Credits from $399';
const description =
  'SacoTV reseller program: credit packs from $399, your own panel and your own prices. Offer 50,000+ channels and 200,000+ VOD titles in 4K with 24/7 backup.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Open client lines', text: 'Add a customer in a few clicks, choose length and screens, then pass on the login.' },
  { icon: 'clock', title: 'Renew early', text: 'Extend active lines before they expire so customers never lose a channel.' },
  { icon: 'doc', title: 'All login types', text: 'Issue Xtream Codes, an M3U link or a MAG portal, whichever your customer’s device needs.' },
  { icon: 'coins', title: 'Credit balance', text: 'See your remaining credits and the cost of a new line before you open it.' },
  { icon: 'gift', title: 'Test lines', text: 'Let prospects try before they pay, just as we do for direct customers.' },
  { icon: 'chat', title: 'Team backup', text: 'Message the SacoTV team on WhatsApp 24/7 about anything the panel cannot handle.' },
];

const creditCards = [
  { months: 3, label: '3-month line' },
  { months: 6, label: '6-month line' },
  { months: 12, label: '12-month line' },
];

const startSteps = [
  { title: 'Request a demo', text: 'See the panel at work and ask your questions before spending a cent.' },
  { title: 'Pick a credit pack', text: 'Choose a pack below and send the request on WhatsApp.' },
  { title: 'Receive panel access', text: 'When payment is confirmed we send your reseller login.' },
  { title: 'Create the first line', text: 'Open a customer line, hand over the details and point the customer to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Resell SacoTV IPTV to your own customers"
        lead="A SacoTV reseller receives a personal panel and a credit balance. You open lines for customers, renew them and set your own price. Your customers get the same 50,000+ channels, 4K streams and [setup guides](/installation/) as direct buyers."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">See credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="How credits become customer lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you open or renew a line, so your cost is known before every sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditCards.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label}</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => (
                    <li key={n}><Icon name="check" /> <span><strong>{r.months * n} credits</strong> for {n} screen{n > 1 ? 's' : ''}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Choose your opening balance" id="packs-title">
            Bigger packs bring the price per credit down. Each pack is confirmed and paid for in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          <div className="grid grid--5 pack-cards" style={{ marginTop: 32 }}>
            {packs.map((p) => (
              <div key={p.credits} className="card pack-card">
                <h3>{p.credits} credits</h3>
                <p className="pack-card__price">{formatMoney(p.price)}</p>
                <p className="muted">{formatMoney(Math.round((p.price / p.credits) * 100) / 100)} per credit</p>
                <a className="text-link" href={whatsappUrl(whatsappMessages.reseller(p.credits, formatMoney(p.price)))} target="_blank" rel="noopener noreferrer">
                  Order on WhatsApp<span className="sr-only">: {p.credits} credits (opens in a new tab)</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Margin calculator" title="Estimate your profit" id="calc-title">
            Enter how many one-screen customers you expect and the monthly price you plan to charge. The figures update as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What the panel lets you do" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="From demo to first customer in four steps" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your customers can use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">help centre</Link> for free. Buying only for your own home? The <Link href="/pricing/">standard plans</Link> suit you better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="What resellers ask" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start your own IPTV business"
        text="Ask for a demo or order your first credit pack on WhatsApp. Replies come day and night."
        primary={{ href: '#packs', label: 'Choose a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Talk to the reseller team"
      />
    </>
  );
}
