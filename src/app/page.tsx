"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";

const categories = [
  "All Furniture",
  "Living Room",
  "Bedroom",
  "Dining",
  "Office",
  "Outdoor",
  "Custom Made",
];

const products = [
  {
    id: 1,
    name: "The Kensington Sofa",
    category: "Living Room",
    price: 125000,
    oldPrice: null,
    label: "BESTSELLER",
    image: "photo-1555041469-a586c61ea9bc",
  },
  {
    id: 2,
    name: "Walnut Dining Table",
    category: "Dining",
    price: 89500,
    oldPrice: null,
    label: "NEW ARRIVAL",
    image: "photo-1600210492486-724fe5c67fb0",
  },
  {
    id: 3,
    name: "The Heritage Bed",
    category: "Bedroom",
    price: 145000,
    oldPrice: null,
    label: "POPULAR",
    image: "photo-1505693416388-ac5ce068fe85",
  },
  {
    id: 4,
    name: "Minimalist Accent Chair",
    category: "Living Room",
    price: 38500,
    oldPrice: 45000,
    label: "SPECIAL OFFER",
    image: "photo-1567538096630-e0c55bd6374c",
  },
  {
    id: 5,
    name: "Executive Workstation",
    category: "Office",
    price: 68000,
    oldPrice: null,
    label: "CRAFTED DESIGN",
    image: "photo-1497366754035-f200968a6e72",
  },
  {
    id: 6,
    name: "Natural Wood Coffee Table",
    category: "Living Room",
    price: 29500,
    oldPrice: null,
    label: "NEW ARRIVAL",
    image: "photo-1499933374294-4584851497cc",
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(price);
}

function photo(id: string, width = 900) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
}

