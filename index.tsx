import React, { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

const productData = {
    'bread': [
        { id: 'b1', name: 'Japanese Style White Bread', weight: '500g', packaging: '1X1', description: 'Incredibly soft and fluffy with a hint of sweetness, our Shokupan is perfect for toast, sandwiches, and creating a memorable breakfast experience.', image: 'https://images.unsplash.com/photo-1598373182133-52452f7691ef?q=80&w=2960&auto=format&fit=crop', category: 'Bread' },
        { id: 'b2', name: 'Wholemeal Bread', weight: '500g', packaging: '1X1', description: 'A hearty and nutritious loaf made with 100% whole wheat flour, offering a rich, nutty flavor that pairs perfectly with both sweet and savory toppings.', image: 'https://images.unsplash.com/photo-1584517188264-42c264a75a74?q=80&w=2787&auto=format&fit=crop', category: 'Bread' },
        { id: 'b3', name: 'Sour Dough Bread', weight: '500g', packaging: '1X1', description: 'Classic sourdough with a tangy flavor, chewy crumb, and a deeply caramelized, crisp crust. A true artisan delight for any connoisseur.', image: 'https://images.unsplash.com/photo-1534620808146-d33834a82b41?q=80&w=2856&auto=format&fit=crop', category: 'Bread' },
    ],
    'bread-roll': [
        { id: 'br1', name: 'Brioche Buns', weight: '110g', packaging: '1X4', description: 'Light, airy, and rich with butter and egg, these brioche buns are the perfect vessel for gourmet burgers or breakfast sandwiches.', image: 'https://images.unsplash.com/photo-1610444337294-4215f79a3b7c?q=80&w=2787&auto=format&fit=crop', category: 'Bread Roll' },
        { id: 'br2', name: 'Ciabatta Rolls', weight: '110g', packaging: '1X6', description: 'Rustic Italian rolls with a crisp crust and an open, airy crumb. Ideal for dipping in olive oil or for hearty sandwiches.', image: 'https://images.unsplash.com/photo-1623334044393-5197a18f8e87?q=80&w=2787&auto=format&fit=crop', category: 'Bread Roll' },
    ],
    'viennoiserie': [
        { id: 'v1', name: 'Classic Croissant', weight: '50g', packaging: '1X12', description: 'Flaky, buttery, and golden-brown, our classic croissant is a masterpiece of lamination, offering layers of delicate pastry.', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=2787&auto=format&fit=crop', category: 'Viennoiserie' },
    ],
    'muffins-cakes': [
        { id: 'mc1', name: 'Blueberry Muffin', weight: '110g', packaging: '1X6', description: 'A moist and tender muffin bursting with juicy blueberries and a hint of lemon zest, topped with a crunchy sugar crust.', image: 'https://images.unsplash.com/photo-1607958996333-181a33182834?q=80&w=2727&auto=format&fit=crop', category: 'Muffins & Madeira Cakes' },
    ],
    'cakes': [
        { id: 'c1', name: 'Basque Cheesecake', weight: '1kg', packaging: '1X1', description: 'A rich, crustless cheesecake with a beautifully caramelized top and a creamy, melt-in-your-mouth interior.', image: 'https://images.unsplash.com/photo-1624726175526-35b824d5b63c?q=80&w=2787&auto=format&fit=crop', category: 'Cakes' },
    ]
};
const categories = [
    { key: 'bread', name: 'Bread' },
    { key: 'bread-roll', name: 'Bread Roll' },
    { key: 'viennoiserie', name: 'Viennoiserie' },
    { key: 'muffins-cakes', name: 'Muffins & Madeira Cakes' },
    { key: 'cakes', name: 'Cakes' }
];
const weights = ['40g', '50g', '110g', '250g', '280g', '500g', '1kg'];
const packagings = ['1X1', '1X4', '1X6', '1X12'];

const App = () => {
    const [page, setPage] = useState('home'); // 'home', 'catalog', 'detail'
    const [selectedProduct, setSelectedProduct] = useState(null);

    const navigateTo = (targetPage, product = null) => {
        setPage(targetPage);
        setSelectedProduct(product);
        window.scrollTo(0, 0);
    };

    const renderPage = () => {
        switch (page) {
            case 'catalog':
                return <ProductCatalogPage onNavigate={navigateTo} />;
            case 'detail':
                return <ProductDetailPage product={selectedProduct} onNavigate={navigateTo} />;
            case 'home':
            default:
                return <HomePage onNavigate={navigateTo} />;
        }
    };

    return (
        <>
            <Header onNavigate={navigateTo} />
            <main>{renderPage()}</main>
        </>
    );
};

const Header = ({ onNavigate }) => (
    <header className="sticky-nav" aria-label="Main Navigation">
        <div className="logo" onClick={() => onNavigate('home')} style={{ cursor: 'pointer' }}>
            Bikaji Artisan Bakes
        </div>
        <nav>
            <a href="#products" onClick={(e) => { e.preventDefault(); onNavigate('catalog'); }}>Products</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); onNavigate('home'); setTimeout(() => document.getElementById('about')?.scrollIntoView(), 0); }}>About Us</a>
            <a href="#b2b">B2B Partnership</a>
        </nav>
        <a href="#contact" className="cta-button nav-cta">Contact Us</a>
    </header>
);

