// Keyword landing pages — one page per business line, each targeting the way people search locally
// ("water softener in Erode", "RO service Erode"). Copy states only what the business offers;
// prices, ratings, hours and named areas are never claimed here.
import type { CategoryId, Lang } from './products.ts';

export interface LandingText {
  eyebrow: string;
  h1: string;
  intro: string;
  offerTitle: string;
  offer: string[];
  faqs: { q: string; a: string }[];
}

export interface Landing extends LandingText {
  path: string;
  /** <title> and meta description (English — search snippets). */
  title: string;
  description: string;
  /** Products shown on the page. */
  category?: CategoryId;
  /** Services linked from the page (ids from services.ts). */
  serviceIds: string[];
  image: string;
  imageSm: string;
  /** Short label for footers and link lists. */
  label: string;
  /** Search phrases this page targets — used for the keywords meta tag. */
  keywords: string[];
  ta: LandingText & { label: string };
}

export const landings: Landing[] = [
  {
    path: '/ro-water-purifier-erode',
    keywords: ['RO water purifier Erode', 'water purifier shop Erode', 'RO purifier dealer Erode', 'Aqua Era Erode', 'Aqua 2090 Erode', 'best RO for borewell water', 'water purifier near me'],
    label: 'RO Water Purifiers in Erode',
    title: 'RO Water Purifier in Erode — Sales & Installation | Zam Zam Pure Water System',
    description: 'Buy an RO water purifier in Erode from Zam Zam — Aqua Era, Aqua 2090, Nile, LX One, Water Pia, Purosis and more, chosen for your water and installed at home. Call +91 81899 71717.',
    category: 'home-ro',
    serviceIds: ['ro-sales', 'installation'],
    image: '/images/purosis-puroaqua.webp',
    imageSm: '/images/purosis-puroaqua-sm.webp',
    eyebrow: 'Home RO purifiers · Erode',
    h1: 'RO Water Purifier in Erode',
    intro: 'Home RO water purifiers from Aqua Era, Aqua 2090, Nile, LX One, Water Pia, Purosis, Merlin, Canix, Lexpure, Clean Water and Aqua Roma — chosen for your water source, installed and serviced by Zam Zam, Poondurai Road, Erode.',
    offerTitle: 'Why buy your RO purifier from Zam Zam',
    offer: ['Advice based on your water — borewell, corporation or mixed supply', 'Wall-mounted and counter-top models in many finishes', 'Installation at your home with a demonstration', 'Filter changes, repair and service after purchase', 'Current prices shared on WhatsApp or phone'],
    faqs: [
      { q: 'Which RO purifier is best for borewell water in Erode?', a: 'It depends on your water’s TDS and hardness. Tell us your water source (or share a TDS reading) and we will suggest suitable models from the brands we stock.' },
      { q: 'Do you install the purifier at home?', a: 'Yes. Zam Zam installs purifiers at your home or workplace in Erode and nearby areas, then shows you how to use and look after it.' },
      { q: 'How do I get the price?', a: 'Call or WhatsApp +91 81899 71717 with the model you like — we share current prices and availability.' },
    ],
    ta: {
      label: 'ஈரோட்டில் RO சுத்திகரிப்பான்கள்',
      eyebrow: 'வீட்டு RO சுத்திகரிப்பான்கள் · ஈரோடு',
      h1: 'ஈரோட்டில் RO தண்ணீர் சுத்திகரிப்பான்',
      intro: 'Aqua Era, Aqua 2090, Nile, LX One, Water Pia, Purosis, Merlin, Canix, Lexpure, Clean Water, Aqua Roma வீட்டு RO சுத்திகரிப்பான்கள் — உங்கள் நீர் ஆதாரத்திற்கேற்ப தேர்ந்தெடுத்து, ஈரோடு பூந்துறை ரோடு ஜம் ஜம் நிறுவி சர்வீஸ் செய்கிறது.',
      offerTitle: 'ஏன் ஜம் ஜம்மில் வாங்க வேண்டும்',
      offer: ['உங்கள் நீருக்கேற்ற ஆலோசனை — போர்வெல், கார்ப்பரேஷன் அல்லது கலப்பு', 'சுவரில் பொருத்தும் & மேசை மாடல்கள், பல வண்ணங்களில்', 'வீட்டில் நிறுவல் மற்றும் செயல்விளக்கம்', 'வாங்கிய பின் ஃபில்டர் மாற்றம், பழுது, சர்வீஸ்', 'தற்போதைய விலை WhatsApp அல்லது போனில்'],
      faqs: [
        { q: 'ஈரோட்டில் போர்வெல் நீருக்கு எந்த RO சிறந்தது?', a: 'உங்கள் நீரின் TDS மற்றும் கடினத்தன்மையைப் பொறுத்தது. நீர் ஆதாரத்தை (அல்லது TDS அளவை) சொல்லுங்கள் — நாங்கள் வைத்திருக்கும் பிராண்டுகளில் பொருத்தமானதைப் பரிந்துரைப்போம்.' },
        { q: 'வீட்டில் நிறுவித் தருவீர்களா?', a: 'ஆம். ஈரோடு மற்றும் அருகிலுள்ள பகுதிகளில் வீடு அல்லது பணியிடத்தில் நிறுவி, பயன்படுத்தும் முறையைக் காட்டுவோம்.' },
        { q: 'விலை எப்படித் தெரிந்துகொள்வது?', a: 'விரும்பும் மாடலுடன் +91 81899 71717-க்கு அழையுங்கள் அல்லது WhatsApp செய்யுங்கள் — தற்போதைய விலை, இருப்பைப் பகிர்வோம்.' },
      ],
    },
  },
  {
    path: '/ro-service-erode',
    keywords: ['RO service Erode', 'RO repair Erode', 'water purifier service near me', 'RO filter change Erode', 'RO membrane replacement', 'RO AMC Erode'],
    label: 'RO Service & Repair in Erode',
    title: 'RO Service & Repair in Erode — Filter Change, Membrane, AMC | Zam Zam',
    description: 'RO water purifier service and repair in Erode — low flow, leaks, taste or indicator problems, filter and membrane change, tank cleaning. Book on WhatsApp +91 81899 71717.',
    serviceIds: ['repair', 'filters', 'sanitisation', 'spares'],
    image: '/images/aqua-2090-raga-green-kitchen.webp',
    imageSm: '/images/aqua-2090-raga-green-kitchen-sm.webp',
    eyebrow: 'RO repair & service · Erode',
    h1: 'RO Service & Repair in Erode',
    intro: 'Low water flow, a strange taste, a leak or a warning light? Zam Zam services and repairs RO water purifiers in Erode — filter and membrane changes, tank cleaning and general check-ups, with a clear explanation before any work.',
    offerTitle: 'What our RO service covers',
    offer: ['Diagnosis of low flow, leaks, noise and taste problems', 'Sediment, carbon and RO membrane replacement', 'Storage tank cleaning and sanitisation', 'Spare parts for most RO brands', 'Service for other brands on confirmation'],
    faqs: [
      { q: 'How often should RO filters be changed?', a: 'It depends on your water quality and how much you use. We check the condition and tell you what actually needs replacing.' },
      { q: 'Do you service purifiers bought elsewhere?', a: 'Yes, for most brands — tell us the brand and model on WhatsApp and we confirm before visiting.' },
      { q: 'How do I book a service?', a: 'WhatsApp or call +91 81899 71717 with your area and the problem you notice, and we fix a convenient time.' },
    ],
    ta: {
      label: 'ஈரோட்டில் RO சர்வீஸ் & பழுது',
      eyebrow: 'RO பழுது & சர்வீஸ் · ஈரோடு',
      h1: 'ஈரோட்டில் RO சர்வீஸ் & பழுதுபார்ப்பு',
      intro: 'குறைந்த நீர் ஓட்டம், வித்தியாசமான சுவை, கசிவு அல்லது எச்சரிக்கை விளக்கு? ஈரோட்டில் ஜம் ஜம் RO சுத்திகரிப்பான்களை சர்வீஸ் & பழுது பார்க்கிறது — ஃபில்டர், மெம்பிரேன் மாற்றம், டேங்க் சுத்தம், பொதுப் பரிசோதனை; எந்த வேலைக்கும் முன் தெளிவான விளக்கம்.',
      offerTitle: 'எங்கள் RO சர்வீஸில் அடங்குவது',
      offer: ['குறைந்த ஓட்டம், கசிவு, சத்தம், சுவை பிரச்சனைகளைக் கண்டறிதல்', 'வண்டல், கார்பன், RO மெம்பிரேன் மாற்றம்', 'சேமிப்பு டேங்க் சுத்தம் & சுத்தப்படுத்தல்', 'பெரும்பாலான RO பிராண்டுகளுக்கு உதிரி பாகங்கள்', 'பிற பிராண்டுகளுக்கும் உறுதி செய்த பின் சர்வீஸ்'],
      faqs: [
        { q: 'RO ஃபில்டர்களை எத்தனை நாளுக்கு ஒருமுறை மாற்ற வேண்டும்?', a: 'நீரின் தரம் மற்றும் பயன்பாட்டைப் பொறுத்தது. நிலையைப் பரிசோதித்து உண்மையில் மாற்ற வேண்டியதை மட்டும் சொல்வோம்.' },
        { q: 'வேறு இடத்தில் வாங்கிய சுத்திகரிப்பானை சர்வீஸ் செய்வீர்களா?', a: 'ஆம், பெரும்பாலான பிராண்டுகளுக்கு — பிராண்ட், மாடலை WhatsApp-இல் சொல்லுங்கள், வருவதற்கு முன் உறுதி செய்வோம்.' },
        { q: 'சர்வீஸ் எப்படி புக் செய்வது?', a: 'உங்கள் பகுதி மற்றும் பிரச்சனையுடன் +91 81899 71717-க்கு WhatsApp அல்லது அழைப்பு — வசதியான நேரத்தை முடிவு செய்வோம்.' },
      ],
    },
  },
  {
    path: '/water-softener-erode',
    keywords: ['water softener Erode', 'hard water softener', 'whole house water softener', 'borewell hard water solution', 'water softener near me'],
    label: 'Water Softeners in Erode',
    title: 'Water Softener in Erode — Home & Whole-House Softeners | Zam Zam',
    description: 'Home and whole-house water softeners in Erode for hard borewell water — stop scale on taps, tiles and appliances. Hardness check, installation and service by Zam Zam.',
    category: 'softener',
    serviceIds: ['softener'],
    image: '/images/water-softener-installation.webp',
    imageSm: '/images/water-softener-installation-sm.webp',
    eyebrow: 'Water softeners · Erode',
    h1: 'Water Softener in Erode',
    intro: 'White scale on taps, tiles, geysers and washing machines is a sign of hard water. Zam Zam supplies and installs home and whole-house water softeners in Erode — starting with a hardness check so the softener suits your water.',
    offerTitle: 'Our water softener service',
    offer: ['Hardness check before recommending a softener', 'Home automatic and whole-house softener set-ups', 'Softener vessel, brine tank and pre-filter installation', 'Regeneration set-up and salt guidance', 'Service and support after installation'],
    faqs: [
      { q: 'Is a water softener the same as an RO purifier?', a: 'No. A softener reduces hardness for bathing, washing and appliances; an RO purifier makes water for drinking. Many homes with hard borewell water use both.' },
      { q: 'Will a softener remove scale from my bathroom?', a: 'A softener stops new hard-water scale forming from softened water. Existing scale needs cleaning once.' },
      { q: 'Which softener size do I need?', a: 'It depends on your water hardness and daily use. Share your water source and family size and we will advise.' },
    ],
    ta: {
      label: 'ஈரோட்டில் வாட்டர் சாஃப்ட்னர்கள்',
      eyebrow: 'வாட்டர் சாஃப்ட்னர்கள் · ஈரோடு',
      h1: 'ஈரோட்டில் வாட்டர் சாஃப்ட்னர்',
      intro: 'குழாய், டைல்ஸ், கீசர், வாஷிங் மெஷினில் வெள்ளை படிவு — கடின நீரின் அறிகுறி. ஈரோட்டில் ஜம் ஜம் வீட்டு மற்றும் முழு வீட்டு சாஃப்ட்னர்களை வழங்கி நிறுவுகிறது — உங்கள் நீருக்கு ஏற்றதாக இருக்க முதலில் கடினத்தன்மை பரிசோதனை.',
      offerTitle: 'எங்கள் சாஃப்ட்னர் சேவை',
      offer: ['பரிந்துரைக்கும் முன் கடினத்தன்மை பரிசோதனை', 'வீட்டு தானியங்கி & முழு வீட்டு சாஃப்ட்னர் அமைப்புகள்', 'சாஃப்ட்னர் கலன், உப்புநீர் டேங்க், முன் ஃபில்டர் நிறுவல்', 'மீளுருவாக்க அமைப்பு & உப்பு வழிகாட்டல்', 'நிறுவலுக்குப் பின் சர்வீஸ் & ஆதரவு'],
      faqs: [
        { q: 'சாஃப்ட்னரும் RO-வும் ஒன்றா?', a: 'இல்லை. சாஃப்ட்னர் குளியல், துவைத்தல், சாதனங்களுக்கான கடினத்தன்மையைக் குறைக்கிறது; RO குடிநீரைத் தருகிறது. கடின போர்வெல் நீர் உள்ள பல வீடுகள் இரண்டையும் பயன்படுத்துகின்றன.' },
        { q: 'குளியலறைப் படிவு நீங்குமா?', a: 'மென்மையாக்கிய நீரால் புதிய படிவு உருவாவதை சாஃப்ட்னர் தடுக்கிறது. ஏற்கனவே உள்ள படிவை ஒருமுறை சுத்தம் செய்ய வேண்டும்.' },
        { q: 'எந்த அளவு சாஃப்ட்னர் தேவை?', a: 'நீரின் கடினத்தன்மை மற்றும் தினசரி பயன்பாட்டைப் பொறுத்தது. நீர் ஆதாரம், குடும்ப அளவைச் சொல்லுங்கள், ஆலோசனை தருவோம்.' },
      ],
    },
  },
  {
    path: '/commercial-ro-plant-erode',
    keywords: ['commercial RO plant Erode', 'industrial RO plant', 'RO plant installation', 'RO plant service Erode', 'RO plant for school hospital hotel'],
    label: 'Commercial RO Plants in Erode',
    title: 'Commercial RO Plant in Erode — Supply, Installation & Service | Zam Zam',
    description: 'Commercial RO plants in Erode for shops, offices, schools, hospitals, hotels and industries — pre-treatment, RO unit with control panel, pump and storage, installed and serviced by Zam Zam.',
    category: 'ro-plant',
    serviceIds: ['ro-plant'],
    image: '/images/commercial-ro-plant-installation.webp',
    imageSm: '/images/commercial-ro-plant-installation-sm.webp',
    eyebrow: 'Commercial RO plants · Erode',
    h1: 'Commercial RO Plant in Erode',
    intro: 'Complete commercial RO plants for businesses, institutions and industries in Erode — pre-treatment, RO unit with digital control panel, pump and storage tank — planned after a water check and site visit, then installed and serviced by Zam Zam.',
    offerTitle: 'What we handle for your RO plant',
    offer: ['Water check and site visit before sizing the plant', 'Pre-treatment vessels, RO skid, pump and storage tank', 'Digital control panel, gauges and flow meters', 'Installation, testing and handover', 'Ongoing service, membranes and spares'],
    faqs: [
      { q: 'What capacity RO plant do I need?', a: 'It depends on your daily water requirement and raw water quality. We check both before suggesting a plant.' },
      { q: 'Who is a commercial RO plant for?', a: 'Shops, offices, schools, colleges, hospitals, hotels, restaurants, apartments and factories that need more purified water than a home purifier gives.' },
      { q: 'Do you service RO plants after installation?', a: 'Yes — membrane and filter changes, spares and repairs. Call or WhatsApp +91 81899 71717.' },
    ],
    ta: {
      label: 'ஈரோட்டில் வணிக RO பிளான்ட்கள்',
      eyebrow: 'வணிக RO பிளான்ட்கள் · ஈரோடு',
      h1: 'ஈரோட்டில் வணிக RO பிளான்ட்',
      intro: 'ஈரோட்டில் வணிகங்கள், நிறுவனங்கள், தொழிற்சாலைகளுக்கு முழுமையான வணிக RO பிளான்ட்கள் — முன் சுத்திகரிப்பு, டிஜிட்டல் கட்டுப்பாட்டு பேனலுடன் RO யூனிட், பம்ப், சேமிப்பு டேங்க் — நீர் பரிசோதனை, இட வருகைக்குப் பின் திட்டமிட்டு ஜம் ஜம் நிறுவி சர்வீஸ் செய்கிறது.',
      offerTitle: 'உங்கள் RO பிளான்ட்டுக்கு நாங்கள் செய்வது',
      offer: ['அளவைத் தீர்மானிக்கும் முன் நீர் பரிசோதனை & இட வருகை', 'முன் சுத்திகரிப்பு கலன்கள், RO ஸ்கிட், பம்ப், சேமிப்பு டேங்க்', 'டிஜிட்டல் பேனல், கேஜ்கள், ஃப்ளோ மீட்டர்கள்', 'நிறுவல், சோதனை & ஒப்படைப்பு', 'தொடர் சர்வீஸ், மெம்பிரேன், உதிரி பாகங்கள்'],
      faqs: [
        { q: 'எந்த கொள்ளளவு RO பிளான்ட் தேவை?', a: 'தினசரி நீர்த் தேவை மற்றும் மூல நீரின் தரத்தைப் பொறுத்தது. இரண்டையும் பரிசோதித்த பின் பரிந்துரைப்போம்.' },
        { q: 'வணிக RO பிளான்ட் யாருக்கு?', a: 'வீட்டு சுத்திகரிப்பானை விட அதிக நீர் தேவைப்படும் கடைகள், அலுவலகங்கள், பள்ளிகள், கல்லூரிகள், மருத்துவமனைகள், ஹோட்டல்கள், உணவகங்கள், அடுக்குமாடிகள், தொழிற்சாலைகள்.' },
        { q: 'நிறுவலுக்குப் பின் சர்வீஸ் உண்டா?', a: 'ஆம் — மெம்பிரேன், ஃபில்டர் மாற்றம், உதிரி பாகங்கள், பழுது. +91 81899 71717-க்கு அழையுங்கள் அல்லது WhatsApp செய்யுங்கள்.' },
      ],
    },
  },
  {
    path: '/water-dispenser-erode',
    keywords: ['water dispenser Erode', 'hot and cold water dispenser', 'office water purifier', 'stainless steel RO water cooler', 'commercial water purifier Erode'],
    label: 'Commercial Water Dispensers in Erode',
    title: 'Commercial Water Dispenser in Erode — Hot, Cold & Normal SS RO | Zam Zam',
    description: 'Stainless-steel RO water systems and normal, hot & cold water dispensers in Erode for offices, schools, clinics, shops and factories. Supply, installation and service by Zam Zam.',
    category: 'commercial',
    serviceIds: ['commercial'],
    image: '/images/ss-dispenser-normal-hot-cold.webp',
    imageSm: '/images/ss-dispenser-normal-hot-cold-sm.webp',
    eyebrow: 'Commercial & stainless-steel systems · Erode',
    h1: 'Commercial Water Dispenser in Erode',
    intro: 'Stainless-steel pure water systems and normal, hot & cold water dispensers for offices, schools, colleges, clinics, shops and factories in Erode — supplied, installed and serviced by Zam Zam.',
    offerTitle: 'For workplaces and institutions',
    offer: ['Standard and Hot & Normal stainless-steel systems', 'Normal, hot & cold water dispensers, with or without stand', 'Site visit to plan the set-up', 'Installation and demonstration for staff', 'Filter changes and service'],
    faqs: [
      { q: 'Which dispenser suits an office or school?', a: 'It depends on how many people use it each day and whether you need hot and cold water. Tell us your headcount and we will suggest a model.' },
      { q: 'Do you install and service them?', a: 'Yes — Zam Zam installs, demonstrates and services the systems it supplies.' },
    ],
    ta: {
      label: 'ஈரோட்டில் வணிக வாட்டர் டிஸ்பென்சர்கள்',
      eyebrow: 'வணிக & ஸ்டீல் அமைப்புகள் · ஈரோடு',
      h1: 'ஈரோட்டில் வணிக வாட்டர் டிஸ்பென்சர்',
      intro: 'ஈரோட்டில் அலுவலகங்கள், பள்ளிகள், கல்லூரிகள், கிளினிக்குகள், கடைகள், தொழிற்சாலைகளுக்கு ஸ்டெயின்லெஸ் ஸ்டீல் தூய நீர் அமைப்புகள் மற்றும் சாதாரண, சூடான, குளிர்ந்த நீர் டிஸ்பென்சர்கள் — ஜம் ஜம் வழங்கி, நிறுவி, சர்வீஸ் செய்கிறது.',
      offerTitle: 'பணியிடங்கள் & நிறுவனங்களுக்கு',
      offer: ['Standard மற்றும் Hot & Normal ஸ்டீல் அமைப்புகள்', 'சாதாரண, சூடான, குளிர்ந்த நீர் டிஸ்பென்சர்கள் — ஸ்டாண்டுடன் அல்லது இல்லாமல்', 'அமைப்பைத் திட்டமிட இட வருகை', 'நிறுவல் & ஊழியர்களுக்கு செயல்விளக்கம்', 'ஃபில்டர் மாற்றம் & சர்வீஸ்'],
      faqs: [
        { q: 'அலுவலகம் அல்லது பள்ளிக்கு எந்த டிஸ்பென்சர்?', a: 'தினமும் எத்தனை பேர் பயன்படுத்துகிறார்கள், சூடான/குளிர்ந்த நீர் தேவையா என்பதைப் பொறுத்தது. எண்ணிக்கையைச் சொல்லுங்கள், மாடலைப் பரிந்துரைப்போம்.' },
        { q: 'நிறுவி சர்வீஸ் செய்வீர்களா?', a: 'ஆம் — ஜம் ஜம் வழங்கும் அமைப்புகளை நிறுவி, செயல்விளக்கம் தந்து, சர்வீஸ் செய்கிறது.' },
      ],
    },
  },
  {
    path: '/water-level-controller-erode',
    keywords: ['water level controller Erode', 'automatic water level controller', 'float switch', 'water tank overflow controller', 'pump automatic on off'],
    label: 'Water Level Controllers in Erode',
    title: 'Automatic Water Level Controller in Erode — Float Switch & Installation | Zam Zam',
    description: 'Automatic water level controllers and float switches in Erode — the pump switches on and off by itself, with dry-run protection. Supply, installation and service by Zam Zam.',
    category: 'level-controller',
    serviceIds: ['level-controller', 'spares'],
    image: '/images/zamzam-level-controller-float.webp',
    imageSm: '/images/zamzam-level-controller-float-sm.webp',
    eyebrow: 'Water level controllers · Erode',
    h1: 'Automatic Water Level Controller in Erode',
    intro: 'Stop tank overflow and dry-running pumps. Zam Zam supplies and installs automatic water level controllers and float switches for overhead tanks and sumps in Erode homes, apartments and businesses.',
    offerTitle: 'Our level controller service',
    offer: ['Zam Zam automatic water level controller with float switch', 'Cable float switches for overhead tanks and sumps', 'Wiring to your existing pump', 'Installation and testing on site', 'Repairs and replacement float switches'],
    faqs: [
      { q: 'What does an automatic water level controller do?', a: 'It switches your pump on when the tank level is low and off when it is full, so you do not have to watch the tank.' },
      { q: 'Does it work with my existing pump?', a: 'Usually, yes. Tell us your pump type and tank set-up and we will confirm before installing.' },
    ],
    ta: {
      label: 'ஈரோட்டில் நீர்மட்ட கண்ட்ரோலர்கள்',
      eyebrow: 'நீர்மட்ட கண்ட்ரோலர்கள் · ஈரோடு',
      h1: 'ஈரோட்டில் தானியங்கி நீர்மட்ட கண்ட்ரோலர்',
      intro: 'டேங்க் நிரம்பி வழிவதையும் பம்ப் டிரை ரன் ஆவதையும் நிறுத்துங்கள். ஈரோட்டில் வீடுகள், அடுக்குமாடிகள், வணிகங்களின் மேல்நிலை டேங்க் மற்றும் சம்ப்களுக்கு தானியங்கி நீர்மட்ட கண்ட்ரோலர்கள், ஃப்ளோட் சுவிட்சுகளை ஜம் ஜம் வழங்கி நிறுவுகிறது.',
      offerTitle: 'எங்கள் கண்ட்ரோலர் சேவை',
      offer: ['ஃப்ளோட் சுவிட்சுடன் ஜம் ஜம் தானியங்கி நீர்மட்ட கண்ட்ரோலர்', 'மேல்நிலை டேங்க் & சம்ப்களுக்கு கேபிள் ஃப்ளோட் சுவிட்சுகள்', 'உங்கள் தற்போதைய பம்புடன் இணைப்பு', 'இடத்திலேயே நிறுவல் & சோதனை', 'பழுது & மாற்று ஃப்ளோட் சுவிட்சுகள்'],
      faqs: [
        { q: 'தானியங்கி நீர்மட்ட கண்ட்ரோலர் என்ன செய்யும்?', a: 'டேங்க் நீர்மட்டம் குறைந்தால் பம்பை ஆன் செய்து, நிரம்பியதும் ஆஃப் செய்யும் — டேங்கைக் கண்காணிக்கத் தேவையில்லை.' },
        { q: 'என் தற்போதைய பம்புடன் வேலை செய்யுமா?', a: 'பொதுவாக ஆம். பம்ப் வகை, டேங்க் அமைப்பைச் சொல்லுங்கள், நிறுவும் முன் உறுதி செய்வோம்.' },
      ],
    },
  },
  {
    path: '/ups-battery-erode',
    keywords: ['UPS battery Erode', 'inverter battery Erode', 'inverter battery replacement', 'UPS battery shop near me'],
    label: 'UPS & Inverter Batteries in Erode',
    title: 'UPS & Inverter Battery in Erode — Sales, Installation & Replacement | Zam Zam',
    description: 'UPS and inverter battery sales, installation and replacement in Erode for homes, shops and offices. Tell us your current set-up and Zam Zam will advise a suitable battery.',
    category: 'solutions',
    serviceIds: ['ups'],
    image: '/images/water-sea-dusk.webp',
    imageSm: '/images/water-sea-dusk-sm.webp',
    eyebrow: 'UPS & inverter batteries · Erode',
    h1: 'UPS & Inverter Battery in Erode',
    intro: 'Alongside water systems, Zam Zam sells, installs and replaces UPS and inverter batteries for homes, shops and offices in Erode. Share your current UPS or inverter details and we will advise a suitable battery.',
    offerTitle: 'Battery sales and service',
    offer: ['Advice on a suitable battery for your UPS or inverter', 'New battery supply and installation', 'Old battery replacement', 'Brands, capacities and prices shared on enquiry'],
    faqs: [
      { q: 'Which battery do I need?', a: 'It depends on your UPS or inverter model and the backup you need. Send us a photo of the label on WhatsApp and we will advise.' },
    ],
    ta: {
      label: 'ஈரோட்டில் UPS & இன்வெர்ட்டர் பேட்டரிகள்',
      eyebrow: 'UPS & இன்வெர்ட்டர் பேட்டரிகள் · ஈரோடு',
      h1: 'ஈரோட்டில் UPS & இன்வெர்ட்டர் பேட்டரி',
      intro: 'நீர் அமைப்புகளுடன், ஈரோட்டில் வீடுகள், கடைகள், அலுவலகங்களுக்கு UPS & இன்வெர்ட்டர் பேட்டரிகளை ஜம் ஜம் விற்பனை செய்து, நிறுவி, மாற்றித் தருகிறது. உங்கள் UPS/இன்வெர்ட்டர் விவரத்தைச் சொல்லுங்கள், பொருத்தமான பேட்டரியைப் பரிந்துரைப்போம்.',
      offerTitle: 'பேட்டரி விற்பனை & சர்வீஸ்',
      offer: ['உங்கள் UPS/இன்வெர்ட்டருக்குப் பொருத்தமான பேட்டரி ஆலோசனை', 'புதிய பேட்டரி வழங்கல் & நிறுவல்', 'பழைய பேட்டரி மாற்றம்', 'பிராண்ட், கொள்ளளவு, விலை விசாரணையில்'],
      faqs: [
        { q: 'எனக்கு எந்த பேட்டரி தேவை?', a: 'உங்கள் UPS/இன்வெர்ட்டர் மாடல் மற்றும் தேவையான பேக்கப்பைப் பொறுத்தது. லேபிளின் புகைப்படத்தை WhatsApp-இல் அனுப்புங்கள், ஆலோசனை தருவோம்.' },
      ],
    },
  },
  {
    path: '/ro-spares-erode',
    keywords: ['RO spare parts Erode', 'RO filter cartridge', 'RO membrane', 'RO booster pump', 'RO spares near me'],
    label: 'RO Spare Parts in Erode',
    title: 'RO Spare Parts in Erode — Filters, Membranes, Pumps & Float Switches | Zam Zam',
    description: 'RO purifier spare parts in Erode — filters, membranes, pumps, adapters, valves and float switches for most RO brands, with fitting by Zam Zam technicians on request.',
    category: undefined,
    serviceIds: ['spares', 'filters', 'repair'],
    image: '/images/water-level-float-switch.webp',
    imageSm: '/images/water-level-float-switch-sm.webp',
    eyebrow: 'Spares available · Erode',
    h1: 'RO Spare Parts in Erode',
    intro: 'Spare parts for RO purifiers, water softeners and water level controllers — available at Zam Zam, Poondurai Road, Erode. Buy the part, or have our technician fit it for you.',
    offerTitle: 'Spares we can help with',
    offer: ['Sediment, carbon and post-carbon filters', 'RO membranes', 'Booster pumps and adapters', 'Solenoid valves, fittings and taps', 'Float switches for level controllers', 'Availability and price confirmed on enquiry'],
    faqs: [
      { q: 'Do you have spares for my purifier brand?', a: 'We keep spares for most RO brands. Send the brand and model, or a photo of the part, on WhatsApp and we will confirm.' },
      { q: 'Can you fit the part for me?', a: 'Yes — our technician can fit the part at your home or workplace.' },
    ],
    ta: {
      label: 'ஈரோட்டில் RO உதிரி பாகங்கள்',
      eyebrow: 'உதிரி பாகங்கள் கிடைக்கும் · ஈரோடு',
      h1: 'ஈரோட்டில் RO உதிரி பாகங்கள்',
      intro: 'RO சுத்திகரிப்பான்கள், வாட்டர் சாஃப்ட்னர்கள், நீர்மட்ட கண்ட்ரோலர்களுக்கான உதிரி பாகங்கள் — ஈரோடு பூந்துறை ரோடு ஜம் ஜம்மில் கிடைக்கும். பாகத்தை வாங்குங்கள், அல்லது எங்கள் டெக்னீஷியன் பொருத்தித் தருவார்.',
      offerTitle: 'நாங்கள் உதவக்கூடிய உதிரி பாகங்கள்',
      offer: ['வண்டல், கார்பன், போஸ்ட்-கார்பன் ஃபில்டர்கள்', 'RO மெம்பிரேன்கள்', 'பூஸ்டர் பம்ப் & அடாப்டர்கள்', 'சோலனாய்டு வால்வுகள், ஃபிட்டிங்குகள், குழாய்கள்', 'கண்ட்ரோலர்களுக்கான ஃப்ளோட் சுவிட்சுகள்', 'இருப்பு & விலை விசாரணையில் உறுதி'],
      faqs: [
        { q: 'என் பிராண்டுக்கு உதிரி பாகம் உண்டா?', a: 'பெரும்பாலான RO பிராண்டுகளுக்கு உதிரி பாகங்கள் உள்ளன. பிராண்ட், மாடல் அல்லது பாகத்தின் புகைப்படத்தை WhatsApp-இல் அனுப்புங்கள், உறுதி செய்வோம்.' },
        { q: 'பாகத்தைப் பொருத்தித் தருவீர்களா?', a: 'ஆம் — உங்கள் வீடு அல்லது பணியிடத்தில் எங்கள் டெக்னீஷியன் பொருத்துவார்.' },
      ],
    },
  },
];

export const ltext = (l: Landing, lang: Lang): LandingText & { label: string } => (lang === 'ta' ? l.ta : l);
export const landingForCategory = (c: CategoryId) => landings.find((l) => l.category === c);
