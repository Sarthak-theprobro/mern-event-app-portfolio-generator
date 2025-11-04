import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/PortfolioForm.css";

function PortfolioForm() {
  const { template } = useParams();
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState(0);

  const [formData, setFormData] = useState({
    template: template,
    basicDetails: {
      name: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      age: "",
      profileImage: "",
    },
    hero: {
      tagline: "",
      backgroundImage: "",
    },
    about: {
      bio: "",
      socials: {
        linkedin: "",
        twitter: "",
        github: "",
      },
    },
    skills: [],
    services: [
      { title: "", description: "", icon: "🎯" },
      { title: "", description: "", icon: "💡" },
      { title: "", description: "", icon: "🚀" },
    ],
    portfolio: [
      { title: "", description: "", image: "" },
      { title: "", description: "", image: "" },
      { title: "", description: "", image: "" },
    ],
    testimonials: [{ name: "", role: "", quote: "", rating: 5 }],
    blog: {
      title: "",
      summary: "",
    },
    contact: {
      message: "",
    },
    experience: {
      years: 0,
      projects: 0,
    },
    rating: 4.5,
  });

  const [currentSkill, setCurrentSkill] = useState("");

  const tabs = [
    "Basic Details",
    "Header & Hero",
    "About Section",
    "Services",
    "Portfolio",
    "Clients & Testimonials",
    "Blog",
    "Contact & Footer",
  ];

  const handleInputChange = (
    section,
    field,
    value,
    index = null,
    subfield = null
  ) => {
    setFormData((prev) => {
      if (index !== null) {
        // Handle array items
        const newArray = [...prev[section]];
        if (subfield) {
          newArray[index][subfield] = value;
        } else {
          newArray[index][field] = value;
        }
        return { ...prev, [section]: newArray };
      } else if (subfield) {
        // Handle nested objects
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [field]: {
              ...prev[section][field],
              [subfield]: value,
            },
          },
        };
      } else {
        // Handle simple fields
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [field]: value,
          },
        };
      }
    });
  };

  const addSkill = () => {
    if (currentSkill.trim()) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, currentSkill.trim()],
      }));
      setCurrentSkill("");
    }
  };

  const removeSkill = (index) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  const addService = () => {
    setFormData((prev) => ({
      ...prev,
      services: [...prev.services, { title: "", description: "", icon: "🎯" }],
    }));
  };

  const removeService = (index) => {
    if (formData.services.length > 1) {
      setFormData((prev) => ({
        ...prev,
        services: prev.services.filter((_, i) => i !== index),
      }));
    }
  };

  const addPortfolioItem = () => {
    setFormData((prev) => ({
      ...prev,
      portfolio: [...prev.portfolio, { title: "", description: "", image: "" }],
    }));
  };

  const removePortfolioItem = (index) => {
    if (formData.portfolio.length > 1) {
      setFormData((prev) => ({
        ...prev,
        portfolio: prev.portfolio.filter((_, i) => i !== index),
      }));
    }
  };

  const addTestimonial = () => {
    setFormData((prev) => ({
      ...prev,
      testimonials: [
        ...prev.testimonials,
        { name: "", role: "", quote: "", rating: 5 },
      ],
    }));
  };

  const removeTestimonial = (index) => {
    if (formData.testimonials.length > 1) {
      setFormData((prev) => ({
        ...prev,
        testimonials: prev.testimonials.filter((_, i) => i !== index),
      }));
    }
  };

  const handleNext = () => {
    if (currentTab < tabs.length - 1) {
      setCurrentTab(currentTab + 1);
    }
  };

  const handlePrev = () => {
    if (currentTab > 0) {
      setCurrentTab(currentTab - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5001/portfolios",
        formData
      );
      alert("Portfolio created successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error creating portfolio:", error);
      alert("Error creating portfolio. Please try again.");
    }
  };

  const renderTabContent = () => {
    switch (currentTab) {
      case 0: // Basic Details
        return (
          <div className="form-section">
            <h2>Basic Company Details</h2>
            <div className="form-grid">
              <div className="form-group">
                <label>
                  Your Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="John Doe"
                  value={formData.basicDetails.name}
                  onChange={(e) =>
                    handleInputChange("basicDetails", "name", e.target.value)
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Title/Role <span className="required">*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Software Engineer"
                  value={formData.basicDetails.title}
                  onChange={(e) =>
                    handleInputChange("basicDetails", "title", e.target.value)
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Email <span className="required">*</span>
                </label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="you@example.com"
                  value={formData.basicDetails.email}
                  onChange={(e) =>
                    handleInputChange("basicDetails", "email", e.target.value)
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+91 9876543210"
                  value={formData.basicDetails.phone}
                  onChange={(e) =>
                    handleInputChange("basicDetails", "phone", e.target.value)
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Location <span className="required">*</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Mumbai, India"
                  value={formData.basicDetails.location}
                  onChange={(e) =>
                    handleInputChange(
                      "basicDetails",
                      "location",
                      e.target.value
                    )
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  Age <span className="required">*</span>
                </label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="28"
                  value={formData.basicDetails.age}
                  onChange={(e) =>
                    handleInputChange("basicDetails", "age", e.target.value)
                  }
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>
                Profile Image URL <span className="required">*</span>
              </label>
              <input
                type="url"
                className="form-input"
                placeholder="https://example.com/image.jpg"
                value={formData.basicDetails.profileImage}
                onChange={(e) =>
                  handleInputChange(
                    "basicDetails",
                    "profileImage",
                    e.target.value
                  )
                }
                required
              />
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Years of Experience</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="5"
                  value={formData.experience.years}
                  onChange={(e) =>
                    handleInputChange(
                      "experience",
                      "years",
                      parseInt(e.target.value)
                    )
                  }
                />
              </div>

              <div className="form-group">
                <label>Number of Projects</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="120"
                  value={formData.experience.projects}
                  onChange={(e) =>
                    handleInputChange(
                      "experience",
                      "projects",
                      parseInt(e.target.value)
                    )
                  }
                />
              </div>
            </div>
          </div>
        );

      case 1: // Header & Hero
        return (
          <div className="form-section">
            <h2>Header & Hero Section</h2>
            <div className="form-group">
              <label>
                Tagline <span className="required">*</span>
              </label>
              <textarea
                className="form-textarea"
                placeholder="A compelling tagline that describes what you do..."
                value={formData.hero.tagline}
                onChange={(e) =>
                  handleInputChange("hero", "tagline", e.target.value)
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Background Image URL</label>
              <input
                type="url"
                className="form-input"
                placeholder="https://example.com/background.jpg"
                value={formData.hero.backgroundImage}
                onChange={(e) =>
                  handleInputChange("hero", "backgroundImage", e.target.value)
                }
              />
            </div>
          </div>
        );

      case 2: // About Section
        return (
          <div className="form-section">
            <h2>About Me Section</h2>
            <div className="form-group">
              <label>
                Bio <span className="required">*</span>
              </label>
              <textarea
                className="form-textarea"
                placeholder="Tell us about yourself, your experience, and what drives you..."
                value={formData.about.bio}
                onChange={(e) =>
                  handleInputChange("about", "bio", e.target.value)
                }
                required
                rows="5"
              />
            </div>

            <h3 style={{ marginTop: "2rem", marginBottom: "1rem" }}>
              Social Links
            </h3>
            <div className="form-grid">
              <div className="form-group">
                <label>LinkedIn</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://linkedin.com/in/yourprofile"
                  value={formData.about.socials.linkedin}
                  onChange={(e) =>
                    handleInputChange(
                      "about",
                      "socials",
                      e.target.value,
                      null,
                      "linkedin"
                    )
                  }
                />
              </div>

              <div className="form-group">
                <label>Twitter</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://twitter.com/yourhandle"
                  value={formData.about.socials.twitter}
                  onChange={(e) =>
                    handleInputChange(
                      "about",
                      "socials",
                      e.target.value,
                      null,
                      "twitter"
                    )
                  }
                />
              </div>

              <div className="form-group">
                <label>GitHub</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://github.com/yourusername"
                  value={formData.about.socials.github}
                  onChange={(e) =>
                    handleInputChange(
                      "about",
                      "socials",
                      e.target.value,
                      null,
                      "github"
                    )
                  }
                />
              </div>
            </div>

            <h3 style={{ marginTop: "2rem", marginBottom: "1rem" }}>Skills</h3>
            <div className="skills-input-container">
              <input
                type="text"
                className="form-input skills-input"
                placeholder="Enter a skill"
                value={currentSkill}
                onChange={(e) => setCurrentSkill(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && (e.preventDefault(), addSkill())
                }
              />
              <button
                type="button"
                className="add-skill-btn"
                onClick={addSkill}
              >
                + Add Skill
              </button>
            </div>

            <div className="skills-list">
              {formData.skills.map((skill, index) => (
                <div key={index} className="skill-tag-form">
                  {skill}
                  <button
                    type="button"
                    className="remove-skill-btn"
                    onClick={() => removeSkill(index)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 3: // Services
        return (
          <div className="form-section">
            <h2>Services</h2>
            <p style={{ color: "#666", marginBottom: "1.5rem" }}>
              Add at least 3 services you offer
            </p>

            <div className="dynamic-fields">
              {formData.services.map((service, index) => (
                <div key={index} className="dynamic-field-item">
                  {formData.services.length > 1 && (
                    <button
                      type="button"
                      className="remove-field-btn"
                      onClick={() => removeService(index)}
                    >
                      ×
                    </button>
                  )}

                  <div className="form-grid">
                    <div className="form-group">
                      <label>Service Title</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g., Web Development"
                        value={service.title}
                        onChange={(e) =>
                          handleInputChange(
                            "services",
                            "title",
                            e.target.value,
                            index
                          )
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>Icon (Emoji)</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="🎯"
                        value={service.icon}
                        onChange={(e) =>
                          handleInputChange(
                            "services",
                            "icon",
                            e.target.value,
                            index
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      className="form-textarea"
                      placeholder="Describe this service..."
                      value={service.description}
                      onChange={(e) =>
                        handleInputChange(
                          "services",
                          "description",
                          e.target.value,
                          index
                        )
                      }
                      rows="3"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="add-field-btn"
              onClick={addService}
            >
              + Add Another Service
            </button>
          </div>
        );

      case 4: // Portfolio
        return (
          <div className="form-section">
            <h2>Portfolio / Projects</h2>
            <p style={{ color: "#666", marginBottom: "1.5rem" }}>
              Showcase at least 3 of your best projects
            </p>

            <div className="dynamic-fields">
              {formData.portfolio.map((project, index) => (
                <div key={index} className="dynamic-field-item">
                  {formData.portfolio.length > 1 && (
                    <button
                      type="button"
                      className="remove-field-btn"
                      onClick={() => removePortfolioItem(index)}
                    >
                      ×
                    </button>
                  )}

                  <div className="form-group">
                    <label>Project Title</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g., E-commerce Platform"
                      value={project.title}
                      onChange={(e) =>
                        handleInputChange(
                          "portfolio",
                          "title",
                          e.target.value,
                          index
                        )
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Project Image URL</label>
                    <input
                      type="url"
                      className="form-input"
                      placeholder="https://example.com/project-image.jpg"
                      value={project.image}
                      onChange={(e) =>
                        handleInputChange(
                          "portfolio",
                          "image",
                          e.target.value,
                          index
                        )
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Description</label>
                    <textarea
                      className="form-textarea"
                      placeholder="Describe this project..."
                      value={project.description}
                      onChange={(e) =>
                        handleInputChange(
                          "portfolio",
                          "description",
                          e.target.value,
                          index
                        )
                      }
                      rows="3"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="add-field-btn"
              onClick={addPortfolioItem}
            >
              + Add Another Project
            </button>
          </div>
        );

      case 5: // Testimonials
        return (
          <div className="form-section">
            <h2>Clients & Testimonials</h2>
            <p style={{ color: "#666", marginBottom: "1.5rem" }}>
              Add testimonials from satisfied clients
            </p>

            <div className="dynamic-fields">
              {formData.testimonials.map((testimonial, index) => (
                <div key={index} className="dynamic-field-item">
                  {formData.testimonials.length > 1 && (
                    <button
                      type="button"
                      className="remove-field-btn"
                      onClick={() => removeTestimonial(index)}
                    >
                      ×
                    </button>
                  )}

                  <div className="form-grid">
                    <div className="form-group">
                      <label>Client Name</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="John Smith"
                        value={testimonial.name}
                        onChange={(e) =>
                          handleInputChange(
                            "testimonials",
                            "name",
                            e.target.value,
                            index
                          )
                        }
                      />
                    </div>

                    <div className="form-group">
                      <label>Client Role</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="CEO, Company Name"
                        value={testimonial.role}
                        onChange={(e) =>
                          handleInputChange(
                            "testimonials",
                            "role",
                            e.target.value,
                            index
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Testimonial Quote</label>
                    <textarea
                      className="form-textarea"
                      placeholder="What did the client say about you?"
                      value={testimonial.quote}
                      onChange={(e) =>
                        handleInputChange(
                          "testimonials",
                          "quote",
                          e.target.value,
                          index
                        )
                      }
                      rows="3"
                    />
                  </div>

                  <div className="form-group">
                    <label>Rating (1-5)</label>
                    <input
                      type="number"
                      className="form-input"
                      min="1"
                      max="5"
                      step="0.5"
                      value={testimonial.rating}
                      onChange={(e) =>
                        handleInputChange(
                          "testimonials",
                          "rating",
                          parseFloat(e.target.value),
                          index
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="add-field-btn"
              onClick={addTestimonial}
            >
              + Add Another Testimonial
            </button>
          </div>
        );

      case 6: // Blog
        return (
          <div className="form-section">
            <h2>Blog (Optional)</h2>
            <div className="form-group">
              <label>Blog Title</label>
              <input
                type="text"
                className="form-input"
                placeholder="My Latest Insights"
                value={formData.blog.title}
                onChange={(e) =>
                  handleInputChange("blog", "title", e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Blog Summary</label>
              <textarea
                className="form-textarea"
                placeholder="Brief summary of your blog or latest article..."
                value={formData.blog.summary}
                onChange={(e) =>
                  handleInputChange("blog", "summary", e.target.value)
                }
                rows="4"
              />
            </div>
          </div>
        );

      case 7: // Contact & Footer
        return (
          <div className="form-section">
            <h2>Contact & Footer</h2>
            <div className="form-group">
              <label>Contact Message</label>
              <textarea
                className="form-textarea"
                placeholder="Add a message for visitors who want to contact you..."
                value={formData.contact.message}
                onChange={(e) =>
                  handleInputChange("contact", "message", e.target.value)
                }
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Overall Rating (Out of 5)</label>
              <input
                type="number"
                className="form-input"
                min="1"
                max="5"
                step="0.1"
                value={formData.rating}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    rating: parseFloat(e.target.value),
                  }))
                }
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="form-page">
      <div className="form-container">
        <div className="form-header">
          <h1>Create Your Portfolio</h1>
          <p>Fill in your details to create a professional portfolio</p>
        </div>

        <div className="form-tabs">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`form-tab ${currentTab === index ? "active" : ""}`}
              onClick={() => setCurrentTab(index)}
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-content">{renderTabContent()}</div>

          <div className="form-navigation">
            <button
              type="button"
              className="nav-btn prev-btn"
              onClick={handlePrev}
              disabled={currentTab === 0}
            >
              ← Previous
            </button>

            {currentTab < tabs.length - 1 ? (
              <button
                type="button"
                className="nav-btn next-btn"
                onClick={handleNext}
              >
                Next →
              </button>
            ) : (
              <button type="submit" className="nav-btn submit-btn">
                Submit Portfolio
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default PortfolioForm;
