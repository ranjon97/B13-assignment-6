const plans = [
  {
    name: 'Starter',
    tagline: 'Perfect for getting started',
    price: 0,
    period: 'Month',
    features: [
      'Access to 10 free tools',
      'Basic templates',
      'Community support',
      '1 project per month',
    ],
    btnLabel: 'Get Started Free',
    btnClass: 'purple',
    featured: false,
  },
  {
    name: 'Pro',
    tagline: 'Best for professionals',
    price: 29,
    period: 'Month',
    features: [
      'Access to all premium tools',
      'Unlimited templates',
      'Priority support',
      'Unlimited projects',
      'Cloud sync',
      'Advanced analytics',
    ],
    btnLabel: 'Start Pro Trial',
    btnClass: 'white-btn',
    featured: true,
  },
  {
    name: 'Enterprise',
    tagline: 'For teams and businesses',
    price: 99,
    period: 'Month',
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
      'Custom branding',
    ],
    btnLabel: 'Contact Sales',
    btnClass: 'purple',
    featured: false,
  },
];

function Pricing() {
  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        <h2 className="section-title">Simple, Transparent Pricing</h2>
        <p className="section-subtitle">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <div key={plan.name} className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
              {plan.featured && (
                <span className="featured-badge-top">Most Popular</span>
              )}

              <div>
                <div className={`plan-name ${plan.featured ? 'white' : ''}`}>{plan.name}</div>
                <div className={`plan-tagline ${plan.featured ? 'white' : ''}`}>{plan.tagline}</div>
              </div>

              <div className="plan-price-row">
                <span className={`plan-currency ${plan.featured ? 'white' : ''}`}>$</span>
                <span className={`plan-price ${plan.featured ? 'white' : ''}`}>{plan.price}</span>
                <span className={`plan-period ${plan.featured ? 'white' : ''}`}>/{plan.period}</span>
              </div>

              <ul className={`plan-features ${plan.featured ? 'white' : ''}`}>
                {plan.features.map((f, i) => (
                  <li key={i}>
                    <span className={`plan-check ${plan.featured ? 'white' : ''}`}>&#10003;</span>
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`plan-btn ${plan.btnClass}`}>{plan.btnLabel}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
