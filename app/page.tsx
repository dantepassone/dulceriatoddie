"use client";

import { useEffect, useState } from "react";
import { galleryImages, heroImageAvailable } from "./gallery-manifest";
import { siteConfig, whatsappMessages, whatsappUrl } from "../lib/site-config";

const navigation = [
  { label: "Productos", href: "#productos" },
  { label: "Eventos", href: "#eventos" },
  { label: "Ferias", href: "#ferias" },
  { label: "Galería", href: "#galeria" },
];

const alfajores = [
  "Coco",
  "Naranja",
  "Marplatenses",
  "Bon o Bon",
  "Mini torta",
  "Maicena",
  "Patagónicos",
  "Oreo",
  "Y muchas variedades más — consultanos",
];

const otherTreats = [
  "Medialunas",
  "Scones",
  "Torta matera",
  "Brownies",
  "Blondies",
  "Y muchas cosas ricas más — consultanos",
];

const eventUses = [
  "Mesas dulces",
  "Regalos y presentes",
  "Cajas para invitados",
  "Pedidos grandes",
  "Reuniones y celebraciones",
  "Eventos institucionales",
  "Eventos empresariales",
  "Versiones veganas a elección",
  "Opciones saladas a pedido",
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: siteConfig.name,
  url: siteConfig.domain,
  image: `${siteConfig.domain}/images/logo.png`,
  email: siteConfig.email,
  telephone: "+54 9 2245 40-9371",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dolores",
    addressRegion: "Buenos Aires",
    addressCountry: "AR",
  },
  sameAs: [siteConfig.instagramUrl],
  description:
    "Alfajores, medialunas, scones y propuestas dulces para pedidos, regalos, ferias y eventos en Dolores y la zona.",
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState<number | null>(null);

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowRight") {
        setActiveImage((current) =>
          current === null ? null : (current + 1) % galleryImages.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveImage((current) =>
          current === null
            ? null
            : (current - 1 + galleryImages.length) % galleryImages.length,
        );
      }
    };

    document.body.classList.add("modal-open");
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Ir al contenido
      </a>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Dulcería Toddie, inicio">
          <img
            src="/images/logo.png"
            alt="Logo de Dulcería Toddie"
            width="56"
            height="56"
          />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
          <span className="sr-only">Abrir menú</span>
        </button>

        <nav
          id="main-navigation"
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          aria-label="Navegación principal"
        >
          {navigation.map((item) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a
            className="nav-order"
            href={whatsappUrl(whatsappMessages.order)}
            target="_blank"
            rel="noreferrer"
          >
            Hacer un pedido <Arrow />
          </a>
        </nav>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span /> 100% artesanal</p>
            <h1>
              Ese momento <em>dulce</em> que transforma cualquier día en algo
              especial.
            </h1>
            <p className="hero-lead">
              Alfajores, medialunas, scones y muchas cosas ricas para disfrutar,
              regalar o compartir en tus eventos.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={whatsappUrl(whatsappMessages.order)}
                target="_blank"
                rel="noreferrer"
              >
                Hacer un pedido <Arrow />
              </a>
              <a
                className="text-link"
                href={whatsappUrl(whatsappMessages.event)}
                target="_blank"
                rel="noreferrer"
              >
                Consultar para un evento <Arrow />
              </a>
            </div>
            <div className="hero-note">
              <span aria-hidden="true">♡</span>
              <p>
                <strong>Preparado con dedicación</strong>
                para regalar, compartir o darte un gusto.
              </p>
            </div>
          </div>

          <div className={`hero-visual ${heroImageAvailable ? "has-photo" : ""}`}>
            {heroImageAvailable ? (
              <img
                className="hero-photo"
                src="/images/hero.jpg"
                alt="Mesa con productos artesanales de Dulcería Toddie"
                fetchPriority="high"
              />
            ) : (
              <div className="logo-stage">
                <span className="stamp stamp-one">Alfajores</span>
                <span className="stamp stamp-two">Scones</span>
                <img
                  src="/images/logo.png"
                  alt="Logo de Dulcería Toddie"
                  width="620"
                  height="620"
                  fetchPriority="high"
                />
              </div>
            )}
            <div className="hero-card">
              <span className="hero-card-number">01</span>
              <p>Pequeños gustos,<br />grandes momentos.</p>
            </div>
          </div>
        </section>

        <section className="intro section-pad" aria-labelledby="intro-title">
          <div className="section-kicker">
            <span>01</span>
            <p>Nuestra esencia</p>
          </div>
          <div className="intro-copy">
            <p className="script-note">Hecho con amor</p>
            <h2 id="intro-title">Una mesa llena de cosas ricas</h2>
            <p>
              En Dulcería Toddie preparamos opciones dulces para esos momentos que
              merecen disfrutarse un poco más. Desde un antojo para acompañar el
              mate hasta una mesa completa para compartir, cada pedido busca
              combinar sabor, variedad y una presentación que enamore desde el
              primer vistazo.
            </p>
          </div>
          <blockquote>
            “Rico se disfruta.<br />Lindo se recuerda.”
          </blockquote>
        </section>

        <section className="products section-pad" id="productos" aria-labelledby="products-title">
          <div className="products-heading">
            <div className="section-kicker section-kicker-light">
              <span>02</span>
              <p>Nuestras cosas ricas</p>
            </div>
            <div>
              <h2 id="products-title">Siempre hay algo para <em>tentarte</em></h2>
              <p>
                Clásicos que todos aman, sabores especiales y muchas opciones para
                descubrir.
              </p>
            </div>
          </div>

          <div className="product-groups">
            <article className="product-group product-group-main">
              <div className="product-group-title">
                <span>Nuestros clásicos</span>
                <h3>Alfajores</h3>
              </div>
              <ul className="flavor-list">
                {alfajores.map((flavor, index) => (
                  <li
                    className={flavor.startsWith("Y muchas") ? "list-more" : undefined}
                    key={flavor}
                  >
                    <span>
                      {flavor.startsWith("Y muchas")
                        ? "+"
                        : String(index + 1).padStart(2, "0")}
                    </span>
                    {flavor}
                  </li>
                ))}
              </ul>
            </article>

            <article className="product-group product-group-side">
              <div className="product-group-title">
                <span>Para acompañar</span>
                <h3>Otras cosas ricas</h3>
              </div>
              <ul className="treat-list">
                {otherTreats.map((treat) => (
                  <li
                    className={treat.startsWith("Y muchas") ? "treat-more" : undefined}
                    key={treat}
                  >
                    {treat}
                  </li>
                ))}
              </ul>
              <div className="vegan-note">
                <span aria-hidden="true">V</span>
                <div>
                  <p>También a elección</p>
                  <h4>Versiones veganas</h4>
                  <p>
                    Para incluir a todos tus invitados — o para elegir algo rico
                    para vos.
                  </p>
                </div>
              </div>
              <div className="vegan-note savory-note">
                <span aria-hidden="true">S</span>
                <div>
                  <p>También hacemos</p>
                  <h4>Opciones saladas</h4>
                  <p>
                    Preparadas a pedido para sumar algo distinto a tu mesa o
                    evento. Consultanos por las opciones disponibles.
                  </p>
                </div>
              </div>
              <p className="product-help">
                La lista sigue: consultanos por más variedades. Si no sabés cuál
                elegir, te ayudamos a preparar una selección irresistible.
              </p>
              <a
                className="button button-cream"
                href={whatsappUrl(whatsappMessages.order)}
                target="_blank"
                rel="noreferrer"
              >
                Quiero hacer mi pedido <Arrow />
              </a>
            </article>
          </div>
        </section>

        <section className="events section-pad" id="eventos" aria-labelledby="events-title">
          <div className="events-copy">
            <div className="section-kicker">
              <span>03</span>
              <p>Celebrar juntos</p>
            </div>
            <p className="script-note">Momentos compartidos</p>
            <h2 id="events-title">El lado más dulce de tu evento</h2>
            <p>
              Cumpleaños, casamientos, reuniones, celebraciones o encuentros
              especiales: preparamos pedidos pensados para la cantidad de
              invitados y el estilo de cada ocasión. Una mesa llena de sabores
              variados no solamente se disfruta, también se convierte en una de
              las partes más recordadas del evento.
            </p>
            <a
              className="button button-primary"
              href={whatsappUrl(whatsappMessages.event)}
              target="_blank"
              rel="noreferrer"
            >
              Consultar para mi evento <Arrow />
            </a>
          </div>

          <div className="events-panel" aria-label="Opciones para eventos">
            <p className="events-panel-label">Podemos preparar</p>
            <ul>
              {eventUses.map((use, index) => (
                <li key={use}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {use}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="fairs" id="ferias" aria-labelledby="fairs-title">
          <div className="fair-ribbon" aria-hidden="true">
            <span>DOLORES</span><i>♡</i><span>FERIAS</span><i>♡</i><span>ENCUENTROS</span><i>♡</i>
          </div>
          <div className="fair-content section-pad">
            <div className="fair-mark" aria-hidden="true">DT</div>
            <div className="fair-copy">
              <div className="section-kicker">
                <span>04</span>
                <p>También en persona</p>
              </div>
              <h2 id="fairs-title">Nos encontrás en las ferias</h2>
              <p>
                Dulcería Toddie tiene presencia en las ferias y encuentros de
                Dolores y la zona. Allí podés conocer nuestra variedad, elegir tus
                favoritos y llevarte algo rico para disfrutar en el momento o
                compartir en casa.
              </p>
              <div className="fair-follow">
                <p>
                  Seguinos en Instagram para conocer nuestras próximas fechas,
                  novedades y todo lo que vamos preparando.
                </p>
                <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
                  {siteConfig.instagramHandle} <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="gallery section-pad" id="galeria" aria-labelledby="gallery-title">
          <div className="gallery-heading">
            <div className="section-kicker">
              <span>05</span>
              <p>Un vistazo</p>
            </div>
            <div>
              <p className="script-note">Así se ve Toddie</p>
              <h2 id="gallery-title">Preparados para tentar</h2>
            </div>
            <p>Productos, pedidos y encuentros que disfrutamos preparar.</p>
          </div>

          {galleryImages.length > 0 ? (
            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <button
                  className="gallery-item"
                  type="button"
                  key={image.src}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Ampliar: ${image.alt}`}
                >
                  <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                  <span aria-hidden="true">Ampliar ↗</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="gallery-empty">
              <span className="gallery-empty-mark" aria-hidden="true">♡</span>
              <div>
                <p className="gallery-empty-label">La cocina está en movimiento</p>
                <h3>Muy pronto, más cosas ricas por acá.</h3>
                <p>
                  Mientras tanto, encontrá los pedidos y novedades más recientes en
                  nuestro Instagram.
                </p>
              </div>
              <a className="text-link" href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
                Ver Instagram <Arrow />
              </a>
            </div>
          )}
        </section>

        <section className="instagram section-pad" aria-labelledby="instagram-title">
          <div className="instagram-card">
            <div className="instagram-handle">
              <div className="instagram-avatar">
                <img src="/images/logo.png" alt="" width="80" height="80" loading="lazy" />
              </div>
              <div>
                <p>{siteConfig.instagramHandle}</p>
                <h2 id="instagram-title">Mirá lo último de Toddie</h2>
              </div>
            </div>
            <p className="instagram-copy">
              Mirá lo último de Toddie: nuevas tandas, pedidos, ferias y todo lo
              rico que vamos preparando.
            </p>
            <div className="instagram-actions">
              <a
                className="button button-cream"
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
              >
                Ver publicaciones <Arrow />
              </a>
              <a
                className="text-link text-link-light"
                href={siteConfig.instagramStoriesUrl}
                target="_blank"
                rel="noreferrer"
              >
                Ver historias <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contacto" aria-labelledby="contact-title">
          <div className="contact-title-wrap">
            <p className="script-note">¿Hablamos?</p>
            <h2 id="contact-title">¿Qué te gustaría probar hoy?</h2>
          </div>
          <div className="contact-details">
            <p>
              Contanos qué estás buscando y armamos una opción para disfrutar,
              regalar o compartir.
            </p>
            <a
              className="button button-primary"
              href={whatsappUrl()}
              target="_blank"
              rel="noreferrer"
            >
              Escribir por WhatsApp <Arrow />
            </a>
            <div className="contact-grid">
              <div><span>Instagram</span><a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">{siteConfig.instagramHandle}</a></div>
              <div><span>Correo</span><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div>
              <div><span>Estamos en</span><p>{siteConfig.location}</p></div>
              <div><span>Pedidos</span><p>Particulares y propuestas para eventos.</p></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a className="footer-brand" href="#inicio">
            <img src="/images/logo.png" alt="Logo de Dulcería Toddie" width="112" height="112" loading="lazy" />
          </a>
          <p>Dulcería Toddie <span>—</span> Dolores, Buenos Aires</p>
          <nav aria-label="Navegación del pie">
            <a href="#inicio">Inicio</a>
            {navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
            <a href={`mailto:${siteConfig.email}`}>Correo</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <small>© {new Date().getFullYear()} Dulcería Toddie. Hecho con cariño en Dolores.</small>
          <span className="fiscal-placeholder">Espacio reservado para Data Fiscal ARCA</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Pedir por WhatsApp"
      >
        <span aria-hidden="true">✦</span>
        <span>Pedí por<br /><strong>WhatsApp</strong></span>
      </a>

      {activeImage !== null && galleryImages[activeImage] ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Visor de galería" onClick={() => setActiveImage(null)}>
          <button className="lightbox-close" type="button" onClick={() => setActiveImage(null)} aria-label="Cerrar visor">×</button>
          {galleryImages.length > 1 ? (
            <button className="lightbox-arrow lightbox-prev" type="button" onClick={(event) => { event.stopPropagation(); setActiveImage((activeImage - 1 + galleryImages.length) % galleryImages.length); }} aria-label="Imagen anterior">←</button>
          ) : null}
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={galleryImages[activeImage].src} alt={galleryImages[activeImage].alt} />
            <figcaption>{galleryImages[activeImage].alt}</figcaption>
          </figure>
          {galleryImages.length > 1 ? (
            <button className="lightbox-arrow lightbox-next" type="button" onClick={(event) => { event.stopPropagation(); setActiveImage((activeImage + 1) % galleryImages.length); }} aria-label="Imagen siguiente">→</button>
          ) : null}
        </div>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
