/* ═══════════════════════════════════════
   NIVINODE — SHARED JAVASCRIPT
   Handles: nav, lang toggle, FAQ, ROI,
   form, WhatsApp float, scroll anim
═══════════════════════════════════════ */

// ─── HINDI TRANSLATIONS ───────────────────────────────────────
const translations = {
  en: {
    // NAV
    'nav-home': 'Home', 'nav-work': 'Work', 'nav-services': 'Services',
    'nav-pricing': 'Pricing', 'nav-about': 'About', 'nav-blog': 'Blog',
    'nav-contact': 'Contact', 'nav-cta': 'Get a Free Demo',
    'nav-cta-mobile': 'WhatsApp Us ↗',

    // HERO
    'hero-eyebrow': 'Now serving clinics across India',
    'hero-h1-1': 'Your patients are',
    'hero-h1-2': 'Googling you',
    'hero-h1-3': 'right now.',
    'hero-sub': 'Are they finding your clinic — or your competitor? ',
    'hero-btn1': 'See Our Work →',
    'hero-btn2': 'Book a Free Call',
    'hero-note': 'No sales pitch. Just a 15-minute demo of what your clinic\'s website could look like.',
    'hero-stat-1-label': 'Specialty Demos',
    'hero-stat-2-label': 'Free preview before pay',
    'hero-stat-3-label': 'Days or less to launch',
    'hero-stat-4-label': 'Refund if not satisfied',

    // TRUST STRIP
    'trust-1': 'Delivered in 10 working days',
    'trust-2': 'SSL + HTTPS on every website',
    'trust-3': 'Ranked on Google local search',
    'trust-4': 'WhatsApp booking on every page',
    'trust-5': 'Healthcare-specific, not generic',

    // PROBLEM
    'problem-label': 'Why most clinics lose patients online',
    'problem-h2': 'Being a great doctor isn\'t enough if patients can\'t find you.',
    'problem-sub': 'India has over 13 lakh registered doctors. Fewer than 1 in 10 has a website that actually works on a mobile phone. The rest are invisible to patients searching for them right now.',
    'prob-1-h': 'You don\'t appear on Google',
    'prob-1-p': 'When someone searches "skin doctor near me" or "dentist in Nagpur", your name should come up first. Without a website, it never will — no matter how good you are.',
    'prob-2-h': 'Patients can\'t reach you after hours',
    'prob-2-p': '70% of appointment decisions happen between 9 PM and midnight. A website with WhatsApp booking works while you sleep, capturing leads your phone misses every night.',
    'prob-3-h': 'Practo shows your patients competitors',
    'prob-3-p': 'Every time a patient searches for you on Practo, they see six of your competitors on the same page. Your own website shows only you — and you own the relationship permanently.',

    // PORTFOLIO
    'portfolio-label': 'Recent Work',
    'portfolio-h2': 'Clinic websites that bring real patients.',
    'portfolio-sub': 'Every website you see below was built for a real Indian clinic and is live on Google today.',
    'portfolio-view-all': 'View all work →',
    'portfolio-link-text': 'View Case Study →',

    // PROCESS
    'process-label': 'The Process',
    'process-h2': 'Your clinic live on Google in 10 working days.',
    'process-sub': 'No technical knowledge required. You share the details. We handle everything else.',
    'step-1-day': 'Day 1', 'step-1-h': 'Discovery Call',
    'step-1-p': '20 minutes understanding your specialty, patients, and goals. No forms, no jargon.',
    'step-2-day': 'Days 2–5', 'step-2-h': 'Design & Build',
    'step-2-p': 'We design a site built for your specialty and city. You send photos and credentials — that\'s it.',
    'step-3-day': 'Days 6–7', 'step-3-h': 'Your Review',
    'step-3-p': 'We send a live preview. You suggest changes. Most doctors request fewer than 3 edits.',
    'step-4-day': 'Days 8–10', 'step-4-h': 'Launch & Google',
    'step-4-p': 'Your site goes live. We submit to Google and set up your Business Profile the same week.',

    // TESTIMONIALS
    'testi-label': 'What Doctors Say',
    
    // TRUST SECTION
    'trust-label': 'Why Doctors Trust Us',
    'trust-h2': 'We prove it with results,<br/>not just words.',
    'trust-view-work': 'View Our Work',
    'trust-process-label': 'How We Work',
    'trust-step1-title': 'WhatsApp Us',
    'trust-step1-desc': 'Send your clinic name and specialty',
    'trust-step2-title': 'Get Your Preview',
    'trust-step2-desc': 'We build a free website in 48 hours',
    'trust-step3-title': 'Go Live',
    'trust-step3-desc': 'Your site ranks on Google in 10 days',
    'trust-review-placeholder': 'Real reviews from doctors we\'ve worked with — coming soon.',
    'trust-preview-cta': 'Get your free preview first',
    'trust-stat1-label': 'Websites<br/>Delivered',
    'trust-stat2-label': 'Days Avg.<br/>Delivery',
    'trust-stat3-label': 'Free Previews<br/>Created',
    'trust-stat4-label': 'Satisfaction<br/>Guarantee',
    
    // PRICING
    'pricing-label': 'Transparent Pricing',
    'pricing-h2': 'No surprises. One clear price.',
    'pricing-sub': 'Pick the package that fits your clinic. Every website is built specifically for your specialty and city.',
    'pricing-see-full': 'See full pricing →',
    'pricing-footer-note': 'All plans include free domain setup, SSL, Google Business Profile configuration.',
    'pkg-1-name': 'Basic Clinic', 'pkg-1-desc': 'Perfect first website. Solo doctors, Tier 2 & Tier 3 cities.',
    'pkg-2-name': 'Standard Clinic', 'pkg-2-desc': 'For specialists who want real patient leads from Google.',
    'pkg-3-name': 'Multi-Doctor', 'pkg-3-desc': 'For multi-specialty clinics and expanding practices.',
    'pkg-badge': 'Most Popular',
    'btn-get-started': 'Get Started',

    // CTA
    'cta-label': 'Ready to grow?',
    'cta-h2': 'See what your clinic\'s website could look like.',
    'cta-p': 'We\'ll build a free preview for your specialty and city. No payment. No commitment. Just a look at what\'s possible.',
    'cta-btn': 'WhatsApp Us Your Clinic Name',
    'cta-note': 'We respond within 2 hours. Most projects start within the same week.',

    // ROI
    'roi-label': 'Return on Investment',
    'roi-h2': 'Calculate your payback.',
    'roi-sub': 'Move the slider to your average consultation fee and see how quickly your website pays for itself.',
    'roi-slider-label': 'My average consultation fee is',

    // FAQ
    'faq-label': 'Common Questions',
    'faq-h2': 'Everything you need to know.',
    'faq-q1': 'How is this different from just being on Practo?',
    'faq-a1': 'Practo shows you alongside 6-8 competitors on every search. Your own website shows only you. More importantly, Practo owns the patient relationship — they can recommend another doctor next visit. Your website gives you permanent ownership of every patient who finds you.',
    'faq-q2': 'Do I need to give you any technical information?',
    'faq-a2': 'Not at all. You only need to share: your qualifications, your services, your clinic photos, and your working hours. We handle all the technical setup — domain, hosting, SSL, Google integration — everything.',
    'faq-q3': 'What if I don\'t have professional photos?',
    'faq-a3': 'No problem. We work with phone photos and know how to make them look great. For doctors who want professional photography, we guide you on what to shoot at your clinic — it takes less than 30 minutes.',
    'faq-q4': 'How do you get my website to rank on Google?',
    'faq-a4': 'Every page is built with your city and area name in the title and headings. We create separate pages for each treatment. We set up your Google Business Profile and submit your sitemap to Google Search Console on launch day.',
    'faq-q5': 'Do I have to pay monthly?',
    'faq-a5': 'The website build is a one-time payment. Monthly plans are optional — they cover maintenance, SEO content, and Google Business management. Without a monthly plan your website still works, but rankings improve faster with consistent content.',
    'faq-q6': 'What if I\'m not satisfied with the design?',
    'faq-a6': 'We include two rounds of revisions in every package. Before we build anything, we share examples and ask what you like and dislike about the style you\'re after. Most doctors request only minor tweaks at the preview stage.',
    'faq-q7': 'Do you work with AYUSH and Homeopathy practitioners?',
    'faq-a7': 'Absolutely. We build websites for Ayurveda, Homeopathy, Unani, Siddha, Naturopathy, and all AYUSH practitioners. The same local SEO principles apply and the results are equally strong.',
    'faq-q8': 'Can I update the website myself after launch?',
    'faq-a8': 'Yes. Every website is built on WordPress so you have full access. We provide a short video tutorial. For most doctors, WhatsApp is easier — just send us a message and we handle the update same day.',

    // CONTACT
    'contact-label': 'Get in Touch',
    'contact-h2': 'Let\'s build your clinic\'s website.',
    'contact-sub': 'Tell us about your clinic and we\'ll show you a free preview — no payment, no commitment.',
    'form-name': 'Your Name', 'form-clinic': 'Clinic Name',
    'form-specialty': 'Specialty', 'form-city': 'City',
    'form-phone': 'Mobile Number', 'form-package': 'Package Interested In',
    'form-message': 'Tell us about your clinic (optional)',
    'form-submit': 'Send Message →',
    'form-success': '✓ Message sent! We\'ll WhatsApp you within 2 hours with next steps.',
    'contact-prefer': 'Prefer a faster reply?',
    'contact-prefer-sub': 'WhatsApp is the fastest way to reach us. Most doctors get a response with a free preview within 2 hours of messaging.',
    'contact-hours-title': 'Response Hours',
    'contact-hours-text': 'Monday – Saturday, 9 AM to 9 PM IST. We respond to every inquiry.',
    'contact-whatsapp': 'WhatsApp Us',
    'contact-email-label': 'Email Us',

    // ABOUT
    'about-label': 'The story behind NiviNode',
    'about-h1': 'Why I built NiviNode.',
    'about-p1': 'I am Abhishek Kumar, an engineer with a background in mechanical systems and AI automation. In 2025, I spent three months researching why so many Indian doctors struggle to grow their practice despite being genuinely skilled at what they do.',
    'about-p2': 'The answer was consistently the same. Patients search online. Doctors are invisible online. The few agencies that build healthcare websites charge lakhs, focus only on metro cities, or deliver generic templates that don\'t rank on Google.',
    'about-p3': 'NiviNode exists to change that. I build clinic websites specifically engineered for the way Indian patients search — mobile-first, WhatsApp-integrated, locally optimised, and delivered in 10 days at a price that makes sense for a solo practice anywhere in India.',
    'about-quote': 'Every clinic deserves to be found.',
    'about-cta': 'Let\'s Build Yours →',
    'about-val-1-label': 'Days average delivery',
    'about-val-1-sub': 'From discovery call to live on Google',
    'about-val-2-label': 'Free preview for every inquiry',
    'about-val-2-sub': 'See your website before you pay a rupee',
    'about-val-3-label': 'Healthcare-specific',
    'about-val-3-sub': 'We build only for clinics and doctors',

    // FOOTER
    'footer-tagline': 'Connect. Automate. Scale.',
    'footer-desc': 'Built in India for Indian doctors. Helping clinics grow through technology.',
    'footer-col1': 'Services', 'footer-col2': 'Company', 'footer-col3': 'Get in Touch',
    'footer-copy': '© 2025 NiviNode. All rights reserved.',
    'footer-love': 'Designed for Indian doctors',
  },

  hi: {
    // NAV
    'nav-home': 'होम', 'nav-work': 'काम', 'nav-services': 'सेवाएं',
    'nav-pricing': 'मूल्य', 'nav-about': 'परिचय', 'nav-blog': 'ब्लॉग',
    'nav-contact': 'संपर्क', 'nav-cta': 'फ्री डेमो लें',
    'nav-cta-mobile': 'WhatsApp करें ↗',

    // HERO
    'hero-eyebrow': 'अभी पूरे भारत में क्लीनिक को सेवा दे रहे हैं',
    'hero-h1-1': 'आपके मरीज़ अभी',
    'hero-h1-2': 'Google पर आपको',
    'hero-h1-3': 'ढूंढ रहे हैं।',
    'hero-sub': 'क्या वे आपकी क्लीनिक ढूंढ पा रहे हैं — या आपके competitor को? ',
    'hero-btn1': 'हमारा काम देखें →',
    'hero-btn2': 'फ्री कॉल बुक करें',
    'hero-note': 'कोई sales pitch नहीं। बस 15 मिनट में देखें आपकी क्लीनिक की website कैसी होगी।',
    'hero-stat-1-label': 'विशेषज्ञ डेमो',
    'hero-stat-2-label': 'भुगतान से पहले फ्री प्रीव्यू',
    'hero-stat-3-label': '10 दिन या कम में launch',
    'hero-stat-4-label': 'असंतुष्ट होने पर पूर्ण रिफंड',

    // TRUST STRIP
    'trust-1': '10 कार्यदिवस में डिलीवरी',
    'trust-2': 'हर वेबसाइट पर SSL + HTTPS',
    'trust-3': 'Google local search पर रैंक',
    'trust-4': 'हर पेज पर WhatsApp बुकिंग',
    'trust-5': 'सिर्फ healthcare के लिए, generic नहीं',

    // PROBLEM
    'problem-label': 'क्यों ज़्यादातर क्लीनिक online मरीज़ खो देती हैं',
    'problem-h2': 'एक अच्छा डॉक्टर होना काफी नहीं, अगर मरीज़ आपको ढूंढ ही न पाएं।',
    'problem-sub': 'भारत में 13 लाख से ज़्यादा registered डॉक्टर हैं। इनमें से 10 में से 1 से कम के पास ऐसी website है जो mobile पर सही काम करती हो। बाकी सभी उन मरीज़ों के लिए अदृश्य हैं जो अभी उन्हें ढूंढ रहे हैं।',
    'prob-1-h': 'आप Google पर दिखते ही नहीं',
    'prob-1-p': 'जब कोई "skin doctor near me" या "dentist in Nagpur" search करता है, तो आपका नाम सबसे पहले आना चाहिए। Website के बिना यह कभी नहीं होगा — चाहे आप कितने भी अच्छे डॉक्टर हों।',
    'prob-2-h': 'मरीज़ clinic बंद होने के बाद नहीं पहुंच सकते',
    'prob-2-p': '70% appointment decisions रात 9 बजे से midnight के बीच होते हैं। WhatsApp booking वाली website आपके सोते वक्त भी काम करती है — हर रात जो leads आपका phone miss करता है, वो capture होती हैं।',
    'prob-3-h': 'Practo आपके मरीज़ों को competitors दिखाता है',
    'prob-3-p': 'जब भी कोई मरीज़ Practo पर आपको search करता है, उसे उसी page पर आपके 6 competitors दिखते हैं। आपकी अपनी website पर सिर्फ आप दिखते हैं — और वो relationship हमेशा के लिए आपकी है।',

    // PORTFOLIO
    'portfolio-label': 'हाल का काम',
    'portfolio-h2': 'ऐसी क्लीनिक websites जो real मरीज़ लाती हैं।',
    'portfolio-sub': 'नीचे दिखाई गई हर website एक real Indian clinic के लिए बनाई गई है और आज Google पर live है।',
    'portfolio-view-all': 'सभी काम देखें →',
    'portfolio-link-text': 'Case Study देखें →',

    // PROCESS
    'process-label': 'हमारी प्रक्रिया',
    'process-h2': '10 कार्यदिवस में आपकी क्लीनिक Google पर live।',
    'process-sub': 'कोई technical जानकारी ज़रूरी नहीं। आप details share करें — बाकी सब हम संभालते हैं।',
    'step-1-day': 'दिन 1', 'step-1-h': 'Discovery Call',
    'step-1-p': 'आपकी specialty, मरीज़ और goals समझने में 20 मिनट। कोई form नहीं, कोई jargon नहीं।',
    'step-2-day': 'दिन 2-5', 'step-2-h': 'Design & Build',
    'step-2-p': 'हम आपकी specialty और शहर के हिसाब से site design करते हैं। आप बस photos और credentials भेजें।',
    'step-3-day': 'दिन 6-7', 'step-3-h': 'आपकी समीक्षा',
    'step-3-p': 'हम एक live preview भेजते हैं। आप changes बताएं। ज़्यादातर डॉक्टर 3 से कम बदलाव मांगते हैं।',
    'step-4-day': 'दिन 8-10', 'step-4-h': 'Launch & Google',
    'step-4-p': 'आपकी site live होती है। हम Google पर submit करते हैं और उसी हफ्ते Business Profile setup करते हैं।',

    // TESTIMONIALS
    'testi-label': 'डॉक्टर हम पर भरोसा क्यों करते हैं',
    
    // TRUST SECTION
    'trust-label': 'डॉक्टर हम पर भरोसा क्यों करते हैं',
    'trust-h2': 'Results से साबित, words से नहीं।',
    'trust-view-work': 'हमारा काम देखें →',
    'trust-process-label': 'हम कैसे काम करते हैं',
    'trust-step1-title': 'WhatsApp करें',
    'trust-step1-desc': 'अपनी clinic का नाम और specialty बताएं',
    'trust-step2-title': 'Preview पाएं',
    'trust-step2-desc': '48 hours में free website बनाते हैं',
    'trust-step3-title': 'Live करें',
    'trust-step3-desc': '10 दिन में site Google पर rank करती है',
    'trust-review-placeholder': 'हमारे साथ काम करने वाले doctors के real reviews — जल्द आ रहे हैं।',
    'trust-preview-cta': 'पहले अपना free Preview पाएं →',
    'trust-stat1-label': 'Websites<br/>Delivered',
    'trust-stat2-label': 'Days Avg.<br/>Delivery',
    'trust-stat3-label': 'Free Previews<br/>Created',
    'trust-stat4-label': 'Satisfaction<br/>Guarantee',
    
    // PRICING
    'pricing-label': 'पारदर्शी मूल्य निर्धारण',
    'pricing-h2': 'कोई surprise नहीं। एक clear price।',
    'pricing-sub': 'वो package चुनें जो आपकी clinic के लिए सही हो। हर website आपकी specialty और शहर के लिए specially बनाई जाती है।',
    'pricing-see-full': 'पूरी pricing देखें →',
    'pricing-footer-note': 'सभी plans में free domain setup, SSL, Google Business Profile configuration शामिल है।',
    'pkg-1-name': 'बेसिक क्लीनिक', 'pkg-1-desc': 'पहली website के लिए perfect। Solo डॉक्टर, Tier 2 और Tier 3 शहर।',
    'pkg-2-name': 'स्टैंडर्ड क्लीनिक', 'pkg-2-desc': 'Specialists के लिए जो Google से real मरीज़ चाहते हैं।',
    'pkg-3-name': 'मल्टी-डॉक्टर', 'pkg-3-desc': 'Multi-specialty clinics और बढ़ती practices के लिए।',
    'pkg-badge': 'सबसे लोकप्रिय',
    'btn-get-started': 'शुरू करें',

    // CTA
    'cta-label': 'बढ़ने के लिए तैयार हैं?',
    'cta-h2': 'देखें आपकी क्लीनिक की website कैसी दिख सकती है।',
    'cta-p': 'हम आपकी specialty और शहर के लिए एक free preview बनाएंगे। कोई payment नहीं। कोई commitment नहीं। बस एक झलक।',
    'cta-btn': 'अपनी क्लीनिक का नाम WhatsApp करें',
    'cta-note': 'हम 2 घंटे के अंदर जवाब देते हैं। ज़्यादातर projects उसी हफ्ते शुरू होते हैं।',

    // ROI
    'roi-label': 'निवेश पर वापसी',
    'roi-h2': 'अपना ROI calculate करें।',
    'roi-sub': 'Slider को अपनी औसत consultation fee पर ले जाएं और देखें कितनी जल्दी आपकी website का पैसा वापस आता है।',
    'roi-slider-label': 'मेरी औसत consultation fee है',

    // FAQ
    'faq-label': 'सामान्य प्रश्न',
    'faq-h2': 'जो भी जानना ज़रूरी है।',
    'faq-q1': 'यह Practo पर होने से अलग कैसे है?',
    'faq-a1': 'Practo हर search में आपको 6-8 competitors के साथ दिखाता है। आपकी अपनी website पर सिर्फ आप दिखते हैं। और सबसे ज़रूरी — Practo मरीज़ relationship का मालिक है, आप नहीं। आपकी website हर मरीज़ पर permanent ownership देती है।',
    'faq-q2': 'क्या मुझे कोई technical जानकारी देनी होगी?',
    'faq-a2': 'बिलकुल नहीं। आपको बस share करना है: आपकी qualifications, services, clinic photos, और working hours। Domain, hosting, SSL, Google integration — सब हम handle करते हैं।',
    'faq-q3': 'क्या होगा अगर मेरे पास professional photos नहीं हैं?',
    'faq-a3': 'कोई बात नहीं। हम phone photos के साथ काम करते हैं और उन्हें website पर professional बनाना जानते हैं। जो doctors professional photography चाहते हैं, हम 30 मिनट में guide करते हैं।',
    'faq-q4': 'आप मेरी website को Google पर कैसे rank कराते हैं?',
    'faq-a4': 'हर page में आपके शहर और area का नाम title और headings में होता है। हर treatment के लिए अलग page बनाते हैं। Launch के दिन ही Google Business Profile set up और sitemap submit करते हैं।',
    'faq-q5': 'क्या मुझे monthly pay करना होगा?',
    'faq-a5': 'Website build एक one-time payment है। Monthly plans optional हैं — इनमें maintenance, SEO content और Google Business management शामिल है। Monthly plan के बिना भी website काम करती है।',
    'faq-q6': 'अगर मुझे design पसंद नहीं आई तो?',
    'faq-a6': 'हर package में दो rounds of revisions शामिल हैं। Build से पहले हम examples share करते हैं और आपकी पसंद-नापसंद पूछते हैं। Preview stage पर ज़्यादातर doctors को बस minor changes चाहिए।',
    'faq-q7': 'क्या आप AYUSH और Homeopathy practitioners के लिए भी काम करते हैं?',
    'faq-a7': 'बिलकुल। हम Ayurveda, Homeopathy, Unani, Siddha, Naturopathy और सभी AYUSH practitioners के लिए websites बनाते हैं। Local SEO के नतीजे इनमें भी उतने ही अच्छे हैं।',
    'faq-q8': 'क्या launch के बाद मैं खुद website update कर सकता हूं?',
    'faq-a8': 'हां। हर website WordPress पर बनाई जाती है। हम एक short video tutorial भी देते हैं। ज़्यादातर डॉक्टरों के लिए WhatsApp आसान है — बस message करें, हम उसी दिन update करते हैं।',

    // CONTACT
    'contact-label': 'संपर्क करें',
    'contact-h2': 'चलिए आपकी क्लीनिक की website बनाते हैं।',
    'contact-sub': 'अपनी clinic के बारे में बताएं और हम एक free preview दिखाएंगे — कोई payment नहीं, कोई commitment नहीं।',
    'form-name': 'आपका नाम', 'form-clinic': 'क्लीनिक का नाम',
    'form-specialty': 'Specialty', 'form-city': 'शहर',
    'form-phone': 'मोबाइल नंबर', 'form-package': 'कौन सा Package चाहिए',
    'form-message': 'अपनी clinic के बारे में बताएं (optional)',
    'form-submit': 'Message भेजें →',
    'form-success': '✓ Message भेज दिया गया! हम 2 घंटे में WhatsApp पर next steps के साथ जवाब देंगे।',
    'contact-prefer': 'जल्दी जवाब चाहिए?',
    'contact-prefer-sub': 'WhatsApp सबसे तेज़ तरीका है। ज़्यादातर डॉक्टरों को 2 घंटे में free preview के साथ जवाब मिलता है।',
    'contact-hours-title': 'Response Hours',
    'contact-hours-text': 'सोमवार – शनिवार, सुबह 9 बजे से रात 9 बजे IST। हर inquiry का जवाब दिया जाता है।',
    'contact-whatsapp': 'WhatsApp करें',
    'contact-email-label': 'Email करें',

    // ABOUT
    'about-label': 'NiviNode की कहानी',
    'about-h1': 'मैंने NiviNode क्यों बनाया।',
    'about-p1': 'मैं अभिषेक कुमार हूं, mechanical systems और AI automation में engineering background के साथ। 2025 में मैंने तीन महीने research किया कि इतने skilled होने के बावजूद भारतीय डॉक्टर अपनी practice क्यों नहीं बढ़ा पाते।',
    'about-p2': 'जवाब हर बार एक ही था। मरीज़ online search करते हैं। डॉक्टर online invisible हैं। जो agencies healthcare websites बनाती हैं वो लाखों charge करती हैं, सिर्फ metro cities में काम करती हैं, या generic templates देती हैं जो Google पर rank ही नहीं करतीं।',
    'about-p3': 'NiviNode इसे बदलने के लिए है। मैं ऐसी clinic websites बनाता हूं जो Indian मरीज़ों के search करने के तरीके के हिसाब से बनी हैं — mobile-first, WhatsApp-integrated, locally optimised, और 10 दिन में deliver — एक ऐसे price पर जो Nagpur, Jaipur या Bhubaneswar में solo practice के लिए भी sensible हो।',
    'about-quote': 'हर क्लीनिक को ढूंढा जाने का हक है।',
    'about-cta': 'आपकी website बनाएं →',
    'about-val-1-label': 'दिन में औसत डिलीवरी',
    'about-val-1-sub': 'Discovery call से Google पर live तक',
    'about-val-2-label': 'हर inquiry पर free preview',
    'about-val-2-sub': 'पैसे देने से पहले अपनी website देखें',
    'about-val-3-label': 'सिर्फ Healthcare के लिए',
    'about-val-3-sub': 'हम सिर्फ clinics और doctors के लिए बनाते हैं',

    // FOOTER
    'footer-tagline': 'जोड़ें। Automate करें। बढ़ें।',
    'footer-desc': 'भारतीय डॉक्टरों के लिए भारत में बनाया गया। Technology से clinics को grow करने में मदद।',
    'footer-col1': 'सेवाएं', 'footer-col2': 'कंपनी', 'footer-col3': 'संपर्क करें',
    'footer-copy': '© 2025 NiviNode. सर्वाधिकार सुरक्षित।',
    'footer-love': 'भारतीय डॉक्टरों के लिए बनाया गया',

    // SERVICES PAGE
    'services-label': 'हम क्या बनाते हैं',
    'services-h2': 'हर सेवा जो आपकी clinic को online चाहिए।',
    'services-sub': 'पहली website से लेकर fully automated patient acquisition system तक — specifically Indian healthcare के लिए बनाया गया।',
    'service-1-title': 'Clinic Website Design',
    'service-1-desc': 'एक professional, Google-optimised website जो आपकी medical specialty और शहर के लिए बनी है — generic template नहीं।',
    'service-1-f1': 'Mobile-first, 4G पर 3 सेकंड में load होती है',
    'service-1-f2': 'हर page पर WhatsApp booking button',
    'service-1-f3': 'Doctor profile, credentials और NMC number',
    'service-1-f4': 'हर treatment के लिए separate landing page',
    'service-1-f5': 'Patient consent के साथ Before / After gallery',
    'service-1-f6': 'Google People Also Ask को target करने वाला FAQ page',
    'service-1-f7': 'SSL certificate और HTTPS security',
    'service-1-f8': 'Local SEO: हर page title में शहर + area',
    'service-2-title': 'Google Business Profile Setup',
    'service-2-desc': 'आपकी Google Business Profile वो पहली चीज़ है जो मरीज़ देखते हैं — website देखने से पहले। हम claim, verify और fully optimise करते हैं।',
    'service-2-f1': 'आपकी Google Business listing claim और verify करें',
    'service-2-f2': 'Clinic photos, services और hours upload करें',
    'service-2-f3': 'WhatsApp और appointment booking link configure करें',
    'service-2-f4': 'Practo, JustDial, website पर NAP consistency',
    'service-2-f5': 'Pre-written responses वाला Q&A section',
    'service-2-f6': 'Review generation setup',
    'service-3-title': 'Monthly SEO Retainer',
    'service-3-desc': 'Consistent SEO work से हर month आपकी website की Google ranking improve होती है। हम सब handle करते हैं ताकि आप अपने patients पर focus कर सकें।',
    'service-3-f1': 'हर month 1–3 SEO blog articles',
    'service-3-f2': 'Google Business management और updates',
    'service-3-f3': 'Monthly keyword ranking report',
    'service-3-f4': 'WhatsApp automation से review generation',
    'service-3-f5': 'हर month नया treatment landing page',
    'service-3-f6': 'Technical SEO monitoring और fixes',
    'service-4-title': 'Specialty SEO Sub-Pages',
    'service-4-desc': 'आपके शहर में exact Google searches को target करने वाले individual pages। "Skin doctor in Bhopal" को अपना page चाहिए — हम वही बनाते हैं।',
    'service-4-f1': 'आपके शहर के लिए Dentist website page',
    'service-4-f2': 'आपके शहर के लिए Dermatologist website page',
    'service-4-f3': 'Physiotherapy, IVF, ENT और आगे',
    'service-4-f4': 'हर page पर unique metadata और content',
    'service-4-f5': 'Specialty per structured data markup',
    'service-4-f6': 'Domain authority के लिए internal linking',
    'ai-badge': 'Coming Soon — AI Automation',
    'ai-title': 'AI-Powered Clinic Automation',
    'ai-desc': 'WhatsApp appointment booking, patient follow-ups, और review generation को AI से automate करें। आपकी clinic autopilot पर चले — 2 AM पर भी।',
    'ai-waitlist-placeholder': 'your@email.com',
    'ai-waitlist-btn': 'Join Waitlist',
    'ai-msg': '✓ आप list पर हैं! Launch होने पर हम संपर्क करेंगे।',
    'ai-f1': 'WhatsApp AI Receptionist',
    'ai-f2': 'Appointment Auto-Booking',
    'ai-f3': 'Review Generation Flow',
    'ai-f4': 'Patient Re-engagement',

    // WORK PAGE
    'work-label': 'पोर्टफोलियो',
    'work-h2': 'काम जिस पर हम गर्व करते हैं।',
    'work-sub': 'नीचे की हर clinic Google पर rank है और अपनी website से नए patient inquiries पा रही है।',
    'filter-all': 'सभी',
    'filter-dermatology': 'Dermatology',
    'filter-dental': 'Dental',
    'filter-physiotherapy': 'Physiotherapy',
    'filter-general': 'General Physician',
    'filter-ivf': 'IVF & Fertility',
    'case-days-delivered': 'दिन में delivered',
    'case-google-rank': 'Google rank',
    'case-inquiries': 'Inquiries',

    // PRICING PAGE
    'pricing-hero-title': 'हर clinic size के लिए transparent pricing।',
    'pricing-hero-sub': 'एक clear investment। सालों तक patient leads।',
    'pricing-why-title': 'हर Indian doctor को ऐसी website चाहिए जो काम करे।',
    'pricing-why-1-title': 'अपने patients के मालिक बनें',
    'pricing-why-1-desc': 'Practo patient relationships की मालिक है। आपकी website उन्हें आपको वापस देती है।',
    'pricing-why-2-title': 'अपने शहर में Google पर rank करें',
    'pricing-why-2-desc': 'जब patient "ENT doctor in Bhopal" search करता है, आपकी website दिखती है। आपकी Practo listing competitors दिखाती है।',
    'pricing-why-3-title': 'एक investment, permanent returns',
    'pricing-why-3-desc': 'आपकी website सालों तक 24 घंटे काम करती है। आपका Practo subscription हर साल expire होता है और zero पर वापस जाता है।',

    // ABOUT PAGE - WHY NIVINODE SECTION
    'about-why-label': 'हम क्यों अलग हैं',
    'about-why-h2': 'भारत के लिए बनाया गया। बाहर से adapt नहीं किया।',
    'about-why-sub': 'Clinic websites बनाने के हर decision में Indian patient और Indian doctor को ध्यान में रखा गया है।',
    'about-why-1-title': 'WhatsApp-first design',
    'about-why-1-desc': 'Indian patients call और WhatsApp करते हैं — form नहीं भरते। हर website पर हर page पर floating WhatsApp button है। Leads आपके phone पर आती है, भुला दिए गए inbox में नहीं।',
    'about-why-2-title': 'Hyperlocal SEO',
    'about-why-2-desc': 'मरीज़ area से search करते हैं, सिर्फ city से नहीं। "Skin doctor in Lajpat Nagar" अलग search है "dermatologist in Delhi" से। हम exact locality target करते हैं।',
    'about-why-3-title': 'Tier 2 city pricing',
    'about-why-3-desc': 'Delhi agencies metro prices charge करते हैं Nagpur और Jaipur के doctors से। हम उस market के हिसाब से price करते हैं। Tier 2 city का doctor same quality website पाता है।',
    'about-why-4-title': 'Mobile-first development',
    'about-why-4-desc': 'India में 90%+ internet users mobile पर हैं। हर website पहले mobile के लिए बनती है — desktop के लिए नहीं।',
    'about-why-5-title': 'डिज़ाइन से विश्वास',
    'about-why-5-desc': 'Indian मरीज़ trust signals के आधार पर healthcare decisions लेते हैं — NMC registration number, degree display, real patient testimonials, before/after photos। हर element जो trust बनाता है, हर website में built-in है।',
    'about-why-6-title': 'AI की ओर विस्तार',
    'about-why-6-desc': 'NiviNode clinics के लिए AI automation tools बना रहा है — WhatsApp appointment booking, patient re-engagement, और review generation। जो doctors हमारी website trust करते हैं, वे पहले इन tools का access पाएंगे।',
    'about-badge-text': 'Clinics served',

    // DERMATOLOGIST PAGE
    'derm-problem-label': 'डर्मेटोलॉजी मरीज़ की online journey',
    'derm-problem-h2': 'आपके मरीज़ बुक करने से पहले<br/>treatments online research करते हैं।',
    'derm-problem-sub': 'Cosmetic dermatology के मरीज़ बहुत research-driven होते हैं। वे treatments compare करते हैं, reviews पढ़ते हैं, और before/after results online देखते हैं — फिर phone उठाते हैं। अगर आप visible नहीं हैं, तो आप race में नहीं हैं।',
    'derm-features-label': 'Dermatology-specific features',
    'derm-features-h2': 'Skin specialists के लिए बनाया गया।',
    'derm-features-sub': 'हर element उस तरह design है जैसे cosmetic और clinical dermatology patients search करते हैं, evaluate करते हैं, और decide करते हैं।',
    'derm-cta-h2': 'आपकी practice के लिए<br/>free skin clinic website preview।',
    'derm-cta-p': 'WhatsApp करें अपने clinic name और city के साथ। हम आपकी dermatology website का free preview भेजेंगे — आपकी treatments और location के लिए बनाई गई।',
    'derm-cta-btn': 'Free Dermatology Website Preview के लिए WhatsApp करें',
    'derm-cta-note': '₹15,000 से शुरू · Before/After gallery शामिल · 10 दिन में deliver',

    // BLOG PAGE
    'blog-h2': 'Latest insights for growing your clinic.',
    'blog-sub': 'Tips, strategies, और case studies — specifically Indian doctors के लिए।',
    'blog-featured-label': 'Featured',
    'blog-read-more': 'पढ़ें →',

    // CONTACT PAGE
    'contact-h2': 'चलिए आपकी क्लीनिक की website बनाते हैं।',
    'contact-sub': 'अपनी clinic के बारे में बताएं और हम एक free preview दिखाएंगे — कोई payment नहीं, कोई commitment नहीं।',
    'form-name': 'आपका नाम', 'form-clinic': 'क्लीनिक का नाम',
    'form-specialty': 'Specialty', 'form-city': 'शहर',
    'form-phone': 'मोबाइल नंबर', 'form-package': 'कौन सा Package चाहिए',
    'form-message': 'अपनी clinic के बारे में बताएं (optional)',
    'form-submit': 'Message भेजें →',
    'form-success': '✓ Message भेज दिया गया! हम 2 घंटे में WhatsApp पर next steps के साथ जवाब देंगे।',
    'contact-prefer': 'जल्दी जवाब चाहिए?',
    'contact-prefer-sub': 'WhatsApp सबसे तेज़ तरीका है। ज़्यादातर डॉक्टरों को 2 घंटे में free preview के साथ जवाब मिलता है।',
    'contact-hours-title': 'Response Hours',
    'contact-hours-text': 'सोमवार – शनिवार, सुबह 9 बजे से रात 9 बजे IST। हर inquiry का जवाब दिया जाता है।',
    'contact-whatsapp': 'WhatsApp करें',
    'contact-email-label': 'Email करें',
  }
};

