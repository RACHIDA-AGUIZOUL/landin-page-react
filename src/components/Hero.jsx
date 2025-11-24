import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Master the Art of <span className="highlight">Fashion Design Drawing</span>
          </h1>
          <p className="hero-subtitle">
            Transform your creative vision into stunning fashion illustrations. Learn professional techniques, 
            develop your unique style, and bring your fashion designs to life through expert drawing methods.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Start Your Journey</button>
            <button className="btn-secondary">View Portfolio</button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-icon">👥</span>
              <span className="stat-number">500+</span>
              <span className="stat-label">Students Taught</span>
            </div>
            <div className="stat">
              <span className="stat-icon">✨</span>
              <span className="stat-number">10+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-icon">🏆</span>
              <span className="stat-number">95%</span>
              <span className="stat-label">Success Rate</span>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <img src="/images/collection-croquis-mode-modeles_52683-15645.avif" alt="Fashion Design Sketches" />
          <div className="hero-image-overlay"></div>
        </div>
      </div>
    </section>
  )
}

export default Hero