// --- HOME PAGE COMPONENTS ---
const HomePage = ({ onNavigate }) => (
    <>
        <HeroSection onNavigate={onNavigate} />
        <AboutSection />
        <ProductSection onNavigate={onNavigate} />
    </>
);

const HeroSection = ({ onNavigate }) => (
  <section className="hero" aria-labelledby="hero-heading">
    <div className="hero-overlay">
      <div className="hero-content">
        <h1 id="hero-heading">Bikaji Artisan Bakes</h1>
        <h2>Curated for Connoisseurs, Crafted for Excellence</h2>
        <p>
          With a heritage of artisanal mastery, Bikaji offers an exclusive range of baked goods for our B2B partners. We blend timeless tradition with modern sophistication to elevate your offerings.
        </p>
        <a href="#products" className="cta-button hero-cta" onClick={(e) => { e.preventDefault(); onNavigate('catalog'); }}>Explore Our Range</a>
      </div>
    </div>
  </section>
);

const AboutSection = () => {
  const carouselImages = [
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2787&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=2850&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=2938&auto=format&fit=crop'
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % carouselImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [carouselImages.length]);

  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="about-image"></div>
      <div className="about-content">
        <h2 id="about-heading">Our Story</h2>
        <p className="about-text">
          Founded on the principles of quality and tradition, Bikaji Artisan Bakes began as a family-owned patisserie dedicated to time-honored recipes. Today, we extend our passion to discerning B2B clients, providing handcrafted excellence at scale.
        </p>
        <div className="timeline">
          <h3 className="timeline-heading">Our Journey</h3>
          <div className="timeline-item"><h4>1988 - The Beginning</h4><p>Our founder, Dev Bikaji, opens the first bakery...</p></div>
          <div className="timeline-item"><h4>2005 - B2B Expansion</h4><p>Bikaji begins its first partnership...</p></div>
          <div className="timeline-item"><h4>2023 - Innovating Tradition</h4><p>We launch our state-of-the-art baking facility...</p></div>
        </div>
        <div className="carousel-container" aria-label="A glimpse into our world">
          {carouselImages.map((src, index) => (
            <img key={src} src={src} alt={`Bikaji bakery scene ${index + 1}`} className={`carousel-image ${index === currentImageIndex ? 'active' : ''}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductSection = ({ onNavigate }) => {
  const productCategories = [
    { title: 'Artisanal Breads', image: 'https://images.unsplash.com/photo-1578964720934-087042071720?q=80&w=2787&auto=format&fit=crop', link: '#breads' },
    { title: 'Gourmet Bread Rolls', image: 'https://images.unsplash.com/photo-1621641152061-9f7e8a93cb33?q=80&w=2787&auto=format&fit=crop', link: '#rolls' },
    { title: 'Classic Viennoiserie', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=2865&auto=format&fit=crop', link: '#viennoiserie' },
    { title: 'Muffins & Cakes', image: 'https://images.unsplash.com/photo-1579306240954-325bde78f16b?q=80&w=2800&auto=format&fit=crop', link: '#cakes' }
  ];

  return (
    <section id="products" className="product-section" aria-labelledby="products-heading">
      <h2 id="products-heading">Our Collections</h2>
      <div className="product-grid">
        {productCategories.map((category, index) => (
          <div key={index} className="product-card" onClick={() => onNavigate('catalog')}>
            <div className="product-card-image"><img src={category.image} alt={category.title} /></div>
            <div className="product-card-content">
              <h3>{category.title}</h3>
              <span className="product-card-link">View Collection</span>
            </div>
          </div>
        ))}
      </div>
      <div className="view-more-container">
        <button onClick={() => onNavigate('catalog')} className="cta-button view-more-btn">View More Products</button>
      </div>
    </section>
  );
};

// --- PRODUCT CATALOG PAGE ---
const ProductCatalogPage = ({ onNavigate }) => {
    const [activeCategory, setActiveCategory] = useState('bread');
    const displayedProducts = productData[activeCategory] || [];

    return (
        <div className="page-fade-in">
            <section className="catalog-hero" aria-labelledby="catalog-heading">
                <div className="hero-overlay">
                    <div className="hero-content">
                        <h1 id="catalog-heading">Our Artisan Collection</h1>
                        <h2>Crafted for Connoisseurs, Delivered for Professionals.</h2>
                    </div>
                </div>
            </section>
            
            <section className="catalog-controls" aria-label="Product Filtering Controls">
                 <div className="search-bar">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M10,18a8,8,0,1,1,8-8A8,8,0,0,1,10,18ZM10,4a6,6,0,1,0,6,6A6,6,0,0,0,10,4Z"/><path d="M21,21a1,1,0,0,1-.71-.29l-4-4a1,1,0,0,1,1.42-1.42l4,4a1,1,0,0,1,0,1.42A1,1,0,0,1,21,21Z"/></svg>
                    <input type="text" placeholder="Search Products..." />
                </div>
                <div className="category-tabs">
                    {categories.map(cat => (
                        <button key={cat.key} className={`category-tab ${activeCategory === cat.key ? 'active' : ''}`} onClick={() => setActiveCategory(cat.key)}>
                            {cat.name}
                        </button>
                    ))}
                </div>
            </section>

            <div className="catalog-layout">
                <aside className="filter-sidebar">
                    <h3>Refine Your Selection</h3>
                    <div className="filter-group">
                        <h4>By Weight</h4>
                        {weights.map(w => (
                            <label key={w}><input type="checkbox" /> {w}</label>
                        ))}
                    </div>
                    <div className="filter-group">
                        <h4>By Packaging</h4>
                        {packagings.map(p => (
                             <label key={p}><input type="checkbox" /> {p}</label>
                        ))}
                    </div>
                </aside>

                <section className="catalog-product-grid" aria-live="polite">
                    {displayedProducts.map(product => (
                         <div key={product.id} className="catalog-product-card" onClick={() => onNavigate('detail', product)}>
                             <div className="catalog-product-image">
                                 <img src={product.image} alt={product.name} />
                                 <div className="catalog-card-overlay">
                                     <span className="cta-button">View Details</span>
                                 </div>
                             </div>
                             <div className="catalog-product-content">
                                 <h4>{product.name}</h4>
                                 <p>{product.weight.toUpperCase()} &bull; {product.packaging.toUpperCase()}</p>
                                 <span>{product.description.substring(0, 70)}...</span>
                             </div>
                         </div>
                    ))}
                </section>
            </div>
             <div className="view-more-container">
                <button className="cta-button view-more-btn">Load More Products</button>
            </div>
        </div>
    );
};

// --- PRODUCT DETAIL PAGE ---
const ProductDetailPage = ({ product, onNavigate }) => {
    if (!product) return null;
    
    const relatedProducts = Object.values(productData)
        .flat()
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    return (
        <div className="page-fade-in">
            <section className="detail-layout">
                <div className="detail-image-container">
                    <img src={product.image} alt={product.name} />
                </div>
                <div className="detail-info">
                    <h1>{product.name}</h1>
                    <p className="detail-meta">
                        {product.weight.toUpperCase()} &bull; {product.packaging.toUpperCase()} &bull; 
                        <span className="detail-category-link" onClick={() => onNavigate('catalog')}>
                             {product.category}
                        </span>
                    </p>
                    <p className="detail-description">{product.description}</p>
                    <button className="cta-button detail-cta-button">Add to Inquiry</button>
                </div>
            </section>
            
            {relatedProducts.length > 0 && (
                 <section className="related-products">
                    <h2>You Might Also Like</h2>
                    <div className="related-products-carousel">
                        {relatedProducts.map(rp => (
                            <div key={rp.id} className="related-product-card" onClick={() => onNavigate('detail', rp)}>
                                <img src={rp.image} alt={rp.name} />
                                <h4>{rp.name}</h4>
                                <span className="related-card-link">View Details</span>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};


const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
