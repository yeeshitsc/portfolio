const skills = [
  {
    name: 'HTML',
    description: 'Semantic markup and accessible structure for modern web apps.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 3h16l-2 18-6 2-6-2L4 3z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'CSS',
    description: 'Responsive layouts, animations, and polished visual design.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 9h18" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6.5" cy="6" r="1" fill="currentColor" />
        <circle cx="9.5" cy="6" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    description: 'Dynamic interactions, DOM manipulation, and app logic.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M8 16c0-2 1.5-3 3-3s3-1 3-2.5S13 8 11 8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M16 8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'React',
    description: 'Component-based UIs, hooks, and state management.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="currentColor"
          strokeWidth="1.5"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="currentColor"
          strokeWidth="1.5"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  {
    name: 'Git',
    description: 'Version control, branching, and collaborative workflows.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="6" cy="6" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="18" cy="12" r="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 8v8M8 18h8" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: 'Responsive Design',
    description: 'Mobile-first layouts that work beautifully on every screen.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 19h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function Skills() {
  return (
    <section className="section section--alt" id="skills">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Skills</span>
          <h2 className="section-title">What I Work With</h2>
          <p className="section-desc">
            Tools and technologies I use to build and fix modern web applications.
          </p>
        </div>

        <div className="skills__grid">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="card skill-card fade-in"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="skill-card__icon">{skill.icon}</div>
              <h3 className="skill-card__name">{skill.name}</h3>
              <p className="skill-card__desc">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
