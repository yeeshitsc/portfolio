export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          &copy; {year} Yeeshit Chandekar. All rights reserved.
        </p>
        <p className="footer__tagline">Built with React</p>
      </div>
    </footer>
  );
}
