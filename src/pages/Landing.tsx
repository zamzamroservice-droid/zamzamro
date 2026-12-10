import { Link } from 'react-router-dom';
import { ArrowRight, Check, Phone } from 'lucide-react';
import Seo from '../components/ui/Seo';
import PageHero from '../components/ui/PageHero';
import ProductCard from '../components/products/ProductCard';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import FaqAccordion from '../components/ui/FaqAccordion';
import CtaBanner from '../components/ui/CtaBanner';
import WhatsAppIcon from '../components/ui/WhatsAppIcon';
import { landings, ltext, type Landing as LandingData } from '../data/landing';
import { products, fullName } from '../data/products';
import { services, stext } from '../data/services';
import type { Faq } from '../data/faqs';
import { telLink, business } from '../data/business';
import { breadcrumb, faqPage, itemList, landingService, localBusiness } from '../lib/schema';
import { whatsappLink } from '../lib/whatsapp';
import { useLang } from '../i18n/LanguageProvider';

/** Keyword landing page for one business line, e.g. /water-softener-erode. Owns the page's single H1. */
export default function Landing({ page }: { page: LandingData }) {
  const { t, lang } = useLang();
  const txt = ltext(page, lang);
  const list = page.category ? products.filter((p) => p.category === page.category) : [];
  const related = services.filter((s) => page.serviceIds.includes(s.id));
  const faqs: Faq[] = page.faqs.map((f, i) => ({ ...f, topics: [], ta: page.ta.faqs[i] ?? f }));
  const crumbs = [
    { name: t('nav.home'), path: '/' },
    { name: txt.label, path: page.path },
  ];
  const others = landings.filter((l) => l.path !== page.path);
  const wa = whatsappLink(`Hello Zam Zam Pure Water System,\nI found you while looking for: ${page.h1}.\nPlease share the details.`);

  return (
    <>
      <Seo
        title={page.title}
        description={page.description}
        path={page.path}
        image={page.image}
        keywords={page.keywords}
        jsonLd={[
          landingService(page),
          localBusiness(),
          ...(list.length ? [itemList(list)] : []),
          faqPage(page.faqs),
          breadcrumb([{ name: 'Home', path: '/' }, { name: page.label, path: page.path }]),
        ]}
      />
      <PageHero eyebrow={txt.eyebrow} title={txt.h1} intro={txt.intro} crumbs={crumbs} image={page.image} imageSm={page.imageSm}>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary">
          <WhatsAppIcon className="h-4 w-4" /> {t('cta.chatWhatsapp')}
        </a>
        <a href={telLink} className="btn-ghost !border-white/40 !text-white">
          <Phone className="h-4 w-4" aria-hidden /> {business.phoneDisplay}
        </a>
      </PageHero>

      <section className="container-royal grid grid-cols-[minmax(0,1fr)] gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <h2 className="text-[1.9rem] text-navy sm:text-[2.3rem]">{txt.offerTitle}</h2>
          <ul className="mt-6 space-y-3">
            {txt.offer.map((o) => (
              <li key={o} className="flex gap-3 text-[0.98rem] text-ink">
                <Check className="mt-1 h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                {o}
              </li>
            ))}
          </ul>
        </Reveal>
        {related.length > 0 && (
          <Reveal>
            <ul className="grid gap-3">
              {related.map((s) => {
                const st = stext(s, lang);
                const Icon = s.icon;
                return (
                  <li key={s.id}>
                    <Link to={`/services#${s.id}`} className="group flex items-start gap-4 rounded-[22px] border border-ice/50 bg-white/80 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-soft">
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ocean" aria-hidden />
                      <span>
                        <span className="block font-sans text-[1rem] font-medium text-navy">{st.name}</span>
                        <span className="mt-1 block text-[0.88rem] text-mist">{st.description}</span>
                      </span>
                      <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        )}
      </section>

      {list.length > 0 && (
        <section className="container-royal pb-12 sm:pb-16" aria-label={txt.label}>
          <SectionHeading eyebrow={txt.eyebrow} title={<>{txt.label}</>} />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((p) => (
              <li key={p.slug} aria-label={fullName(p)}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container-royal grid grid-cols-[minmax(0,1fr)] gap-10 pb-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <h2 className="text-[1.9rem] text-navy sm:text-[2.3rem]">{t('nav.faq')}</h2>
          <div className="mt-6">
            <FaqAccordion items={faqs} />
          </div>
        </div>
        <nav aria-label={lang === 'ta' ? 'மற்ற சேவைகள்' : 'More from Zam Zam'}>
          <h2 className="font-sans text-[0.68rem] font-medium tracking-[0.26em] text-gold-deep uppercase">{lang === 'ta' ? 'மற்ற சேவைகள்' : 'More from Zam Zam'}</h2>
          <ul className="mt-4 space-y-2">
            {others.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className="text-[0.95rem] text-ocean underline-offset-2 hover:underline">
                  {ltext(l, lang).label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <CtaBanner message={`Hello Zam Zam Pure Water System,\nI would like to enquire about: ${page.h1}.`} />
    </>
  );
}

