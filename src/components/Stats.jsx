function Stats() {
  const stats = [
    { number: '50K+', label: 'Active Users' },
    { number: '200+', label: 'Premium Tools' },
    { number: '4.9',  label: 'Rating' },
  ];

  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