// ─── LANGUAGE SYSTEM ──────────────────────────────────────────
let currentLang = localStorage.getItem('nivinode-lang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('nivinode-lang', lang);
  const t = translations[lang];
  if (!t) { return; }

  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    // Save original text on first run so we can restore it
    if (!el.dataset.i18nOriginal) {
      el.dataset.i18nOriginal = el.innerHTML;
    }
    // Use translation if available, otherwise restore original English
    if (t[key]) {
      el.innerHTML = t[key];
    } else if (lang === 'en' && el.dataset.i18nOriginal) {
      el.innerHTML = el.dataset.i18nOriginal;
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (!el.dataset.i18nPlaceholderOriginal) {
      el.dataset.i18nPlaceholderOriginal = el.placeholder;
    }
    if (t[key]) {
      el.placeholder = t[key];
    } else if (lang === 'en' && el.dataset.i18nPlaceholderOriginal) {
      el.placeholder = el.dataset.i18nPlaceholderOriginal;
    }
  });
}

// --- LANGUAGE TOGGLE LOGIC ---
function setLang(lang) {
  // 1. Toggle the visual 'active' state on the pill buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // 2. Add/remove the 'hindi' class on the body for font switching
  document.body.classList.toggle('hindi', lang === 'hi');

  // 3. Update the HTML lang attribute for Google SEO
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';

  // 4. Apply the actual text translation
  applyLanguage(lang);
}

