import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Template1.css";

function Template1({ data }) {
  const navigate = useNavigate();

  // Safety check
  if (!data) {
    return <div className="loading">Loading template...</div>;
  }

  return (
    <div className="template1-container">
      <button className="back-to-list-btn" onClick={() => navigate("/")}>
        ← Back to List
      </button>

      {/* Navigation */}
      <nav className="template1-nav">
        <div className="template1-nav-content">
          <a href="#home" className="template1-logo">
            {data?.basicDetails?.name || "Portfolio"}
          </a>
          <ul className="template1-nav-links">
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#portfolio">Portfolio</a>
            </li>
            <li>
              <a href="#testimonials">Testimonials</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="template1-hero">
        <div className="template1-hero-content">
          <img
            src={
              data?.basicDetails?.profileImage ||
              "https://via.placeholder.com/180"
            }
            alt={data?.basicDetails?.name || "Profile"}
            className="template1-profile-image"
          />
          <h1 className="template1-name">
            {data?.basicDetails?.name || "Your Name"}
          </h1>
          <p className="template1-title">
            {data?.basicDetails?.title || "Your Title"}
          </p>
          <p className="template1-tagline">
            {data?.hero?.tagline || "Your tagline here"}
          </p>

          <div className="template1-contact-info">
            {data?.basicDetails?.email && (
              <div className="template1-contact-item">
                <span>📧</span>
                <span>{data.basicDetails.email}</span>
              </div>
            )}
            {data?.basicDetails?.phone && (
              <div className="template1-contact-item">
                <span>📞</span>
                <span>{data.basicDetails.phone}</span>
              </div>
            )}
            {data?.basicDetails?.location && (
              <div className="template1-contact-item">
                <span>📍</span>
                <span>{data.basicDetails.location}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="template1-about">
        <div className="template1-section-content">
          <h2 className="template1-section-title">About Me</h2>
          <p className="template1-bio">
            {data?.about?.bio || "Your bio will appear here."}
          </p>

          <div className="template1-socials">
            {data?.about?.socials?.linkedin && (
              <a
                href={data.about.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="template1-social-link"
              >
                in
              </a>
            )}
            {data?.about?.socials?.twitter && (
              <a
                href={data.about.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="template1-social-link"
              >
                𝕏
              </a>
            )}
            {data?.about?.socials?.github && (
              <a
                href={data.about.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="template1-social-link"
              >
                GH
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      {data?.skills && data.skills.length > 0 && (
        <section id="skills" className="template1-skills">
          <div className="template1-section-content">
            <h2 className="template1-section-title">My Skills</h2>
            <div className="template1-skills-grid">
              {data.skills.map((skill, index) => (
                <div key={index} className="template1-skill-item">
                  <p className="template1-skill-name">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Section */}
      {data?.services && data.services.length > 0 && (
        <section id="services" className="template1-services">
          <div className="template1-section-content">
            <h2 className="template1-section-title">My Services</h2>
            <div className="template1-services-grid">
              {data.services.map((service, index) => (
                <div key={index} className="template1-service-card">
                  <div className="template1-service-icon">
                    {service?.icon || "🎯"}
                  </div>
                  <h3 className="template1-service-title">
                    {service?.title || "Service"}
                  </h3>
                  <p className="template1-service-description">
                    {service?.description || ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Portfolio Section */}
      {data?.portfolio && data.portfolio.length > 0 && (
        <section id="portfolio" className="template1-portfolio">
          <div className="template1-section-content">
            <h2 className="template1-section-title">Photo Gallery</h2>
            <div className="template1-portfolio-grid">
              {data.portfolio.map((project, index) => (
                <div key={index} className="template1-portfolio-item">
                  <img
                    src={
                      project?.image || "https://via.placeholder.com/600x400"
                    }
                    alt={project?.title || "Project"}
                    className="template1-portfolio-image"
                  />
                  <div className="template1-portfolio-content">
                    <h3 className="template1-portfolio-title">
                      {project?.title || "Project Title"}
                    </h3>
                    <p className="template1-portfolio-description">
                      {project?.description || ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Section */}
      {data?.testimonials && data.testimonials.length > 0 && (
        <section id="testimonials" className="template1-testimonials">
          <div className="template1-section-content">
            <h2 className="template1-section-title">
              Certifications & Achievements
            </h2>
            <div className="template1-testimonials-grid">
              {data.testimonials.map((testimonial, index) => (
                <div key={index} className="template1-testimonial-card">
                  <p className="template1-testimonial-quote">
                    "{testimonial?.quote || "Great work!"}"
                  </p>
                  <p className="template1-testimonial-author">
                    {testimonial?.name || "Client Name"}
                  </p>
                  <p className="template1-testimonial-role">
                    {testimonial?.role || "Position"}
                  </p>
                  <div className="template1-testimonial-rating">
                    {"⭐".repeat(Math.floor(testimonial?.rating || 5))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="template1-contact">
        <div className="template1-section-content">
          <h2 className="template1-section-title">Get In Touch</h2>
          <div className="template1-contact-content">
            <div className="template1-contact-details">
              {data?.basicDetails?.email && (
                <div className="template1-contact-item-large">
                  <span>📧</span>
                  <span>{data.basicDetails.email}</span>
                </div>
              )}
              {data?.basicDetails?.phone && (
                <div className="template1-contact-item-large">
                  <span>📞</span>
                  <span>{data.basicDetails.phone}</span>
                </div>
              )}
              {data?.basicDetails?.location && (
                <div className="template1-contact-item-large">
                  <span>📍</span>
                  <span>{data.basicDetails.location}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="template1-footer">
        <p>
          © 2024 {data?.basicDetails?.name || "Portfolio"}. All rights reserved.
          {data?.experience?.years &&
            ` | ${data.experience.years}+ Years Experience`}
          {data?.experience?.projects &&
            ` | ${data.experience.projects}+ Projects Completed`}
        </p>
      </footer>
    </div>
  );
}

export default Template1;
