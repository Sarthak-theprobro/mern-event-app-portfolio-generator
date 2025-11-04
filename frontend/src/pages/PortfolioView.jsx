import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Template1 from '../templates/Template1';
import Template2 from '../templates/Template2';

function PortfolioView() {
  const { id } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPortfolio();
  }, [id]);

  const fetchPortfolio = async () => {
    try {
      const response = await axios.get(`http://localhost:5001/portfolios/${id}`);
      setPortfolio(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading portfolio...</div>;
  }

  if (!portfolio) {
    return <div className="error">Portfolio not found</div>;
  }

  // Render the appropriate template based on portfolio data
  if (portfolio.template === 'template1') {
    return <Template1 data={portfolio} />;
  } else if (portfolio.template === 'template2') {
    return <Template2 data={portfolio} />;
  } else {
    return <div className="error">Invalid template</div>;
  }
}

export default PortfolioView;