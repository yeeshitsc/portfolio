export default function Hero() {
  return (
    <section className="hero section" id="hero">
      <div className="container hero__inner">
        <div className="hero__content fade-in">
          <span className="chip chip--status">Available for freelance work</span>
          <h1 className="hero__name">Yeeshit Chandekar</h1>
          <p className="hero__title">Frontend Developer (React + Bug Fixing)</p>
          <p className="hero__tagline">
            I build and fix modern web applications using React and JavaScript.
          </p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn--tertiary btn--on-dark">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero__visual fade-in fade-in--delay">
          <div className="hero__card">
            <div className="hero__card-header">
              <span className="hero__dot hero__dot--red" />
              <span className="hero__dot hero__dot--yellow" />
              <span className="hero__dot hero__dot--green" />
            </div>
            <div className="hero__card-body">
              <code className="hero__code">
                <span className="hero__code-keyword">const</span>{' '}
                <span className="hero__code-var">developer</span> = {'{'}
                <br />
                &nbsp;&nbsp;skills: [
                <span className="hero__code-string">'React'</span>,{' '}
                <span className="hero__code-string">'JavaScript'</span>],
                <br />
                &nbsp;&nbsp;focus:{' '}
                <span className="hero__code-string">'UI & Bug Fixing'</span>
                <br />
                {'}'};
              </code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
