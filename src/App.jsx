import { useEffect, useRef, useState } from 'react'
import { LazyMotion, domAnimation, useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {
  ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Headset,
  Layers3, MapPin, Menu, MessageCircle, ShieldCheck, Smartphone, X,
} from 'lucide-react'
import { accessories, brands, gallery, laptopBrands, navigation, phones, store } from './data'

const media = import.meta.glob('./media/*.webp', { eager: true, import: 'default' })
const asset = name => media[`./media/${name}.webp`]
gsap.registerPlugin(ScrollTrigger)

function Brand() {
  return <a className="identity" href="#home" aria-label="Sri Mobile India home">
    <span className="mark"><Smartphone size={22} strokeWidth={2.3} /></span>
    <span>SRI MOBILE<small>INDIA</small></span>
  </a>
}

function Action({ href, children, secondary, external }) {
  function move(event) {
    if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return
    const button = event.currentTarget
    const rect = button.getBoundingClientRect()
    button.style.setProperty('--mx', `${(event.clientX - rect.left - rect.width / 2) * .14}px`)
    button.style.setProperty('--my', `${(event.clientY - rect.top - rect.height / 2) * .17}px`)
  }

  return <a className={`action ${secondary ? 'secondary' : ''}`} href={href}
    target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}
    onPointerMove={move} onPointerLeave={event => {
      event.currentTarget.style.removeProperty('--mx')
      event.currentTarget.style.removeProperty('--my')
    }}>{children}</a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return <header className={`header ${scrolled || open ? 'solid' : ''}`}
    onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        document.getElementById('menu-toggle').focus()
      }
    }}>
    <div className="shell topbar">
      <Brand />
      <button id="menu-toggle" className="icon-button menu-toggle" aria-expanded={open} aria-controls="main-nav"
        aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
        {navigation.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a href="#contact" className="header-visit">Visit Showroom <ArrowUpRight size={15} /></a>
    </div>
  </header>
}

function SectionHeading({ label, title, children }) {
  return <div className="section-heading" data-reveal>
    <div><p className="eyebrow">{label}</p><h2>{title}</h2></div>
    {children && <p>{children}</p>}
  </div>
}

function Photo({ image, alt, className = '' }) {
  return <img className={className} src={asset(image) || image} alt={alt} loading="lazy" decoding="async"
    onError={event => {
      if (event.currentTarget.src !== new URL(asset('hero-mobile'), location.href).href) {
        event.currentTarget.src = asset('hero-mobile')
      }
    }} />
}

function Hero() {
  const art = useRef(null)
  const reduced = useReducedMotion()
  const [intro, setIntro] = useState(() => !matchMedia('(prefers-reduced-motion:reduce)').matches)

  useEffect(() => {
    if (!intro) return
    const timer = setTimeout(() => setIntro(false), 520)
    return () => clearTimeout(timer)
  }, [intro])

  return <section id="home" className="hero" onPointerMove={event => {
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    art.current.style.setProperty('--px', `${(event.clientX / rect.width - .5) * 24}px`)
    art.current.style.setProperty('--py', `${((event.clientY - rect.top) / rect.height - .5) * 18}px`)
  }} onPointerLeave={() => {
    art.current.style.removeProperty('--px')
    art.current.style.removeProperty('--py')
  }}>
    {intro && <div className="loader" aria-hidden="true"><span className="mark"><Smartphone /></span></div>}
    <div ref={art} className="hero-art" aria-hidden="true">
      <picture>
        <source media="(max-width: 760px)" srcSet={asset('hero-mobile')} />
        <img src={asset('hero')} alt="" fetchPriority="high" width="1536" height="1024" />
      </picture>
    </div>
    <div className="shell hero-inner">
      <LazyMotion features={domAnimation} strict><m.div className="hero-copy" initial={reduced ? false : 'hidden'} animate="visible"
        variants={{ visible: { transition: { staggerChildren: .12, delayChildren: .2 } } }}>
        {[
          <p className="eyebrow location"><span /> MUZAFFARPUR, BIHAR</p>,
          <h1>Your World.<br /><em>Your Technology.</em></h1>,
          <p className="lede">Discover standout smartphones and everyday essentials at Sri Mobile India’s multi-brand technology showroom.</p>,
          <div className="actions">
            <Action href="#smartphones">Explore Collection <ArrowRight size={17} /></Action>
            <Action href="#contact" secondary><MapPin size={17} /> Visit Showroom</Action>
          </div>,
        ].map((content, index) => <m.div key={index} variants={{
          hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: .55 } },
        }}>{content}</m.div>)}
      </m.div></LazyMotion>
      <div className="hero-bottom">
        <a href="#brands"><ArrowDown size={15} /> Explore the showroom</a>
        <span>SMARTPHONES <i /> LAPTOPS <i /> ACCESSORIES</span>
      </div>
    </div>
  </section>
}