// ─── NAV SCROLL ──────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
  const wa = document.getElementById('wa-float');
  if (wa) wa.classList.toggle('visible', window.scrollY > 300);
});

// ─── MOBILE MENU ─────────────────────────────────────────────
// NOTE: on load, #mobileMenu gets inline style="display:none" (see INIT),
// which overrides any stylesheet rule like .mobile-menu.show{display:block}.
// So all open/close paths must control "display" via the inline style too.
function toggleMobile() {
  const m = document.getElementById('mobileMenu');
  const h = document.querySelector('.hamburger');
  if (!m) return;
  const isOpen = m.style.display === 'block' || m.classList.contains('show');
  m.classList.toggle('show', !isOpen);
  m.style.display = isOpen ? 'none' : 'block';
  if (h) {
    h.classList.toggle('open', !isOpen);
    h.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
  }
}

function closeMobileMenu() {
  const m = document.getElementById('mobileMenu');
  const h = document.querySelector('.hamburger');
  if (m) {
    m.classList.remove('show');
    m.style.display = 'none';
  }
  if (h) {
    h.classList.remove('open');
    h.setAttribute('aria-expanded', 'false');
  }
}

document.addEventListener('click', function(e) {
  const m = document.getElementById('mobileMenu');
  const h = document.querySelector('.hamburger');
  if (m && (m.style.display === 'block' || m.classList.contains('show')) && !m.contains(e.target) && h && !h.contains(e.target)) {
    m.classList.remove('show');
    m.style.display = 'none';
    if (h) {
      h.classList.remove('open');
      h.setAttribute('aria-expanded', 'false');
    }
  }
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
});

