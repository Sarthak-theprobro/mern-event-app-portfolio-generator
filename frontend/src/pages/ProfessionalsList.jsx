import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/ProfessionalsList.css';

function ProfessionalsList() {
  const [professionals, setProfessionals] = useState([]);
  const [filteredProfessionals, setFilteredProfessionals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterProfession, setFilterProfession] = useState('All');
  const [filterLocation, setFilterLocation] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfessionals();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [searchTerm, filterProfession, filterLocation, sortBy, professionals]);

  const fetchProfessionals = async () => {
    try {
      const response = await axios.get('http://localhost:5001/portfolios');
      setProfessionals(response.data);
      setFilteredProfessionals(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching professionals:', error);
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...professionals];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(prof =>
        prof.basicDetails.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prof.basicDetails.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Profession filter
    if (filterProfession !== 'All') {
      filtered = filtered.filter(prof => prof.basicDetails.title === filterProfession);
    }

    // Location filter
    if (filterLocation !== 'All') {
      filtered = filtered.filter(prof => prof.basicDetails.location.includes(filterLocation));
    }

    // Sort
    if (sortBy === 'name') {
      filtered.sort((a, b) => a.basicDetails.name.localeCompare(b.basicDetails.name));
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'experience') {
      filtered.sort((a, b) => b.experience.years - a.experience.years);
    }

    setFilteredProfessionals(filtered);
  };

  // Get unique professions and locations
  const professions = ['All', ...new Set(professionals.map(p => p.basicDetails.title))];
  const locations = ['All', ...new Set(professionals.map(p => p.basicDetails.location.split(',')[0].trim()))];

  if (loading) {
    return <div className="loading">Loading professionals...</div>;
  }

  return (
    <div className="professionals-page">
      {/* Header */}
      <div className="professionals-header">
        <div className="container">
          <h1>Meet Our Professionals</h1>
          <p>Meet the experts shaping the future of drone tech</p>
          <Link to="/create" className="list-profile-btn">
            List your Profile
          </Link>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="search-filter-section">
        <div className="search-filter-container">
          <div className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Search professionals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="filter-select"
            value={filterProfession}
            onChange={(e) => setFilterProfession(e.target.value)}
          >
            {professions.map(prof => (
              <option key={prof} value={prof}>{prof}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
          >
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc === 'All' ? 'All Locations' : loc}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="name">Sort by Name</option>
            <option value="rating">Sort by Rating</option>
            <option value="experience">Sort by Experience</option>
          </select>
        </div>
      </div>

      {/* Professionals Grid */}
      <div className="professionals-grid">
        {filteredProfessionals.length > 0 ? (
          filteredProfessionals.map(professional => (
            <div key={professional.id} className="professional-card">
              <div className="card-image-container">
                <img
                  src={professional.basicDetails.profileImage}
                  alt={professional.basicDetails.name}
                  className="card-profile-image"
                />
              </div>

              <h3 className="card-name">{professional.basicDetails.name}</h3>
              <p className="card-age">Age: {professional.basicDetails.age}</p>
              <span className="card-role">{professional.basicDetails.title}</span>

              <div className="card-location">
                📍 {professional.basicDetails.location}
              </div>

              <div className="card-rating">
                ⭐ {professional.rating} / 5
              </div>

              <p className="card-description">
                {professional.about.bio.substring(0, 100)}...
              </p>

              <div className="card-stats">
                <div className="stat-item">
                  <span className="stat-number">{professional.experience.years} years</span>
                  <span className="stat-label">Experience</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">{professional.experience.projects}</span>
                  <span className="stat-label">Projects</span>
                </div>
              </div>

              <div className="card-skills">
                {professional.skills.slice(0, 3).map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
                {professional.skills.length > 3 && (
                  <span className="skill-tag">+{professional.skills.length - 3}</span>
                )}
              </div>

              <Link to={`/portfolio/${professional.id}`}>
                <button className="card-contact-btn">
                  📧 Contact
                </button>
              </Link>
            </div>
          ))
        ) : (
          <div className="no-results">
            <h3>No professionals found</h3>
            <p>Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfessionalsList;