function BrandMarquee() {
  const [paused, setPaused] = useState(false)
  return <section id="brands" className="brands" aria-labelledby="brand-title">
    <div className="shell brand-title">
      <h2 id="brand-title" className="eyebrow">Explore the brands</h2>
      <button className="quiet" type="button" onClick={() => setPaused(!paused)}>{paused ? 'Resume motion' : 'Pause motion'}</button>
    </div>
    <div className={`marquee ${paused ? 'paused' : ''}`}>
      <div className="brand-track">{[0, 1].map(copy => <ul className="brand-group" key={copy} aria-hidden={copy === 1 || undefined}>
        {brands.map(({ name, path, wordmark }) => <li key={name}>
          {wordmark ? <img className="brand-wordmark" src={wordmark} alt={name} decoding="async" /> : <>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
            <span className={['Samsung', 'Vivo', 'Oppo'].includes(name) ? 'sr-only' : undefined}>{name}</span>
          </>}
        </li>)}
      </ul>)}</div>
    </div>
  </section>
}

function ProductCard({ item }) {
  return <article className="product" data-reveal onPointerMove={event => {
    if (!matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--rx', `${(.5 - (event.clientY - top) / height) * 7}deg`)
    event.currentTarget.style.setProperty('--ry', `${((event.clientX - left) / width - .5) * 7}deg`)
  }} onPointerLeave={event => {
    event.currentTarget.style.removeProperty('--rx')
    event.currentTarget.style.removeProperty('--ry')
  }}>
    <div className="panel product-panel">
      <Photo image={item.image} alt={`${item.name} illustrative product render`} />
      <div className="product-copy"><p className="eyebrow">{item.brand}</p><h3>{item.name}</h3><p>{item.description}</p></div>
    </div>
  </article>
}

function LaptopShowcase() {
  const [selected, setSelected] = useState(laptopBrands[0])

  return <section id="laptops" className="shell section laptop-section">
    <div className="laptop-feature panel" data-reveal>
      <div className="laptop-copy">
        <p className="eyebrow">Multi-brand laptop showcase</p>
        <h2>Find your laptop.</h2>
        <p>Explore laptop families for study, everyday work, creative projects and gaming.</p>
        <div className="laptop-options" role="group" aria-label="Laptop brands">
          {laptopBrands.map(brand => <button key={brand.name} type="button"
            aria-pressed={brand === selected} onClick={() => setSelected(brand)}>{brand.name}</button>)}
        </div>
        <div className="laptop-selection" aria-live="polite">
          <h3>{selected.name}</h3>
          <p>{selected.families}</p>
        </div>
        <p className="note">Illustrative lineup. Confirm models and availability with the showroom.</p>
        <a className="text-link" href="#contact">Ask about laptops <ArrowUpRight size={17} /></a>
      </div>
      <div className="laptop-art"><Photo image="laptops" alt="Illustrative slim and gaming laptops under blue studio lighting" /></div>
    </div>
  </section>
}

function Gallery() {
  const dialog = useRef(null)
  const trigger = useRef(null)
  const [index, setIndex] = useState(0)
  const current = gallery[index]
  const move = offset => setIndex(previous => (previous + offset + gallery.length) % gallery.length)

  return <section className="shell section" aria-labelledby="gallery-title">
    <div className="section-heading" data-reveal><div><p className="eyebrow">Gallery</p><h2 id="gallery-title">Inside the showroom.</h2></div>
      {gallery.some(item => item.placeholder) && <p>Illustrative preview. Showroom photographs are pending.</p>}
    </div>
    <div className="gallery-grid">
      {gallery.map((item, position) => <button className="gallery-card" key={item.image} onClick={event => {
        trigger.current = event.currentTarget
        setIndex(position)
        dialog.current.showModal()
      }} aria-label={`Open ${item.name}`}>
        <Photo image={item.image} alt={item.name} />
        <span>{item.name} <ArrowUpRight size={16} /></span>
      </button>)}
    </div>
    <dialog ref={dialog} className="lightbox" aria-label="Showroom gallery preview" onClose={() => trigger.current?.focus()}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close() }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
      <figure>
        <button className="icon-button close" aria-label="Close preview" onClick={() => dialog.current.close()}><X /></button>
        <Photo image={current.image} alt={current.name} />
        <figcaption aria-live="polite">{current.name}</figcaption>
        {gallery.length > 1 && <div className="gallery-controls">
          <button className="icon-button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
          <button className="icon-button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
        </div>}
      </figure>
    </dialog>
  </section>
}

