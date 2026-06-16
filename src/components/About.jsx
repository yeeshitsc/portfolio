const highlights = [
  'Frontend development',
  'Bug fixing & debugging',
  'UI building & polish',
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header fade-in">
          <span className="section-label">About</span>
          <h2 className="section-title">Who I Am</h2>
        </div>

        <div className="about__grid">
          <div className="card about__card fade-in">
            <p className="about__text">
              I'm a frontend developer passionate about building clean, responsive
              web interfaces and solving real-world UI problems. I work primarily
              with React and JavaScript, turning designs into polished, functional
              experiences that users enjoy.
            </p>
            <p className="about__text">
              Whether it's fixing a stubborn CSS layout, debugging a React
              component, or building a dashboard from scratch — I focus on
              quality, clarity, and attention to detail in every project.
            </p>
          </div>

          <div className="card about__card fade-in fade-in--delay">
            <h3 className="about__subtitle">Core Skills</h3>
            <ul className="about__skills">
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>React</li>
              <li>Python basics</li>
            </ul>

            <h3 className="about__subtitle">Focus Areas</h3>
            <ul className="about__focus">
              {highlights.map((item) => (
                <li key={item}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M13.3 4.3L6.5 11.1 2.7 7.3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
