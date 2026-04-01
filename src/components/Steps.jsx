function Steps() {
  const steps = [
    {
      num: '01',
      title: 'Create Account',
      desc: 'Sign up for free in seconds. No credit card required to get started.',
      icon: (
        <img src="images/user.svg" alt="" />
      ),
    },
    {
      num: '02',
      title: 'Choose Products',
      desc: 'Browse our catalog and select the tools that fit your needs.',
      icon: (
        <img src="images/box.svg" alt="" />
      ),
    },
    {
      num: '03',
      title: 'Start Creating',
      desc: 'Download and start using your premium tools immediately.',
      icon: (
        <img src="images/rocket.svg" alt="" />
      ),
    },
  ];

  return (
    <section className="steps-section" id="steps">
      <div className="container">
        <h2 className="section-title">Get Started In 3 Steps</h2>
        <p className="section-subtitle">
          Start using premium digital tools in minutes, not hours.
        </p>

        <div className="steps-grid">
          {steps.map((step) => (
            <div key={step.num} className="step-card">
              <div className="step-number-badge">{step.num}</div>
              <div className="step-icon-wrap">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Steps;
