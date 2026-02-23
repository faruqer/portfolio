"use client"

import "../styles/footer.css"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer fade-in-up">
      <div className="footer-container">
        <div className="footer-content">
          <p>
            Designed & Built by <span className="highlight">Osama</span>
          </p>
          <p className="footer-credits">© {currentYear} All rights reserved.</p>
        </div>

        <div className="footer-links">
          <a href="#home" className="footer-link">
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
