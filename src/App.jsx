import { useEffect, useMemo, useRef, useState } from 'react'

const WHATSAPP = 'https://wa.me/50685100404'
const WHATSAPP_MSG = `${WHATSAPP}?text=${encodeURIComponent('¡Hola Keisy! 🌸 Quiero hacer un pedido')}`
const INSTAGRAM = 'https://www.instagram.com/keisyflores_s/'

/* ---------- Hook: revelar al hacer scroll ---------- */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const targets = el.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.18 },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])
  return ref
}

/* ---------- Pétalos flotantes (firma de la página) ---------- */
function Petals({ count = 14 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 18,
        duration: 14 + Math.random() * 14,
        scale: 0.5 + Math.random() * 0.8,
        sway: 18 + Math.random() * 40,
        hue: Math.random() > 0.7 ? 'gold' : 'rose',
      })),
    [count],
  )
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className={`petal petal--${p.hue}`}
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s, ${p.delay}s`,
            animationDuration: `${p.duration}s, ${3 + p.scale * 2}s`,
            '--scale': p.scale,
            '--sway': `${p.sway}px`,
          }}
        >
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path
              d="M12 2 C 17 6, 18 13, 12 22 C 6 13, 7 6, 12 2 Z"
              fill="currentColor"
              opacity="0.85"
            />
          </svg>
        </span>
      ))}
    </div>
  )
}

/* ---------- Iconos ---------- */
function IconWhatsApp(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
      <path d="M12.04 2c-5.46 0-9.9 4.43-9.9 9.88 0 1.74.46 3.44 1.32 4.94L2 22l5.32-1.4a9.9 9.9 0 0 0 4.72 1.2h.01c5.45 0 9.89-4.43 9.89-9.88A9.83 9.83 0 0 0 12.04 2Zm0 17.96h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.24-8.23a8.2 8.2 0 0 1 8.23 8.24c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  )
}

function IconInstagram(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
      <path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.26.07 1.64.07 4.85s-.01 3.6-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.26.06-1.64.07-4.85.07s-3.6-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.52.01-4.77.07-1.08.05-1.67.23-2.06.38-.52.2-.89.44-1.28.83-.39.39-.63.76-.83 1.28-.15.39-.33.98-.38 2.06-.06 1.25-.07 1.62-.07 4.77s.01 3.52.07 4.77c.05 1.08.23 1.67.38 2.06.2.52.44.89.83 1.28.39.39.76.63 1.28.83.39.15.98.33 2.06.38 1.25.06 1.62.07 4.77.07s3.52-.01 4.77-.07c1.08-.05 1.67-.23 2.06-.38.52-.2.89-.44 1.28-.83.39-.39.63-.76.83-1.28.15-.39.33-.98.38-2.06.06-1.25.07-1.62.07-4.77s-.01-3.52-.07-4.77c-.05-1.08-.23-1.67-.38-2.06-.2-.52-.44-.89-.83-1.28a3.45 3.45 0 0 0-1.28-.83c-.39-.15-.98-.33-2.06-.38-1.25-.06-1.62-.07-4.77-.07Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28Zm5.15-2.93a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z" />
    </svg>
  )
}

function IconPin(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 21s-7-5.3-7-11a7 7 0 1 1 14 0c0 5.7-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}

function IconClock(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 1.8" />
    </svg>
  )
}

/* ---------- Marquesina ---------- */
function Marquee() {
  const phrase = (
    <>
      <span>Detalles que enamoran</span>
      <i className="marquee__flower">✿</i>
      <span>Momentos que perduran</span>
      <i className="marquee__flower">❀</i>
      <span>Flores frescas todos los días</span>
      <i className="marquee__flower">✿</i>
    </>
  )
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        <div className="marquee__group">{phrase}{phrase}</div>
        <div className="marquee__group">{phrase}{phrase}</div>
      </div>
    </div>
  )
}

/* ---------- Datos de galería ---------- */
const RAMOS = [
  { src: '/img/girasoles-pink.jpg', alt: 'Ramos de girasoles con margaritas rosadas', label: 'Girasoles & rosadas' },
  { src: '/img/ramo-azul.jpg', alt: 'Ramo de girasoles envuelto en papel celeste', label: 'Envueltos con cariño' },
  { src: '/img/claveles.jpg', alt: 'Claveles rosados y rojos en la tienda', label: 'Claveles vibrantes' },
  { src: '/img/ramo-naranja.jpg', alt: 'Ramo de gerberas naranjas y girasoles', label: 'Gerberas alegres' },
  { src: '/img/ramos-rojos.jpg', alt: 'Ramos rojos y naranjas con girasoles', label: 'Rojos que conquistan' },
  { src: '/img/margaritas.jpg', alt: 'Margaritas blancas, amarillas y fucsias', label: 'Margaritas frescas' },
]

export default function App() {
  const pageRef = useReveal()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div ref={pageRef}>
      {/* ---------- Header ---------- */}
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <a className="brand" href="#inicio" aria-label="Keisy Flores y Detalles, inicio">
          <img src="/logo.svg" alt="" className="brand__mark" />
          <span className="brand__name">
            Keisy <em>flores &amp; detalles</em>
          </span>
        </a>
        <nav className="nav" aria-label="Principal">
          <a href="#ramos">Ramos</a>
          <a href="#detalles">Detalles</a>
          <a href="#visita">Visítanos</a>
          <a className="nav__cta" href={WHATSAPP_MSG} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp /> Pedir
          </a>
        </nav>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="hero" id="inicio">
        <Petals count={16} />
        <div className="hero__inner">
          <div className="hero__text">
            <p className="eyebrow" data-reveal>
              Floristería en Grecia Centro, Alajuela
            </p>
            <h1 className="hero__title">
              <span className="line" data-reveal>Flores que</span>
              <span className="line line--accent" data-reveal style={{ '--d': '120ms' }}>
                <em>enamoran</em>,
              </span>
              <span className="line" data-reveal style={{ '--d': '240ms' }}>
                detalles que <em className="gold">perduran</em>
              </span>
            </h1>
            <p className="hero__sub" data-reveal style={{ '--d': '360ms' }}>
              Ramos frescos, girasoles, peluches y regalos hechos con cariño.
              Contanos qué querés celebrar y lo preparamos para vos.
            </p>
            <div className="hero__actions" data-reveal style={{ '--d': '480ms' }}>
              <a className="btn btn--whatsapp" href={WHATSAPP_MSG} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp /> Pedir por WhatsApp
              </a>
              <a className="btn btn--ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                <IconInstagram /> @keisyflores_s
              </a>
            </div>
          </div>

          <div className="hero__art" data-reveal style={{ '--d': '300ms' }}>
            <div className="arch arch--main">
              <img src="/img/ramo-azul.jpg" alt="Ramo de girasoles envuelto en papel celeste" loading="eager" />
            </div>
            <div className="arch arch--small">
              <img src="/img/ramo-naranja.jpg" alt="Ramo de gerberas naranjas" loading="lazy" />
            </div>
            <div className="hero__badge">
              <svg viewBox="0 0 100 100" className="badge__ring" aria-hidden="true">
                <defs>
                  <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text>
                  <textPath href="#circ">flores frescas · pedidos al 8510 0404 ·&#160;</textPath>
                </text>
              </svg>
              <span className="badge__center">✿</span>
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ---------- Galería de ramos ---------- */}
      <section className="section" id="ramos">
        <header className="section__head" data-reveal>
          <p className="eyebrow">Nuestros ramos</p>
          <h2>Recién cortados, listos para sorprender</h2>
          <p className="section__sub">
            Cada ramo se arma en el momento. Si viste uno que te gustó, escribinos y te lo apartamos.
          </p>
        </header>
        <div className="gallery">
          {RAMOS.map((r, i) => (
            <a
              key={r.src}
              className="card"
              data-reveal
              style={{ '--d': `${i * 90}ms` }}
              href={`${WHATSAPP}?text=${encodeURIComponent(`¡Hola Keisy! 🌸 Me encantó el ramo "${r.label}", ¿está disponible?`)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Preguntar por WhatsApp sobre: ${r.label}`}
            >
              <div className="card__img">
                <img src={r.src} alt={r.alt} loading="lazy" />
              </div>
              <div className="card__foot">
                <span className="card__label">{r.label}</span>
                <span className="card__hint">
                  <IconWhatsApp /> Preguntar
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- Detalles y regalos ---------- */}
      <section className="section section--tinted" id="detalles">
        <div className="split">
          <div className="split__media" data-reveal>
            <div className="arch arch--tall">
              <img src="/img/regalo-peluche.jpg" alt="Caja de regalo con peluche y detalles" loading="lazy" />
            </div>
            <div className="arch arch--overlap">
              <img src="/img/tienda-ramos.jpg" alt="Interior de la tienda con ramos y regalos" loading="lazy" />
            </div>
          </div>
          <div className="split__text">
            <p className="eyebrow" data-reveal>Más que flores</p>
            <h2 data-reveal style={{ '--d': '100ms' }}>Detalles para cada ocasión</h2>
            <p data-reveal style={{ '--d': '200ms' }}>
              Peluches, globos, cajas sorpresa, tarjetas y arreglos personalizados.
              Cumpleaños, aniversarios, graduaciones o un simple <em>“me acordé de vos”</em>:
              armamos el detalle perfecto a tu medida y presupuesto.
            </p>
            <ul className="ticks" data-reveal style={{ '--d': '300ms' }}>
              <li>Arreglos personalizados</li>
              <li>Peluches y globos</li>
              <li>Cajas sorpresa con dulces</li>
              <li>Detalles para fechas especiales</li>
            </ul>
            <a
              className="btn btn--whatsapp"
              data-reveal
              style={{ '--d': '400ms' }}
              href={`${WHATSAPP}?text=${encodeURIComponent('¡Hola Keisy! 🎁 Quiero un detalle personalizado')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconWhatsApp /> Cotizar un detalle
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Visítanos ---------- */}
      <section className="section" id="visita">
        <div className="visit">
          <div className="visit__photo" data-reveal>
            <img src="/img/tienda-vista.jpg" alt="Vista de la floristería con sus ramos" loading="lazy" />
          </div>
          <div className="visit__info">
            <p className="eyebrow" data-reveal>Visítanos</p>
            <h2 data-reveal style={{ '--d': '100ms' }}>Te esperamos en Grecia</h2>
            <div className="visit__rows" data-reveal style={{ '--d': '200ms' }}>
              <div className="visit__row">
                <IconPin />
                <div>
                  <strong>Grecia Centro, Alajuela</strong>
                  <span>Costa Rica</span>
                </div>
              </div>
              <div className="visit__row">
                <IconClock />
                <div>
                  <strong>Lunes a sábado · 8:00 am – 6:00 pm</strong>
                  <span>Domingo · 8:00 am – 3:00 pm</span>
                </div>
              </div>
              <div className="visit__row">
                <IconWhatsApp />
                <div>
                  <strong>Pedidos al 8510 0404</strong>
                  <span>Respondemos rapidito 🌸</span>
                </div>
              </div>
            </div>
            <div className="hero__actions" data-reveal style={{ '--d': '300ms' }}>
              <a className="btn btn--whatsapp" href={WHATSAPP_MSG} target="_blank" rel="noopener noreferrer">
                <IconWhatsApp /> Escribir ahora
              </a>
              <a className="btn btn--ghost" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                <IconInstagram /> Seguir en Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CTA final ---------- */}
      <section className="cta-final">
        <Petals count={10} />
        <div className="cta-final__inner" data-reveal>
          <img src="/logo.svg" alt="" className="cta-final__logo" />
          <h2>¿A quién vas a sorprender hoy?</h2>
          <p>Escribinos y en minutos tenés tu ramo apartado.</p>
          <a className="btn btn--light" href={WHATSAPP_MSG} target="_blank" rel="noopener noreferrer">
            <IconWhatsApp /> WhatsApp 8510 0404
          </a>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="footer">
        <div className="footer__inner">
          <a className="brand brand--footer" href="#inicio">
            <img src="/logo.svg" alt="" className="brand__mark" />
            <span className="brand__name">
              Keisy <em>flores &amp; detalles</em>
            </span>
          </a>
          <div className="footer__links">
            <a href={WHATSAPP_MSG} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp /> 8510 0404
            </a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
              <IconInstagram /> keisyflores_s
            </a>
          </div>
          <p className="footer__note">
            Grecia Centro, Alajuela · © {new Date().getFullYear()} Flores &amp; Detalles Keisy
          </p>
        </div>
      </footer>

      {/* ---------- Botón flotante de WhatsApp ---------- */}
      <a
        className="fab"
        href={WHATSAPP_MSG}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir chat de WhatsApp"
      >
        <IconWhatsApp width="26" height="26" />
      </a>
    </div>
  )
}