// ─── ACTIVE NAV LINK ─────────────────────────────────────────
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
  });
}

// ─── FAQ ACCORDION ───────────────────────────────────────────
function toggleFaq(el) {
  const item = el.parentElement;
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(i => {
    i.classList.remove('open');
    const btn = i.querySelector('.faq-q');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  });
  if (!wasOpen) {
    item.classList.add('open');
    el.setAttribute('aria-expanded', 'true');
  } else {
    el.setAttribute('aria-expanded', 'false');
  }
}

// ─── SCROLL ANIMATIONS ───────────────────────────────────────
function observeElements() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.fade-up:not(.visible)').forEach((el, i) => {
    el.style.transitionDelay = (i % 6) * 60 + 'ms';
    obs.observe(el);
  });

  document.querySelectorAll('.stagger-item:not(.visible)').forEach((el, i) => {
    el.style.transitionDelay = (i % 8) * 50 + 'ms';
    obs.observe(el);
  });
}

// ─── WORK FILTER ─────────────────────────────────────────────
function filterWork(btn, cat) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.case-card').forEach(card => {
    card.style.display = (cat === 'all' || card.dataset.category === cat) ? 'block' : 'none';
  });
}

// ─── ROI CALCULATOR ──────────────────────────────────────────
function updateRoi() {
  const slider = document.getElementById('roiSlider');
  const feeDisplay = document.getElementById('roiFeeDisplay');
  const resultText = document.getElementById('roiResultText');
  if (!slider) return;
  const fee = parseInt(slider.value);
  if (feeDisplay) feeDisplay.textContent = '₹' + fee.toLocaleString('en-IN');
  const basicPatients = Math.ceil(9999 / fee);
  const weeks = Math.ceil(basicPatients / 8);
  if (resultText) {
    const lang = currentLang;
    if (lang === 'hi') {
      resultText.innerHTML = `<strong>₹${fee.toLocaleString('en-IN')}</strong> प्रति consultation पर, आपकी Basic website (₹9,999) सिर्फ <strong>${basicPatients} नए मरीज़ों</strong> के बाद अपना खर्च निकाल लेती है — यानी Google से लगभग <strong>${weeks} हफ्ते</strong> की leads।`;
    } else {
      resultText.innerHTML = `At <strong>₹${fee.toLocaleString('en-IN')}</strong> per consultation, your Basic website (₹9,999) pays for itself after just <strong>${basicPatients} new patients</strong> — approximately <strong>${weeks} week${weeks === 1 ? '' : 's'}</strong> of patient leads from Google.`;
    }
  }
}

