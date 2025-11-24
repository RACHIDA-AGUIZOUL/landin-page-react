import './About.css'

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2><span className="section-icon">🏛️</span> About Aguizoul Fashion Academy</h2>
            <p className="about-intro">
              With over 10 years of experience in fashion illustration and design education, 
              our academy has helped hundreds of aspiring designers develop their skills and 
              build successful careers in the fashion industry.
            </p>
            
            <div className="about-features">
              <div className="about-feature">
                <h4>� Expert Instruction</h4>
                <p>Learn from industry professionals with real-world experience in fashion design and illustration.</p>
              </div>
              
              <div className="about-feature">
                <h4>🏆 Proven Results</h4>
                <p>95% of our graduates successfully develop portfolios that land them jobs or freelance opportunities.</p>
              </div>
              
              <div className="about-feature">
                <h4>� Global Community</h4>
                <p>Join a supportive network of fashion enthusiasts from around the world.</p>
              </div>
            </div>
            
            <div className="about-cta">
              <button className="btn-about">Get Started Today</button>
              <div className="about-contact">
                <span>Questions? </span>
                <a href="#contact">Contact us</a>
              </div>
            </div>
          </div>
          
          <div className="about-stats">
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Students</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">50+</span>
                <span className="stat-label">Course Modules</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Years Teaching</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">95%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
            
            <div className="testimonial">
              <div className="testimonial-content">
                <p>"This course completely transformed my understanding of fashion illustration. 
                The techniques I learned helped me land my dream job at a top fashion house."</p>
                <div className="testimonial-author">
                  <strong>Sarah Johnson</strong>
                  <span>Fashion Designer at Chanel</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About