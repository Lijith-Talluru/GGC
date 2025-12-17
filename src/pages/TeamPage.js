import React from 'react';
import { Link } from 'react-router-dom';
import './TeamPage.css';

const TeamPage = () => {
  const teamCategories = [
    {
      id: 1,
      title: 'Advisors',
      description: 'Experienced mentors guiding our vision',
      icon: '👨‍🏫',
      route: '/team/advisors',
      gradient: 'from-blue-400 to-blue-600'
    },
    {
      id: 2,
      title: 'Core Team',
      description: 'Leadership driving our mission forward',
      icon: '⭐',
      route: '/team/core',
      gradient: 'from-green-400 to-green-600'
    },
    {
      id: 3,
      title: 'Technical Committee',
      description: 'Building innovative solutions',
      icon: '💻',
      route: '/team/tech',
      gradient: 'from-purple-400 to-purple-600'
    },
    {
      id: 4,
      title: 'Non-Technical Committee',
      description: 'Creating amazing experiences',
      icon: '🎨',
      route: '/team/non-tech',
      gradient: 'from-pink-400 to-pink-600'
    }
  ];

  return (
    <div className="team-page">
      <div className="page-header">
        <div className="container">
          <h1>Meet Our Team</h1>
          <p>The passionate individuals driving innovation at Google Genesis Club</p>
        </div>
      </div>

      <div className="team-content">
        <div className="container">
          <div className="team-categories">
            <h2 className="categories-title">Our Team Structure</h2>
            <div className="categories-grid">
              {teamCategories.map((category) => (
                <Link key={category.id} to={category.route} className="category-card">
                  <div className={`card-gradient bg-gradient-to-br ${category.gradient}`}>
                    <div className="card-content">
                      <div className="card-icon">{category.icon}</div>
                      <h3 className="card-title">{category.title}</h3>
                      <p className="card-description">{category.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamPage;