// ─── CONTACT FORM ────────────────────────────────────────────
async function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('.form-submit');
  const origText = btn.textContent;
  btn.textContent = currentLang === 'hi' ? 'भेज रहे हैं...' : 'Sending...';
  btn.disabled = true;

  // Remove any previous error messages
  const prevError = form.querySelector('.form-error');
  if (prevError) prevError.remove();

  const formData = new FormData(form);
  try {
    const res = await fetch('/api/contact', { method: 'POST', body: formData });
    const data = await res.json();
    if (data.success) {
      form.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) success.style.display = 'block';
    } else { throw new Error('Failed'); }
  } catch {
    // Show visible error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.style.cssText = 'background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:14px 18px;margin-top:16px;color:#991b1b;font-size:14px;line-height:1.6';
    errorDiv.innerHTML = currentLang === 'hi'
      ? 'कुछ गलत हो गया। कृपया <a href="https://wa.me/918796410163" target="_blank" style="color:var(--green);font-weight:600">WhatsApp पर संपर्क करें</a> या बाद में फिर से कोशिश करें।'
      : 'Something went wrong. Please <a href="https://wa.me/918796410163" target="_blank" style="color:var(--green);font-weight:600">contact us on WhatsApp</a> or try again later.';
    form.appendChild(errorDiv);
    btn.textContent = origText;
    btn.disabled = false;
  }
}

// ─── WAITLIST ────────────────────────────────────────────────
function joinWaitlist() {
  const email = document.getElementById('waitlist-email');
  const msg = document.getElementById('waitlist-msg');
  const btn = document.querySelector('[onclick="joinWaitlist()"]');
  if (!email || !email.value.includes('@')) return;
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = currentLang === 'hi' ? 'जोड़ रहे हैं...' : 'Adding...';
    btn.disabled = true;
    const whatsappMsg = `Hi NiviNode, I want to join the AI automation waitlist.\n\nEmail: ${email.value}`;
    window.open(`https://wa.me/918796410163?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
    setTimeout(() => {
      btn.textContent = orig;
      btn.disabled = false;
      if (msg) msg.style.display = 'block';
      email.value = '';
    }, 1000);
  } else {
    if (msg) msg.style.display = 'block';
    email.value = '';
  }
}

// ─── NEWSLETTER ──────────────────────────────────────────────
function subscribeNewsletter() {
  const input = document.getElementById('newsletter-email');
  const btn = document.querySelector('[onclick="subscribeNewsletter()"]');
  const msg = document.getElementById('newsletter-msg');
  if (!input || !input.value.includes('@')) return;
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = currentLang === 'hi' ? 'भेज रहे हैं...' : 'Subscribing...';
    btn.disabled = true;
    const whatsappMsg = `Hi NiviNode, I want to subscribe to your newsletter.\n\nEmail: ${input.value}`;
    window.open(`https://wa.me/918796410163?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
    setTimeout(() => {
      btn.textContent = orig;
      btn.disabled = false;
      if (msg) { msg.style.display = 'block'; msg.textContent = currentLang === 'hi' ? '✓ आप subscribed हैं।' : '✓ You\'re subscribed.'; }
      input.value = '';
    }, 1200);
  }
}

