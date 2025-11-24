import './Gallery.css'

function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery-container">
        <div className="gallery-header">
          <h2><span className="section-icon">🎨</span> Student Work & Examples</h2>
          <p>See the amazing progress our students make and examples of professional fashion illustration</p>
        </div>
        
        <div className="gallery-content">
          <div className="gallery-main">
            <img src="/images/collection-croquis-mode-modeles_52683-15645.avif" alt="Fashion Design Collection" />
            <div className="gallery-overlay">
              <h3>Professional Fashion Croquis</h3>
              <p>Master the art of creating elegant fashion figures with proper proportions and style</p>
            </div>
          </div>
          
          <div className="gallery-info">
            <div className="info-card">
              <h4>🎯 What You'll Learn</h4>
              <ul>
                <li>9-head fashion figure proportions</li>
                <li>Dynamic poses and gestures</li>
                <li>Fabric rendering techniques</li>
                <li>Color theory for fashion</li>
                <li>Digital illustration tools</li>
                <li>Portfolio presentation</li>
              </ul>
            </div>
            
            <div className="info-card">
              <h4>📈 Course Progression</h4>
              <div className="progress-steps">
                <div className="step">
                  <span className="step-number">1</span>
                  <div>
                    <h5>Foundation</h5>
                    <p>Basic drawing skills & anatomy</p>
                  </div>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <div>
                    <h5>Fashion Figure</h5>
                    <p>Proportions & poses</p>
                  </div>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <div>
                    <h5>Design & Style</h5>
                    <p>Clothing & accessories</p>
                  </div>
                </div>
                <div className="step">
                  <span className="step-number">4</span>
                  <div>
                    <h5>Portfolio</h5>
                    <p>Professional presentation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery