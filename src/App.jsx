import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Check, Facebook, Leaf, Menu, MoveUpRight, Sprout, Trees, Droplets, Scissors, Sun, X, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = ''; // Add the business WhatsApp number with country code, digits only (example format: 9715XXXXXXXX).

const copy = {
  en: {
    announcement: 'Thoughtful outdoor care. Beautifully done.', talk: "Let's talk", home: 'Home', about: 'About', services: 'Services', work: 'Our work', contact: 'Get in touch',
    eyebrow: 'NATURE, WITH INTENTION', heroA: 'Make room', heroB: 'for better', heroC: 'living.', heroText: 'Beautiful outdoor spaces begin with a little care — and a team that sees the potential in every patch of green.',
    explore: 'Explore our services', know: 'Get to know us', stamp: 'GROW GOOD THINGS', fresh: 'A FRESH PERSPECTIVE', vertical: 'ROOTED IN CARE. GROWING WITH YOU.',
    introA: 'Life feels a little', introB: 'better outside.', introLead: 'At Virdia, we believe your outdoor space should be more than something you look at. It should be somewhere you love to be.',
    introText: 'From the first new planting to the little details that keep a garden thriving, we bring care, creativity and consistency to every space we touch.',
    introLink: "Let's create something green", what: 'WHAT WE DO', serviceA: 'Care that makes', serviceB: 'everything grow.',
    serviceIntro: 'From a complete refresh to dependable day-to-day care, we make looking after your outdoor space feel easy.',
    services: [
      ['Planting & Landscaping', 'Thoughtful planting and landscape design that brings natural beauty to every corner.'],
      ['Tree Trimming', 'Careful tree care to keep your outdoor spaces healthy, safe and looking their best.'],
      ['Lawn Care', 'A greener, healthier lawn with the right care through every season.'],
      ['Irrigation Systems', 'Smart watering solutions that help your landscape thrive while using water wisely.'],
      ['Regular Maintenance', 'Reliable ongoing care to keep your garden neat, fresh and full of life.']
    ],
    way: 'THE VIRDIA WAY', statementA: 'Less ordinary.', statementB: 'More outdoors.', statementText: 'We bring a thoughtful approach to every garden — because the little details make all the difference.',
    start: 'Start a conversation', inspiration: 'A LITTLE INSPIRATION', workA: 'Spaces with a', workB: 'story to grow.', projectLink: 'Have a project in mind?',
    project1: 'A greener kind of welcome', project2: 'Made for taking it slow', projectType1: 'LANDSCAPE INSPIRATION', projectType2: 'OUTDOOR LIVING', workNote: 'A glimpse of the possibilities. Your space is the next story.',
    why: 'WHY VIRDIA', whyA: 'Good care.', whyB: 'Grounded in nature.', whyText: 'We keep things simple: understand your space, care about the details, and do the work with pride. The result is an outdoor space that feels like it belongs to you.',
    points: ['A thoughtful, personal approach', 'Care for the details that matter', 'Reliable ongoing support'], grow: "Let's grow together",
    contactEyebrow: 'YOUR NEXT CHAPTER STARTS OUTSIDE', contactA: "Let's make something", contactB: 'beautiful grow.',
    contactText: "Have a garden in mind, a space to refresh, or simply a question? We'd love to hear from you.",
    facebook: 'Visit our Facebook', whatsapp: 'Chat on WhatsApp', tagline: 'Greener Spaces • Better Living', footer: 'LANDSCAPE & GARDEN CARE', allRights: 'All rights reserved.', top: 'Back to top',
    whatsappMessage: 'Hello Virdia, I would like to ask about your landscaping and garden maintenance services.'
  },
  ar: {
    announcement: 'عناية مدروسة بالمساحات الخارجية، بجمال وإتقان.', talk: 'تواصل معنا', home: 'الرئيسية', about: 'من نحن', services: 'خدماتنا', work: 'أعمالنا', contact: 'تواصل معنا',
    eyebrow: 'جمال الطبيعة بكل عناية', heroA: 'امنح مساحتك', heroB: 'حياة أجمل', heroC: '', heroText: 'تبدأ المساحات الخارجية الجميلة بعناية بسيطة وفريق يرى الإمكانات في كل مساحة خضراء.',
    explore: 'اكتشف خدماتنا', know: 'تعرف علينا', stamp: 'لنزرع الجمال', fresh: 'رؤية متجددة', vertical: 'عناية تنمو معك.',
    introA: 'الحياة أجمل', introB: 'في الهواء الطلق.', introLead: 'في فيرديا، نؤمن بأن مساحتك الخارجية يجب أن تكون أكثر من مجرد منظر جميل؛ بل مكاناً تحب قضاء وقتك فيه.',
    introText: 'من زراعة النباتات الجديدة إلى أدق التفاصيل التي تحافظ على ازدهار الحديقة، نقدم العناية والإبداع والاستمرارية في كل مساحة.',
    introLink: 'لنصنع مساحة خضراء جميلة', what: 'ماذا نقدم', serviceA: 'عناية تجعل', serviceB: 'كل شيء يزدهر.',
    serviceIntro: 'سواء كنت ترغب في تجديد كامل أو عناية يومية موثوقة، نجعل الاهتمام بمساحتك الخارجية أمراً سهلاً.',
    services: [
      ['الزراعة وتنسيق الحدائق', 'زراعة مدروسة وتصميم حدائق يضيف جمال الطبيعة إلى كل زاوية.'],
      ['تشذيب الأشجار', 'عناية دقيقة بالأشجار للحفاظ على صحتها وجمال مساحتك الخارجية.'],
      ['العناية بالمسطحات الخضراء', 'مسطح أخضر أكثر نضارة وصحة مع العناية المناسبة طوال العام.'],
      ['أنظمة الري', 'حلول ري ذكية تساعد حديقتك على الازدهار مع الاستخدام الأمثل للمياه.'],
      ['الصيانة الدورية', 'عناية مستمرة وموثوقة للحفاظ على حديقتك مرتبة ونضرة ومليئة بالحياة.']
    ],
    way: 'أسلوب فيرديا', statementA: 'جمال يتجاوز', statementB: 'المألوف.', statementText: 'نهتم بكل حديقة بعناية مدروسة، لأن التفاصيل الصغيرة تصنع الفرق.',
    start: 'ابدأ بالتواصل معنا', inspiration: 'لمحات من الإلهام', workA: 'مساحات تحمل', workB: 'حكاية خضراء.', projectLink: 'هل لديك مشروع؟',
    project1: 'ترحيب بطابع أكثر خضرة', project2: 'مساحة للاسترخاء', projectType1: 'إلهام لتنسيق الحدائق', projectType2: 'مساحات خارجية', workNote: 'لمحة عن الإمكانات. قد تكون مساحتك هي الحكاية القادمة.',
    why: 'لماذا فيرديا', whyA: 'عناية حقيقية.', whyB: 'مستوحاة من الطبيعة.', whyText: 'نهتم بفهم مساحتك، ونعتني بالتفاصيل، وننجز عملنا بكل فخر. والنتيجة مساحة خارجية تشبهك وتشعر بأنها ملكك.',
    points: ['اهتمام شخصي ومدروس', 'عناية بالتفاصيل المهمة', 'دعم مستمر يمكنك الاعتماد عليه'], grow: 'لننمو معاً',
    contactEyebrow: 'خطوتك القادمة تبدأ في الهواء الطلق', contactA: 'لنصنع معاً', contactB: 'مساحة تنبض بالجمال.',
    contactText: 'هل تفكر في حديقة جديدة أو ترغب في تجديد مساحتك؟ يسعدنا استقبال استفسارك.',
    facebook: 'تابعنا على فيسبوك', whatsapp: 'تواصل عبر واتساب', tagline: 'مساحات أكثر خضرة • حياة أفضل', footer: 'تنسيق الحدائق والعناية بها', allRights: 'جميع الحقوق محفوظة.', top: 'العودة للأعلى',
    whatsappMessage: 'مرحباً فيرديا، أود الاستفسار عن خدمات تنسيق الحدائق وصيانتها.'
  }
};

