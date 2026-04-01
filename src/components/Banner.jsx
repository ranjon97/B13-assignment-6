function Banner() {
  return (
    <section className="banner" id="banner">
      <div className="container">
        <div className="banner-inner">
          <div className="banner-content">
            <div className="banner-badge">
              <img
              src="/images/circle.svg"
              alt="circle"
              className="circle -icon"
              onError={(e) => {
                e.target.src = '/images/circle.svg';
                e.target.onerror = null;
              }}
            />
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
                <img
                  src="/images/Play.svg"
                  alt="circle"
                  className="play -icon"
                  onError={(e) => {
                    e.target.src = '/images/Play.svg';
                    e.target.onerror = null;
                  }}
                />
                Watch Demo
              </button>
            </div>
          </div>

          {/* Banner image: put your photo as public/images/banner.jpg */}
          <div className="banner-image">
            <img
              src="/images/herobaner1.png"
              alt="Supercharge your digital workflow"
              className="banner-img"
              onError={(e) => {
                e.target.src = '/images/herobaner1.png';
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
