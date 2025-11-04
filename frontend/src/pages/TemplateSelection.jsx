import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/TemplateSelection.css';

function TemplateSelection() {
  const navigate = useNavigate();

  const templates = [
    {
      id: 'template1',
      name: 'Template 1',
      image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800',
      description: 'Modern and clean design with yellow hero section and professional layout',
      features: [
        'Yellow Hero Section',
        'Testimonials Carousel',
        'Grid Portfolio',
        'Contact Form'
      ]
    },
    {
      id: 'template2',
      name: 'Template 2',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
      description: 'Split-screen layout with timeline skills and masonry portfolio grid',
      features: [
        'Split Hero Layout',
        'Masonry Portfolio',
        'Timeline Skills',
        'Blog Section'
      ]
    }
  ];

  const handleCustomize = (templateId) => {
    navigate(`/form/${templateId}`);
  };

  return (
    <div className="template-selection-page">
      <div className="template-header">
        <h1>Choose Your <span className="highlight">Template</span></h1>
        <p>Select a professional template that best represents your style and customize it to your needs</p>
      </div>

      <div className="templates-container">
        {templates.map(template => (
          <div key={template.id} className="template-card">
            <div className="template-image-container">
              <img
                src={template.image}
                alt={template.name}
                className="template-image"
              />
              <div className="template-label">{template.name}</div>
              <div className="template-preview-icon">👁️</div>
            </div>

            <div className="template-content">
              <p className="template-description">{template.description}</p>

              <div className="template-features">
                <h4>Key Features:</h4>
                <div className="features-grid">
                  {template.features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <span className="feature-bullet"></span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="template-actions">
                <button
                  className="customize-btn"
                  onClick={() => handleCustomize(template.id)}
                >
                  Customize This Template →
                </button>
                <button className="preview-btn">
                  👁️ Preview
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TemplateSelection;