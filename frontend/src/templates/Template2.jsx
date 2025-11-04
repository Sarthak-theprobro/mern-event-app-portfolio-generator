import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Template2.css";

function Template2({ data }) {
  const navigate = useNavigate();

  // Safety check
  if (!data) {
    return <div className="loading">Loading template...</div>;
  }

  return (
    <div className="template2-container">
      <button className="back-to-list-btn" onClick={() => navigate("/")}>
        ← Back to List
      </button>

      {/* Navigation */}
      <nav className="template2-nav">
        <div className="template2-nav-content">
          <a href="#home" className="template2-logo">
            {data?.basicDetails?.name || "Portfolio"}
          </a>
          <ul className="template2-nav-links">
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

      {/* Hero Section - Split Screen */}
      <section id="home" className="template2-hero">
        <div className="template2-hero-left">
          <img
            src={
              data?.basicDetails?.profileImage ||
              "https://via.placeholder.com/200"
            }
            alt={data?.basicDetails?.name || "Profile"}
            className="template2-profile-image"
          />
          <h1 className="template2-name">
            {data?.basicDetails?.name || "Your Name"}
          </h1>
          <p className="template2-title">
            {data?.basicDetails?.title || "Your Title"}
          </p>
        </div>

        <div className="template2-hero-right">
          <p className="template2-tagline">
            {data?.hero?.tagline || "Your tagline here"}
          </p>

          <div className="template2-contact-info">
            {data?.basicDetails?.email && (
              <div className="template2-contact-item">
                <div className="template2-contact-icon">📧</div>
                <span>{data.basicDetails.email}</span>
              </div>
            )}
            {data?.basicDetails?.phone && (
              <div className="template2-contact-item">
                <div className="template2-contact-icon">📞</div>
                <span>{data.basicDetails.phone}</span>
              </div>
            )}
            {data?.basicDetails?.location && (
              <div className="template2-contact-item">
                <div className="template2-contact-icon">📍</div>
                <span>{data.basicDetails.location}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="template2-about">
        <div className="template2-section-content">
          <h2 className="template2-section-title">About Me</h2>
          <p className="template2-bio">
            {data?.about?.bio || "Your bio will appear here."}
          </p>

          <div className="template2-socials">
            {data?.about?.socials?.linkedin && (
              <a
                href={data.about.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="template2-social-link"
              >
                in
              </a>
            )}
            {data?.about?.socials?.twitter && (
              <a
                href={data.about.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="template2-social-link"
              >
                𝕏
              </a>
            )}
            {data?.about?.socials?.github && (
              <a
                href={data.about.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="template2-social-link"
              >
                GH
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Skills Section - Timeline */}
      {data?.skills && data.skills.length > 0 && (
        <section id="skills" className="template2-skills">
          <div className="template2-section-content">
            <h2 className="template2-section-title">My Skills</h2>
            <div className="template2-skills-timeline">
              {data.skills.map((skill, index) => (
                <div key={index} className="template2-skill-item">
                  <div className="template2-skill-marker">{index + 1}</div>
                  <div className="template2-skill-content">
                    <p className="template2-skill-name">{skill}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Section */}
      {data?.services && data.services.length > 0 && (
        <section id="services" className="template2-services">
          <div className="template2-section-content">
            <h2 className="template2-section-title">My Services</h2>
            <div className="template2-services-grid">
              {data.services.map((service, index) => (
                <div key={index} className="template2-service-card">
                  <div className="template2-service-icon">
                    {service?.icon || "🎯"}
                  </div>
                  <h3 className="template2-service-title">
                    {service?.title || "Service"}
                  </h3>
                  <p className="template2-service-description">
                    {service?.description || ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Portfolio Section - Masonry */}
      {data?.portfolio && data.portfolio.length > 0 && (
        <section id="portfolio" className="template2-portfolio">
          <div className="template2-section-content">
            <h2 className="template2-section-title">My Portfolio</h2>
            <div className="template2-portfolio-masonry">
              {data.portfolio.map((project, index) => (
                <div key={index} className="template2-portfolio-item">
                  <img
                    src={
                      project?.image || "https://via.placeholder.com/600x400"
                    }
                    alt={project?.title || "Project"}
                    className="template2-portfolio-image"
                  />
                  <div className="template2-portfolio-content">
                    <h3 className="template2-portfolio-title">
                      {project?.title || "Project Title"}
                    </h3>
                    <p className="template2-portfolio-description">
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
        <section id="testimonials" className="template2-testimonials">
          <div className="template2-section-content">
            <h2 className="template2-section-title">Client Testimonials</h2>
            <div className="template2-testimonials-grid">
              {data.testimonials.map((testimonial, index) => (
                <div key={index} className="template2-testimonial-card">
                  <p className="template2-testimonial-quote">
                    "{testimonial?.quote || "Great work!"}"
                  </p>
                  <p className="template2-testimonial-author">
                    {testimonial?.name || "Client Name"}
                  </p>
                  <p className="template2-testimonial-role">
                    {testimonial?.role || "Position"}
                  </p>
                  <div className="template2-testimonial-rating">
                    {"⭐".repeat(Math.floor(testimonial?.rating || 5))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Blog Section (If data exists) */}
      {data?.blog?.title && (
        <section id="blog" className="template2-blog">
          <div className="template2-section-content">
            <h2 className="template2-section-title">Latest from Blog</h2>
            <div className="template2-blog-grid">
              <div className="template2-blog-card">
                <h3 className="template2-blog-title">{data.blog.title}</h3>
                <p className="template2-blog-summary">{data.blog.summary}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section id="contact" className="template2-contact">
        <div className="template2-section-content">
          <h2 className="template2-section-title">Get In Touch</h2>
          <div className="template2-contact-content">
            <div className="template2-contact-details">
              {data?.basicDetails?.email && (
                <div className="template2-contact-item-large">
                  <span>📧</span>
                  <span>{data.basicDetails.email}</span>
                </div>
              )}
              {data?.basicDetails?.phone && (
                <div className="template2-contact-item-large">
                  <span>📞</span>
                  <span>{data.basicDetails.phone}</span>
                </div>
              )}
              {data?.basicDetails?.location && (
                <div className="template2-contact-item-large">
                  <span>📍</span>
                  <span>{data.basicDetails.location}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="template2-footer">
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

export default Template2;
