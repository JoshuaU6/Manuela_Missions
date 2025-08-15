export default function ImpactStats() {
  const stats = [
    { value: "20+", label: "Years of Service" },
    { value: "5,000+", label: "Lives Impacted" },
    { value: "150+", label: "Programs Run" },
    { value: "300+", label: "Volunteers" },
  ];

  return (
    <section className="py-20 bg-primary text-white" data-testid="impact-stats">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="impact-stats-title">
            Our Impact Since 2004
          </h2>
          <p className="text-xl text-primary-50" data-testid="impact-stats-subtitle">
            Making a difference in communities across Nigeria
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={`stat-${index}`}>
              <div className="text-4xl lg:text-6xl font-bold mb-2" data-testid={`stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-primary-100" data-testid={`stat-label-${index}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