export default function Home() {
  const [category, setCategory] = useState("All Furniture");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All Furniture" ||
        product.category === category;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const addToCart = (id: number) => {
    setCart((previous) => [...previous, id]);
  };

  const toggleSaved = (id: number) => {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const whatsappMessage = encodeURIComponent(
    "Hello Gold Wood, I would like to enquire about your furniture collection."
  );

  return (
    <main>
      <div className="announcement">
        <span>TIMELESS DESIGN. EXCEPTIONAL CRAFTSMANSHIP.</span>
        <span className="announcement-right">
          Discover the Gold Wood experience <ArrowUpRight size={13} />
        </span>
      </div>

      <header className="header">
        <a href="#" className="brand" aria-label="Gold Wood homepage">
          <span className="brand-name">GOLD WOOD<span>.</span></span>
          <span className="brand-caption">FURNITURE & INTERIORS</span>
        </a>

        <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`}>
          <a href="#" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="#craftsmanship" onClick={() => setMenuOpen(false)}>Custom Furniture</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <div className="header-actions">
          <a href="#shop" className="icon-button" aria-label="Search products">
            <Search size={20} strokeWidth={1.5} />
          </a>
          <button className="icon-button cart-button" aria-label={`Shopping bag, ${cart.length} items`}>
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="cart-count">{cart.length}</span>
          </button>
          <button
            className="mobile-menu icon-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow">
            <span className="eyebrow-line" />
            THE ART OF BEAUTIFUL LIVING
          </span>
          <h1>
            Make room for
            <br />
            <em>better living.</em>
          </h1>
          <p>
            Thoughtfully designed furniture. Beautifully crafted spaces.
            Discover pieces that make your house feel like home.
          </p>
          <div className="hero-buttons">
            <a href="#shop" className="button button-gold">
              EXPLORE COLLECTION <ArrowRight size={16} />
            </a>
            <a href="#craftsmanship" className="button button-outline">
              DISCOVER OUR STORY
            </a>
          </div>
          <div className="hero-note">
            <Sparkles size={15} />
            Furniture made for the way you live.
          </div>
        </div>
        <div className="hero-bottom">
          <span>01 — TIMELESS COLLECTIONS</span>
          <span>CRAFTED WITH PURPOSE · DESIGNED TO LAST</span>
        </div>
      </section>

      <section className="trust-strip">
        <div><span>01</span> Thoughtful Design</div>
        <div><span>02</span> Quality Craftsmanship</div>
        <div><span>03</span> Made for Your Space</div>
        <div><span>04</span> Personalised Solutions</div>
      </section>

      <section className="section categories-section" id="collections">
        <div className="section-heading">
          <div>
            <span className="eyebrow">EXPLORE OUR WORLD</span>
            <h2>Spaces, <em>beautifully furnished.</em></h2>
          </div>
          <a href="#shop" className="text-link">
            VIEW ALL COLLECTIONS <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="category-grid">
          <a href="#shop" className="category-card category-large"
            onClick={() => setCategory("Living Room")}>
            <div className="category-image" style={{backgroundImage: `url(${photo("photo-1600210492486-724fe5c67fb0", 1100)})`}} />
            <div className="category-info">
              <span>01 / RELAX & UNWIND</span>
              <h3>Living Room</h3>
              <span className="category-arrow"><ArrowUpRight size={20} /></span>
            </div>
          </a>
          <a href="#shop" className="category-card"
            onClick={() => setCategory("Bedroom")}>
            <div className="category-image" style={{backgroundImage: `url(${photo("photo-1616486338812-3dadae4b4ace", 850)})`}} />
            <div className="category-info">
              <span>02 / REST & RECHARGE</span>
              <h3>Bedroom</h3>
              <span className="category-arrow"><ArrowUpRight size={20} /></span>
            </div>
          </a>
          <a href="#shop" className="category-card"
            onClick={() => setCategory("Dining")}>
            <div className="category-image" style={{backgroundImage: `url(${photo("photo-1600607687939-ce8a6c25118c", 850)})`}} />
            <div className="category-info">
              <span>03 / GATHER & CONNECT</span>
              <h3>Dining</h3>
              <span className="category-arrow"><ArrowUpRight size={20} /></span>
            </div>
          </a>
          <a href="#shop" className="category-card"
            onClick={() => setCategory("Office")}>
            <div className="category-image" style={{backgroundImage: `url(${photo("photo-1497366754035-f200968a6e72", 850)})`}} />
            <div className="category-info">
              <span>04 / WORK IN STYLE</span>
              <h3>Office</h3>
              <span className="category-arrow"><ArrowUpRight size={20} /></span>
            </div>
          </a>
        </div>
      </section>

      <section className="section products-section" id="shop">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE GOLD WOOD EDIT</span>
            <h2>Considered pieces. <em>Lasting beauty.</em></h2>
            <p className="section-description">
              Explore furniture selected to bring comfort, character and
              timeless style into your space.
            </p>
          </div>
          <a href="#contact" className="text-link">
            NEED HELP CHOOSING? <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="shop-controls">
          <div className="category-tabs">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`category-tab ${category === item ? "active" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="product-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Find your furniture..."
              aria-label="Search furniture"
            />
            <SlidersHorizontal size={16} />
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <div
                  className="product-image"
                  style={{backgroundImage: `url(${photo(product.image, 800)})`}}
                />
                <span className="product-label">{product.label}</span>
                <button
                  className={`wishlist-button ${saved.includes(product.id) ? "saved" : ""}`}
                  onClick={() => toggleSaved(product.id)}
                  aria-label="Save product"
                >
                  <Heart size={19} fill={saved.includes(product.id) ? "currentColor" : "none"} />
                </button>
                <button
                  className="quick-add"
                  onClick={() => addToCart(product.id)}
                >
                  <ShoppingBag size={16} /> ADD TO BAG
                </button>
              </div>
              <div className="product-information">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <div className="product-pricing">
                  <strong>{formatPrice(product.price)}</strong>
                  {product.oldPrice && (
                    <del>{formatPrice(product.oldPrice)}</del>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="empty-products">
            <Search size={28} />
            <h3>No matching furniture found</h3>
            <p>Try another search or explore our full collection.</p>
            <button className="button button-dark" onClick={() => {
              setSearch("");
              setCategory("All Furniture");
            }}>CLEAR FILTERS</button>
          </div>
        )}

        <div className="center-action">
          <a href="#contact" className="button button-dark">
            EXPLORE MORE FURNITURE <ArrowRight size={16} />
          </a>
        </div>
        <p className="demo-disclaimer">
          Product listings and prices shown are illustrative demonstrations,
          not confirmed Gold Wood inventory or quotations.
        </p>
      </section>

      <section className="craft-section" id="craftsmanship">
        <div className="craft-image" />
        <div className="craft-content">
          <span className="eyebrow">MADE AROUND YOUR VISION</span>
          <h2>Your space.<br /><em>Your style.<br />Your furniture.</em></h2>
          <p>
            Have something special in mind? From bespoke dining tables
            to carefully designed wardrobes, explore furniture made
            around your space, needs and personal style.
          </p>
          <a
            className="button button-gold"
            href={`https://wa.me/?text=${encodeURIComponent("Hello Gold Wood, I would like to discuss a custom furniture project.")}`}
            target="_blank"
            rel="noreferrer"
          >
            DISCUSS A CUSTOM PROJECT <ArrowUpRight size={16} />
          </a>
          <span className="craft-caption">BESPOKE DESIGN · PERSONAL DETAIL · DISTINCTIVE SPACES</span>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="about-copy">
          <span className="eyebrow">A DIFFERENT WAY TO FURNISH</span>
          <h2>Furniture is more than what fills a room. <em>It&apos;s what makes it yours.</em></h2>
          <p>
            At Gold Wood, we believe beautiful spaces begin with thoughtful
            choices. We bring together furniture for everyday living,
            working, gathering and relaxing, alongside possibilities
            for made-to-measure creations.
          </p>
          <a href="#contact" className="text-link">
            GET TO KNOW GOLD WOOD <ArrowRight size={16} />
          </a>
        </div>
        <div className="about-image" />
      </section>

      <section className="custom-banner">
        <div>
          <span className="eyebrow">LET&apos;S CREATE SOMETHING BEAUTIFUL</span>
          <h2>Have a space in mind?</h2>
          <p>Tell us what you are looking for. Let&apos;s find the right furniture together.</p>
        </div>
        <a href="#contact" className="button button-gold">
          START A CONVERSATION <ArrowRight size={16} />
        </a>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#" className="brand footer-logo">
              <span className="brand-name">GOLD WOOD<span>.</span></span>
              <span className="brand-caption">FURNITURE & INTERIORS</span>
            </a>
            <p>
              Beautiful furniture. Thoughtful spaces.
              Discover a better way to furnish your world.
            </p>
          </div>
          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="#shop">Shop furniture</a>
            <a href="#collections">Collections</a>
            <a href="#craftsmanship">Custom furniture</a>
            <a href="#about">Our story</a>
          </div>
          <div className="footer-column">
            <h4>SHOP BY ROOM</h4>
            <a href="#shop">Living room</a>
            <a href="#shop">Bedroom</a>
            <a href="#shop">Dining</a>
            <a href="#shop">Office & outdoor</a>
          </div>
          <div className="footer-column">
            <h4>GET IN TOUCH</h4>
            <a href={`https://wa.me/?text=${whatsappMessage}`} target="_blank" rel="noreferrer">WhatsApp enquiries</a>
            <a href="#contact">Customer support</a>
            <a href="#contact">Delivery information</a>
            <a href="#contact">Custom orders</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 GOLD WOOD. ALL RIGHTS RESERVED.</span>
          <span>CRAFTED FOR BETTER LIVING.</span>
          <div><a href="#contact">PRIVACY</a><a href="#contact">TERMS</a></div>
        </div>
      </footer>

      {cart.length > 0 && (
        <div className="cart-notice" role="status">
          <Check size={17} />
          {cart.length} {cart.length === 1 ? "item" : "items"} added to your bag.
          <button onClick={() => setCart([])}>DISMISS</button>
        </div>
      )}
    </main>
  );
}