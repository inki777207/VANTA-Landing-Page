import { useEffect, useRef, useState } from "react";

const products = [
  {
    name: "Oversized costume",
    price: 120,
    image: "/images/product-coat.jpg",
    alt: "Model wearing a sculptural black oversized coat",
  },
  {
    name: "Glossy pants",
    price: 67,
    image: "/images/product-pants.jpg",
    alt: "Editorial portrait in glossy black trousers",
  },
  {
    name: "Oversized bag",
    price: 26,
    image: "/images/product-bag.jpg",
    alt: "Model carrying an oversized black bag",
  },
];

function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? " brand--footer" : ""}`} href="#top" aria-label="VANTA home">
      VANTA
    </a>
  );
}

function Header({ bagCount }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${menuOpen ? " site-header--menu-open" : ""}`}>
      <Brand />
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav className={`main-nav${menuOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
        <a href="#collection" onClick={closeMenu}>Collection</a>
        <a href="#story" onClick={closeMenu}>About</a>
        <a href="#collection-grid" onClick={closeMenu}>Shop</a>
      </nav>
      <nav className={`utility-nav${menuOpen ? " utility-nav--open" : ""}`} aria-label="Shopping">
        <a href="#collection-grid" onClick={closeMenu}>Search</a>
        <a
          href="#collection"
          onClick={closeMenu}
          aria-label={`Shopping bag, ${bagCount} ${bagCount === 1 ? "item" : "items"}`}
        >
          Bag ({bagCount})
        </a>
      </nav>
    </header>
  );
}

function Hero({ bagCount }) {
  return (
    <section className="hero" id="top">
      <Header bagCount={bagCount} />
      <div className="hero-image">
        <img src="/images/hero.jpg" alt="Black-and-white portrait from the VANTA campaign" />
      </div>
      <div className="hero-copy">
        <p className="eyebrow">VANTA — AUTUMN / WINTER 2026</p>
        <h1>The New Classic</h1>
        <p className="hero-description">
          Autumn/Winter 2026. A new perspective on everyday essentials.
        </p>
        <a className="button button--light" href="#collection">Discover the collection</a>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.alt} loading="lazy" />
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.price} $</p>
      </div>
      <button className="button button--outline" type="button" onClick={() => onAdd(product)}>
        Add to bag
      </button>
    </article>
  );
}

function Collection({ onAdd }) {
  return (
    <section className="collection" id="collection">
      <div className="section-heading">
        <h2>New collection</h2>
        <a href="#collection-grid">View all pieces</a>
      </div>
      <div className="product-grid" id="collection-grid">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="story" id="story">
      <div className="story-copy">
        <p className="eyebrow">THE VANTA PERSPECTIVE</p>
        <h2>Built to be worn every day</h2>
        <p>
          Considered silhouettes. Uncompromising materials. Pieces that move with you,
          beyond the season. This is the new everyday.
        </p>
        <a className="button button--light" href="#footer">Read the story</a>
      </div>
      <div className="story-image">
        <img src="/images/story.jpg" alt="Black-and-white VANTA campaign portrait" loading="lazy" />
      </div>
    </section>
  );
}

function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(event) {
    event.preventDefault();
    setSubscribed(true);
  }

  return (
    <footer className="footer" id="footer">
      <div className="footer-columns">
        <div className="footer-column footer-brand">
          <p className="footer-label">Brand</p>
          <Brand footer />
          <p>A new perspective on everyday essentials.</p>
        </div>
        <div className="footer-column">
          <p className="footer-label">Contact</p>
          <a href="mailto:hello@vanta.studio">Contact us</a>
          <a href="#footer">Shipping &amp; returns</a>
          <a href="#footer">Client services</a>
        </div>
        <div className="footer-column">
          <p className="footer-label">Follow</p>
          <a href="#footer">Instagram</a>
          <a href="#footer">TikTok</a>
          <a href="#footer">YouTube</a>
        </div>
        <div className="footer-column newsletter">
          <p className="footer-label">Newsletter</p>
          <p className="newsletter-title">Be first. Stay timeless.</p>
          <p>Collection releases, stories and a closer look at VANTA.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" name="email" type="email" placeholder="Email address" required />
            <button className="button button--light" type="submit">
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>
      <div className="footer-legal">
        <p>VANTA is a fictional brand for a design study, not an official campaign.</p>
        <p>AW 2026</p>
      </div>
    </footer>
  );
}

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [notice, setNotice] = useState(null);
  const noticeId = useRef(0);

  useEffect(() => {
    if (!notice) return undefined;

    const timeoutId = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(timeoutId);
  }, [notice]);

  function addToBag(product) {
    setCartItems((items) => [...items, product]);
    noticeId.current += 1;
    setNotice({ id: noticeId.current, message: `${product.name} added to bag!` });
  }

  return (
    <>
      <Hero bagCount={cartItems.length} />
      <main>
        <Collection onAdd={addToBag} />
        <Story />
      </main>
      <Footer />
      <div className="cart-notice" role="status" aria-live="polite" aria-atomic="true">
        {notice && <span key={notice.id}>{notice.message}</span>}
      </div>
    </>
  );
}
