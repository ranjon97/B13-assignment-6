function Cta() {
  return (
    <section className="cta-section">
      <div className="container">
        <h2 className="cta-title">Ready To Transform Your Workflow?</h2>
        <p className="cta-desc">
          Join thousands of professionals who are already using Digitools to work smarter.<br />
          Start your free trial today.
        </p>

        <div className="cta-buttons">
          <button className="cta-btn-white" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
            Explore Products
          </button>
          <button className="cta-btn-outline" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}>
            View Pricing
          </button>
        </div>

        <p className="cta-fine">14-day free trial &middot; No credit card required &middot; Cancel anytime</p>
      </div>
    </section>
  );
}

export default Cta;
