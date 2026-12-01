function Banner() {
  return (
    <section className="banner" id="home">
      <div className="banner-content">
        <p className="banner-tag">
          ✦ ELEVATE YOUR EVERYDAY
        </p>

        <h1>
          Style Redefined
          <br />
          <em>for You.</em>
        </h1>

        <p className="banner-description">
          Discover a world of elegance with our exclusive
          collection of fashion, accessories and lifestyle
          essentials. Bring style and quality into every moment.
        </p>

        <a href="#products" className="banner-button">
          Shop Now <span>→</span>
        </a>

        <div className="banner-features">
          <span>✦ Premium Collection</span>
          <span>✦ Timeless Style</span>
        </div>
      </div>

      <div className="banner-visual">
        <div className="banner-shape"></div>

        <img
          className="showcase-main"
          src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800"
          alt="Fashion handbag"
        />

        <img
          className="showcase-watch"
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"
          alt="Elegant watch"
        />

        <img
          className="showcase-sunglasses"
          src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300"
          alt="Stylish sunglasses"
        />

        <div className="discount-badge">
          <small>UP TO</small>
          <strong>50%</strong>
          <small>OFF</small>
        </div>

        <div className="showcase-caption">
          <strong>THE STYLE EDIT</strong>
          <p>Elegance in every detail.</p>
        </div>
      </div>
    </section>
  );
}

export default Banner;