// ─── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Ensure mobile menu is hidden on page load
  const m = document.getElementById('mobileMenu');
  if (m) m.style.display = 'none';
  setActiveNav();
  observeElements();
  applyLanguage(currentLang);
  setLang(currentLang);

  // Pre-fill package dropdown from URL parameter
  const urlParams = new URLSearchParams(window.location.search);
  const pkg = urlParams.get('package');
  if (pkg) {
    const select = document.querySelector('select[name="package"]');
    if (select) {
      const options = select.options;
      for (let i = 0; i < options.length; i++) {
        if (options[i].value.toLowerCase().includes(pkg.toLowerCase()) ||
            options[i].text.toLowerCase().includes(pkg.toLowerCase())) {
          select.selectedIndex = i;
          break;
        }
      }
    }
  }

  // Show success message if redirected with success param
  if (urlParams.get('success') === 'true') {
    const success = document.getElementById('formSuccess');
    const form = document.getElementById('contactForm');
    if (success) success.style.display = 'block';
    if (form) form.style.display = 'none';
  }
});

// Force hamburger visibility on mobile on resize
window.addEventListener('resize', () => {
  const hamburger = document.querySelector('.hamburger');
  if (hamburger && window.innerWidth <= 640) {
    hamburger.style.display = 'flex';
  }
});