function Visit() {
  const whatsapp = store.whatsapp.replace(/\D/g, '')
  return <section id="contact" className="shell section">
    <div className="visit panel" data-reveal>
      <div><p className="eyebrow">Visit our store</p><h2>See it in person.</h2>
      <address><strong>Sri Mobile India</strong><br />{store.address}</address>
      {store.phone && <p><a href={`tel:${store.phone}`}>{store.phone}</a></p>}
      {store.email && <p><a href={`mailto:${store.email}`}>{store.email}</a></p>}
      <div className="actions">
        <Action href={store.directions} external>Get Directions <ArrowUpRight size={17} /></Action>
        {whatsapp && <Action href={`https://wa.me/${whatsapp}`} secondary external><MessageCircle size={17} /> WhatsApp enquiry</Action>}
      </div>
      {!whatsapp && <p className="note">WhatsApp enquiries will be available when the showroom number is published.</p>}</div>
      <div className="location-map" data-lenis-prevent>
        <iframe src={store.mapEmbed} title="Google Maps — Sri Mobile India, Muzaffarpur"
          loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        <a className="location-link" href={store.maps} target="_blank" rel="noopener noreferrer">
          Open in Maps <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer className="footer"><div className="shell">
    <div className="footer-grid"><div><Brand /><p>Your World. Your Technology.</p></div>
    <nav aria-label="Footer navigation">{navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
    <div><a href={store.maps} target="_blank" rel="noopener noreferrer">{store.address} <ArrowUpRight size={14} /></a>
    {store.socials.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={14} /></a>)}</div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Sri Mobile India</span><a href="#home">Back to top ↑</a></div>
  </div></footer>
}

export default function App() {
  const page = useRef(null)
  useEffect(() => {
    const motion = gsap.matchMedia()
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('[data-reveal]', page.current).forEach(element => {
        gsap.from(element, { opacity: 0, y: 24, duration: .7, ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 96%', once: true },
        })
      })
    })
    motion.add('(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const lenis = new Lenis()
      const tick = time => lenis.raf(time * 1000)
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.to('.laptop-art img', { yPercent: -8, scale: 1.13, ease: 'none',
        scrollTrigger: { trigger: '.laptop-feature', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      return () => { gsap.ticker.remove(tick); lenis.destroy() }
    })
    return () => motion.revert()
  }, [])

  return <div ref={page}>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">
      <Hero />
      <BrandMarquee />
      <section id="smartphones" className="shell section">
        <SectionHeading label="Smartphone collection" title="Meet the flagships.">Explore an illustrative lineup. Confirm models and availability with the showroom.</SectionHeading>
        <div className="product-grid grid md:grid-cols-3">{phones.map(item => <ProductCard key={item.name} item={item} />)}</div>
      </section>
      <LaptopShowcase />
      <section id="accessories" className="shell section">
        <SectionHeading label="Accessories" title="Tech for every day.">From your morning commute to your desk, find the accessories that fit your routine.</SectionHeading>
        <div className="bento">{accessories.map(item => <article className={`panel accessory ${item.image}`} key={item.name} data-reveal>
          <Photo image={item.image} alt="" /><div><h3>{item.name}</h3><p>{item.description}</p></div>
        </article>)}</div>
      </section>
      <section id="offers" className="shell section">
        <SectionHeading label="Launches & offers" title="See what’s new.">Ask the showroom about confirmed arrivals and current offers.</SectionHeading>
        <div className="offer-grid grid md:grid-cols-2">
          <article className="panel promo" data-reveal><p className="eyebrow">New arrivals</p><h3>Ask about recent launches.</h3><a className="text-link" href="#contact">Plan a visit <ArrowUpRight size={17} /></a></article>
          <article className="panel promo" data-reveal><p className="eyebrow">Showroom offers</p><h3>Check current promotions.</h3><a className="text-link" href="#contact">Visit the showroom <ArrowUpRight size={17} /></a></article>
        </div>
      </section>
      <section id="about" className="about-band">
        <div className="shell section">
          <SectionHeading label="About Sri Mobile India" title="Technology, up close.">Sri Mobile India is a multi-brand smartphone and accessories showroom in Muzaffarpur. Visit to explore different brands in one place and find the right fit for how you use your tech.</SectionHeading>
          <h3 className="why-heading" data-reveal>Why visit Sri Mobile India?</h3>
          <div className="benefits grid md:grid-cols-3">
            {[
              [Layers3, 'Multiple brands', 'Compare devices and accessories across brands.'],
              [ShieldCheck, 'Product assurance', 'Ask about authenticity, manufacturer warranties and documentation in store.'],
              [Headset, 'In-store assistance', 'Bring your questions about models, features and compatibility.'],
            ].map(([Icon, title, description]) => <article key={title} data-reveal><Icon size={24} /><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </section>
      <Gallery />
      <Visit />
    </main>
    <Footer />
  </div>
}
