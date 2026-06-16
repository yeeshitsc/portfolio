const services = [
  {
    title: 'Fix HTML/CSS/JavaScript Bugs',
    description:
      'Track down layout issues, broken scripts, and cross-browser inconsistencies — and fix them properly.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path
          d="M10 4L4 10l6 6M18 4l6 6-6 6M16 4l-4 20"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Fix React UI Issues',
    description:
      'Resolve component bugs, state management problems, and rendering issues in React applications.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="2.5" stroke="currentColor" strokeWidth="1.75" />
        <ellipse cx="14" cy="14" rx="11" ry="4.5" stroke="currentColor" strokeWidth="1.75" />
        <ellipse
          cx="14"
          cy="14"
          rx="11"
          ry="4.5"
          stroke="currentColor"
          strokeWidth="1.75"
          transform="rotate(60 14 14)"
        />
        <ellipse
          cx="14"
          cy="14"
          rx="11"
          ry="4.5"
          stroke="currentColor"
          strokeWidth="1.75"
          transform="rotate(120 14 14)"
        />
      </svg>
    ),
  },
  {
    title: 'Improve Responsiveness & UI',
    description:
      'Make your site look great on every device with mobile-first responsive design and UI polish.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="8" y="3" width="12" height="22" rx="2" stroke="currentColor" strokeWidth="1.75" />
        <path d="M12 23h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <rect x="3" y="8" width="6" height="10" rx="1" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="section section--alt" id="services">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Services</span>
          <h2 className="section-title">How I Can Help</h2>
          <p className="section-desc">
            Practical frontend services to get your project back on track.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card service-card fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-card__icon">{service.icon}</div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
