import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Check, ChevronDown, Facebook, Instagram, Leaf, Menu, MoveUpRight, Play, Sprout, TreePine, Trees, Droplets, Scissors, Sun, X } from 'lucide-react';

const services = [
  { number: '01', icon: Sprout, title: 'Planting & Landscaping', text: 'Thoughtful planting and landscape design that brings natural beauty to every corner.' },
  { number: '02', icon: Scissors, title: 'Tree Trimming', text: 'Careful, considered tree care to keep your outdoor spaces healthy and looking their best.' },
  { number: '03', icon: Sun, title: 'Lawn Care', text: 'A greener, healthier lawn with the right care through every season.' },
  { number: '04', icon: Droplets, title: 'Irrigation Systems', text: 'Smart watering solutions that help your landscape thrive while using water wisely.' },
  { number: '05', icon: Trees, title: 'Regular Maintenance', text: 'Reliable ongoing care to keep your garden neat, fresh and full of life.' },
];

const projects = [
  { name: 'A Garden to Come Home To', type: 'Residential landscape', image: 'photo-1416879595882-3373a0480b5b' },
  { name: 'A Little More Green', type: 'Garden refresh', image: 'photo-1416879595882-3373a0480b5b' },
  { name: 'Made for Slow Mornings', type: 'Outdoor living', image: 'photo-1600210492486-724fe5c67fb0' },
];