const serviceIcons = [Sprout, Scissors, Sun, Droplets, Trees];

function Photo({ id, alt, className = '' }) {
  return <img className={className} src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`} alt={alt} loading="lazy" />;
}

export default function App() {
  const [language, setLanguage] = useState('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];
  const isArabic = language === 'ar';
  const whatsappHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.whatsappMessage)}`
    : `https://wa.me/?text=${encodeURIComponent(t.whatsappMessage)}`;
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={`site-shell ${isArabic ? 'arabic' : ''}`} dir={isArabic ? 'rtl' : 'ltr'} lang={language}>
      <div className="announcement"><span className="announcement-dot" /> {t.announcement} <a href="#contact">{t.talk} <ArrowRight size={13} /></a></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Virdia home"><span className="brand-mark"><Leaf size={22} strokeWidth={1.8} /></span><span>virdia<span className="brand-period">.</span><small>{t.footer}</small></span></a>
        <div className="header-actions">
          <button className="language-toggle" onClick={() => setLanguage(isArabic ? 'en' : 'ar')} aria-label="Switch language">{isArabic ? 'EN' : 'العربية'} <span>⌄</span></button>
          <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={closeMenu}>{t.home}</a><a href="#about" onClick={closeMenu}>{t.about}</a><a href="#services" onClick={closeMenu}>{t.services}</a><a href="#work" onClick={closeMenu}>{t.work}</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>{t.contact} <MoveUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <Photo id="photo-1600585154340-be6161a56a0c" alt="Modern home surrounded by beautiful landscaping" className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow light"><span /> {t.eyebrow}</div>
            <h1>{t.heroA}<br /><em>{t.heroB}</em>{t.heroC ? <><br />{t.heroC}</> : null}</h1>
            <p>{t.heroText}</p>
            <div className="hero-actions"><a className="button button-light" href="#services">{t.explore} <ArrowDownRight size={17} /></a><a className="text-link light-link" href="#about">{t.know} <MoveUpRight size={16} /></a></div>
          </div>
          <div className="hero-caption"><span>01 / 01</span><span>{t.tagline.toUpperCase()}</span></div>
          <div className="hero-stamp"><Leaf size={20} /><span>{t.stamp}</span></div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="intro-label"><span className="eyebrow"><span /> {t.fresh}</span><span className="vertical-note">{t.vertical}</span></div>
          <div className="intro-copy"><h2>{t.introA}<br /><em>{t.introB}</em></h2><p className="intro-lead">{t.introLead}</p><p>{t.introText}</p><a className="text-link" href="#contact">{t.introLink} <ArrowRight size={16} /></a></div>
          <div className="intro-image-wrap"><Photo id="photo-1416879595882-3373a0480b5b" alt="Gardener caring for green plants" className="intro-image" /><div className="image-note"><Leaf size={18} /><span>{t.stamp}</span></div></div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading"><div><span className="eyebrow"><span /> {t.what}</span><h2>{t.serviceA}<br /><em>{t.serviceB}</em></h2></div><p>{t.serviceIntro}</p></div>
          <div className="service-list">{t.services.map(([title, text], i) => { const Icon = serviceIcons[i]; return <article className="service-item" key={i}><span className="service-number">{String(i + 1).padStart(2, '0')}</span><span className="service-icon"><Icon size={24} strokeWidth={1.5} /></span><div className="service-copy"><h3>{title}</h3><p>{text}</p></div><ArrowDownRight className="service-arrow" size={22} /></article>; })}</div>
        </section>

        <section className="statement">
          <Photo id="photo-1470252649378-9c29740c9fa8" alt="Sunlight falling across a green garden" className="statement-image" />
          <div className="statement-overlay" />
          <div className="statement-content"><span className="eyebrow light"><span /> {t.way}</span><h2>{t.statementA}<br /><em>{t.statementB}</em></h2><p>{t.statementText}</p><a className="button button-light" href="#contact">{t.start} <ArrowRight size={16} /></a></div>
          <span className="statement-side">{t.tagline}</span>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-heading work-heading"><div><span className="eyebrow"><span /> {t.inspiration}</span><h2>{t.workA}<br /><em>{t.workB}</em></h2></div><a className="text-link" href="#contact">{t.projectLink} <ArrowRight size={16} /></a></div>
          <div className="project-grid">
            <article className="project-card project-large"><div className="project-photo"><Photo id="photo-1416879595882-3373a0480b5b" alt="Garden planting and landscaping inspiration" /></div><div className="project-meta"><div><span>{t.projectType1}</span><h3>{t.project1}</h3></div><ArrowDownRight size={21} /></div></article>
            <article className="project-card project-small"><div className="project-photo"><Photo id="photo-1600210492486-724fe5c67fb0" alt="Natural outdoor living space" /></div><div className="project-meta"><div><span>{t.projectType2}</span><h3>{t.project2}</h3></div><ArrowDownRight size={21} /></div></article>
          </div>
          <p className="work-note">{t.workNote}</p>
        </section>

        <section className="why section-pad">
          <div className="why-image-wrap"><Photo id="photo-1501004318641-b39e6451bec6" alt="Fresh green leaves in a sunlit garden" className="why-image" /><span className="why-image-tag">{t.stamp}</span></div>
          <div className="why-copy"><span className="eyebrow"><span /> {t.why}</span><h2>{t.whyA}<br /><em>{t.whyB}</em></h2><p>{t.whyText}</p><ul>{t.points.map((point, i) => <li key={i}><Check size={16} /> {point}</li>)}</ul><a className="text-link" href="#contact">{t.grow} <ArrowRight size={16} /></a></div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-top"><span className="eyebrow light"><span /> {t.contactEyebrow}</span><h2>{t.contactA}<br /><em>{t.contactB}</em></h2><p>{t.contactText}</p></div>
          <div className="contact-bottom">
            <div className="contact-actions">
              <a className="button button-light" href={whatsappHref} target="_blank" rel="noreferrer"><MessageCircle size={17} /> {t.whatsapp}</a>
              <a className="button button-outline-light" href="https://www.facebook.com/profile.php?id=61594730078220" target="_blank" rel="noreferrer"><Facebook size={16} /> {t.facebook}</a>
            </div>
            <span>{t.tagline.toUpperCase()}</span>
          </div>
          <div className="contact-decoration"><Sprout size={120} strokeWidth={0.7} /></div>
        </section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Leaf size={22} /></span><span>virdia<span className="brand-period">.</span><small>{t.footer}</small></span></a><span className="footer-tagline">{t.tagline}</span><div className="footer-links"><a href="#home">{t.home}</a><a href="#services">{t.services}</a><a href="#work">{t.work}</a><a href="https://www.facebook.com/profile.php?id=61594730078220" target="_blank" rel="noreferrer"><Facebook size={16} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Virdia. {t.allRights}</span><a href="#home">{t.top} ↑</a></div></footer>
      <a className="whatsapp-float" href={whatsappHref} target="_blank" rel="noreferrer" aria-label={t.whatsapp}><MessageCircle size={25} /><span>{t.whatsapp}</span></a>
    </div>
  );
}