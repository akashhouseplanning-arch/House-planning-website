export default function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div>
          <div className="footer-brand">AKASH HOUSE PLANNING<span>.</span></div>
          <p><b>@akash.houseplanning</b> · Practical engineering for house planning, 2D layouts and 3D elevations.</p>
        </div>
        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <a href="#insights">Insights</a>
            <a href="#services">Services</a>
            <a href="#contact">Start a project</a>
          </div>
          <div>
            <span>LEGAL</span>
            <a href="#privacy">Privacy policy</a>
            <a href="#terms">Terms of use</a>
            <a href="#disclaimer">Disclaimer</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <small>&copy; 2026 Akash House Planning. All rights reserved.</small>
        <small>Built for better homes.</small>
      </div>
    </footer>
  )
}