function Photo({ id, alt, className = '' }) {
  return <img className={className} src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`} alt={alt} loading="lazy" />;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announcement"><span className="announcement-dot" /> Thoughtful outdoor care. Beautifully done. <a href="#contact">Let’s talk <ArrowRight size={13} /></a></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Virdia home"><span className="brand-mark"><Leaf size={22} strokeWidth={1.8} /></span><span>virdia<span className="brand-period">.</span><small>LANDSCAPE & GARDEN CARE</small></span></a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About</a><a href="#services" onClick={closeMenu}>Services</a><a href="#work" onClick={closeMenu}>Our work</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Get in touch <MoveUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <Photo id="photo-1600585154340-be6161a56a0c" alt="Beautiful modern home surrounded by lush landscaping" className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow light"><span /> NATURE, WITH INTENTION</div>
            <h1>Make room<br />for <em>better</em> living.</h1>
            <p>Beautiful outdoor spaces begin with a little care — and a team that sees the potential in every patch of green.</p>
            <div className="hero-actions"><a className="button button-light" href="#services">Explore our services <ArrowDownRight size={17} /></a><a className="text-link light-link" href="#about">Get to know us <MoveUpRight size={16} /></a></div>
          </div>
          <div className="hero-caption"><span>01 / 03</span><span>GREENER SPACES • BETTER LIVING</span></div>
          <div className="hero-stamp"><Leaf size={20} /><span>GROW<br />GOOD THINGS</span></div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="intro-label"><span className="eyebrow"><span /> A FRESH PERSPECTIVE</span><span className="vertical-note">ROOTED IN CARE. GROWING WITH YOU.</span></div>
          <div className="intro-copy"><h2>Life feels a little<br />better <em>outside.</em></h2><p className="intro-lead">At Virdia, we believe your outdoor space should be more than something you look at. It should be somewhere you love to be.</p><p>From the first new planting to the little details that keep a garden thriving, we bring care, creativity and consistency to every space we touch.</p><a className="text-link" href="#contact">Let’s create something green <ArrowRight size={16} /></a></div>
          <div className="intro-image-wrap"><Photo id="photo-1416879595882-3373a0480b5b" alt="Gardener tending to lush green plants" className="intro-image" /><div className="image-note"><Leaf size={18} /><span>GOOD THINGS<br />GROW HERE</span></div></div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading"><div><span className="eyebrow"><span /> WHAT WE DO</span><h2>Care that makes<br /><em>everything</em> grow.</h2></div><p>Whether it’s a complete refresh or dependable day-to-day care, we make looking after your outdoor space feel easy.</p></div>
          <div className="service-list">{services.map(({ number, icon: Icon, title, text }) => <article className="service-item" key={number}><span className="service-number">{number}</span><span className="service-icon"><Icon size={24} strokeWidth={1.5} /></span><div className="service-copy"><h3>{title}</h3><p>{text}</p></div><ArrowDownRight className="service-arrow" size={22} /></article>)}</div>
        </section>

        <section className="statement">
          <Photo id="photo-1470252649378-9c29740c9fa8" alt="Sunlight falling across a green garden" className="statement-image" />
          <div className="statement-overlay" />
          <div className="statement-content"><span className="eyebrow light"><span /> THE VIRDIA WAY</span><h2>Less ordinary.<br /><em>More outdoors.</em></h2><p>We bring a thoughtful approach to every garden — because the little details make all the difference.</p><a className="button button-light" href="#contact">Start a conversation <ArrowRight size={16} /></a></div>
          <span className="statement-side">GREENER SPACES • BETTER LIVING</span>
        </section>

        <section className="work section-pad" id="work">
          <div className="section-heading work-heading"><div><span className="eyebrow"><span /> A LITTLE INSPIRATION</span><h2>Spaces with a<br /><em>story to grow.</em></h2></div><a className="text-link" href="#contact">Have a project in mind? <ArrowRight size={16} /></a></div>
          <div className="project-grid">
            <article className="project-card project-large"><div className="project-photo"><Photo id="photo-1416879595882-3373a0480b5b" alt="Lush garden planting and landscaping" /></div><div className="project-meta"><div><span>LANDSCAPE INSPIRATION</span><h3>A greener kind of welcome</h3></div><ArrowDownRight size={21} /></div></article>
            <article className="project-card project-small"><div className="project-photo"><Photo id="photo-1600210492486-724fe5c67fb0" alt="Calm natural outdoor living space" /></div><div className="project-meta"><div><span>OUTDOOR LIVING</span><h3>Made for taking it slow</h3></div><ArrowDownRight size={21} /></div></article>
          </div>
          <p className="work-note">A glimpse of the possibilities. Your space is the next story.</p>
        </section>

        <section className="why section-pad">
          <div className="why-image-wrap"><Photo id="photo-1501004318641-b39e6451bec6" alt="Fresh green leaves in a sunlit garden" className="why-image" /><span className="why-image-tag">NATURALLY<br />BETTER</span></div>
          <div className="why-copy"><span className="eyebrow"><span /> WHY VIRDIA</span><h2>Good care.<br /><em>Grounded</em> in nature.</h2><p>We keep things simple: understand your space, care about the details, and do the work with pride. The result is an outdoor space that feels like it belongs to you.</p><ul><li><Check size={16} /> A thoughtful, personal approach</li><li><Check size={16} /> Care for the details that matter</li><li><Check size={16} /> Reliable ongoing support</li></ul><a className="text-link" href="#contact">Let’s grow together <ArrowRight size={16} /></a></div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="contact-top"><span className="eyebrow light"><span /> YOUR NEXT CHAPTER STARTS OUTSIDE</span><h2>Let’s make something<br /><em>beautiful grow.</em></h2><p>Have a garden in mind, a space to refresh, or simply a question? We’d love to hear from you.</p></div>
          <div className="contact-bottom"><a className="button button-light" href="https://www.facebook.com/profile.php?id=61594730078220" target="_blank" rel="noreferrer">Connect with us <MoveUpRight size={16} /></a><span>GREENER SPACES • BETTER LIVING</span></div>
          <div className="contact-decoration"><Sprout size={120} strokeWidth={0.7} /></div>
        </section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Leaf size={22} /></span><span>virdia<span className="brand-period">.</span><small>LANDSCAPE & GARDEN CARE</small></span></a><span className="footer-tagline">Greener Spaces • Better Living</span><div className="footer-links"><a href="#home">Home</a><a href="#services">Services</a><a href="#work">Our work</a><a href="https://www.facebook.com/profile.php?id=61594730078220" target="_blank" rel="noreferrer"><Facebook size={16} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Virdia. All rights reserved.</span><a href="#home">Back to top ↑</a></div></footer>
    </>
  );
}