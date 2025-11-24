import './Features.css'

function Features() {
  const features = [
    {
      icon: "✏️",
      title: "Professional Techniques",
      description: "Master industry-standard drawing techniques used by top fashion designers worldwide."
    },
    {
      icon: "🎨",
      title: "Digital & Traditional",
      description: "Learn both digital illustration and traditional hand-drawing methods for complete versatility."
    },
    {
      icon: "�",
      title: "Fashion Anatomy",
      description: "Understand proportions, poses, and how fabric drapes on the human form."
    },
    {
      icon: "📏",
      title: "Technical Flats",
      description: "Create precise technical drawings for manufacturing and pattern making."
    },
    {
      icon: "💎",
      title: "Personal Style",
      description: "Develop your unique artistic voice while maintaining professional standards."
    },
    {
      icon: "🎓",
      title: "Complete Curriculum",
      description: "From beginner basics to advanced portfolio development in structured lessons."
    }
  ]

  return (
    <section className="features" id="courses">
      <div className="features-container">
        <div className="features-header">
          <h2>What You'll Master</h2>
          <p>Comprehensive training in fashion design drawing that covers everything from fundamentals to advanced techniques</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features