const tags = ['React', 'UI/UX', 'Dashboard', 'Onboarding', 'Frontend'];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">Projects</span>
          <h2 className="section-title">Featured Work</h2>
          <p className="section-desc">
            A selection of projects that showcase my frontend development skills.
          </p>
        </div>

        <article className="card project-card fade-in">
          <div className="project-card__preview">
            <div className="project-card__mockup">
              <div className="project-card__mockup-bar">
                <span />
                <span />
                <span />
              </div>
              <div className="project-card__mockup-content">
                <div className="project-card__sidebar" />
                <div className="project-card__main">
                  <div className="project-card__line project-card__line--wide" />
                  <div className="project-card__line" />
                  <div className="project-card__line" />
                  <div className="project-card__cards">
                    <div className="project-card__mini-card" />
                    <div className="project-card__mini-card" />
                    <div className="project-card__mini-card" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="project-card__info">
            <h3 className="project-card__title">AutoDox UI</h3>
            <p className="project-card__desc">
              AutoDox is a frontend UI system built with React focusing on clean
              onboarding and dashboard experience.
            </p>
            <ul className="project-card__features">
              <li>Login & authentication UI</li>
              <li>Multi-step onboarding flow</li>
              <li>Dashboard with clean layout</li>
            </ul>
            <div className="project-card__tags">
              {tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
