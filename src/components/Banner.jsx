function Banner() {
  return (
    <section className="banner" id="banner">
      <div className="container">
        <div className="banner-inner">
          <div className="banner-content">
            <div className="banner-badge">
              <span className="banner-badge-dot" />
              <span>New: AI-Powered Tools Available</span>
            </div>

            <h1 className="banner-title">
              Supercharge Your<br />Digital Workflow
            </h1>

            <p className="banner-desc">
              Access premium AI tools, design assets, templates, and productivity
              software—all in one place. Start creating faster today.
            </p>
            <span className="banner-desc-link">Explore Products</span>

            <div className="banner-buttons">
              <button
                className="btn-primary"
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Products
              </button>
              <button className="btn-outline-dark">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                Watch Demo
              </button>
            </div>
          </div>

          {/* Banner image: put your photo as public/images/banner.jpg */}
          <div className="banner-image">
            <img
              src="/images/banner.jpg"
              alt="Supercharge your digital workflow"
              className="banner-img"
              onError={(e) => {
                e.target.src = '/images/banner-placeholder.svg';
                e.target.onerror = null;
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
