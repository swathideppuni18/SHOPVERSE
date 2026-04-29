import { Link } from "react-router-dom";

function AboutPage() {
  return (
    <section className="about-page">
      <div className="about-hero">
        <div className="about-copy about-copy-large">
          <span className="eyebrow">Curated ecommerce experience</span>
          <h2>Shop with confidence. Discover products with style.</h2>
          <p>
            Sales Savvy is designed as a modern ecommerce storefront with a clean buying journey,
            secure checkout, and a polished landing page that introduces the brand before the shopping
            begins.
          </p>

          <div className="about-actions">
            <Link to="/products" className="primary-link">
              Start shopping
            </Link>
            <Link to="/signup" className="ghost-btn link-btn">
              Create your account
            </Link>
          </div>

          <div className="about-metrics">
            <div>
              <strong>44+</strong>
              <span>Curated products</span>
            </div>
            <div>
              <strong>JWT</strong>
              <span>Secure sign-in and checkout</span>
            </div>
            <div>
              <strong>Smart</strong>
              <span>Category and rating filters</span>
            </div>
          </div>
        </div>

        <div className="about-card spotlight-card">
          <span className="spotlight-badge">What this page says</span>
          <h3>Our ecommerce page is built to feel premium from the first glance.</h3>
          <p>
            It introduces the store, explains the shopping experience, and gives customers a clear next
            step into the catalog without making them hunt for information.
          </p>

          <div className="spotlight-list">
            <div>
              <strong>01</strong>
              <span>Brand-first hero section</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Clear explanation of the store</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Direct route to the shop</span>
            </div>
          </div>
        </div>
      </div>

      <div className="about-section-heading">
        <span className="eyebrow eyebrow-soft">About our ecommerce page</span>
        <h3>What is Sales Savvy about?</h3>
        <p>
          Sales Savvy is an online shopping experience made for people who want a simple, modern way to
          browse products, compare choices, and complete purchases quickly.
        </p>
      </div>

      <div className="about-story-grid">
        <div className="about-card feature-card">
          <h3>Curated shopping, not clutter</h3>
          <p>
            The catalog is organized with categories, search, rating filters, and sorting so customers can
            find the right product faster.
          </p>
        </div>
        <div className="about-card feature-card">
          <h3>Secure customer journey</h3>
          <p>
            Login, cart, checkout, and order history are protected with JWT-based authentication and role
            checks.
          </p>
        </div>
        <div className="about-card feature-card">
          <h3>Built for growth</h3>
          <p>
            The storefront is ready for promotions, reviews, analytics, and more advanced ecommerce
            features later.
          </p>
        </div>
      </div>

      <div className="about-lower-grid">
        <div className="about-card about-highlight-panel">
          <span className="spotlight-badge">Why shoppers stay</span>
          <h3>Clean visuals, quick actions, and a checkout path that feels effortless.</h3>
          <ul className="about-checklist">
            <li>Easy browsing from the homepage to the shop</li>
            <li>Category-focused discovery with rating cues</li>
            <li>Fast add-to-cart and checkout flow</li>
            <li>Account and order tracking for repeat customers</li>
          </ul>
        </div>

        <div className="about-card about-highlight-panel accent-panel">
          <span className="spotlight-badge">For administrators</span>
          <h3>The backend also supports product and order management.</h3>
          <p>
            Admin users can manage products and update order status, so the store is not only customer
            facing but also practical for operations.
          </p>
          <div className="about-actions compact-actions">
            <Link to="/products" className="primary-link">
              View products
            </Link>
            <Link to="/admin" className="ghost-btn link-btn">
              Admin area
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;