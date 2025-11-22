import './Footer.css'

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Aguizoul Fashion Academy</h3>
            <p>Empowering the next generation of fashion designers through expert illustration training and professional development.</p>
            <div className="social-links">
              <a href="#" aria-label="Instagram">�</a>
              <a href="#" aria-label="Pinterest">📌</a>
              <a href="#" aria-label="YouTube">📺</a>
              <a href="#" aria-label="LinkedIn">�</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#courses">Courses</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Courses</h4>
            <ul>
              <li><a href="#">Beginner Drawing</a></li>
              <li><a href="#">Fashion Figures</a></li>
              <li><a href="#">Digital Illustration</a></li>
              <li><a href="#">Portfolio Development</a></li>
              <li><a href="#">Advanced Techniques</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-info">
              <p>📧 business.aguizoul@gmail.com</p>
              <p>� +1 (555) 123-4567</p>
              <p>📍 Guelmim, Morocco</p>
              <p>� Mon-Fri: 9AM-6PM EST</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2025 Aguizoul Fashion Academy. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer