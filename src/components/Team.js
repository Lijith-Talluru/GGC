import React from 'react';
import './Team.css';

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "President",
      bio: "Computer Science major passionate about AI and machine learning. Leading the club's vision for innovation.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%234285f4'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='60' font-family='Arial'%3ESJ%3C/text%3E%3C/svg%3E",
      social: {
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        email: "sarah@ggc.com"
      }
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Vice President",
      bio: "Software Engineering student with expertise in cloud technologies and full-stack development.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%2334a853'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='60' font-family='Arial'%3EMC%3C/text%3E%3C/svg%3E",
      social: {
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        email: "michael@ggc.com"
      }
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Technical Lead",
      bio: "Data Science enthusiast focused on using technology to solve real-world problems.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23ea4335'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='60' font-family='Arial'%3EER%3C/text%3E%3C/svg%3E",
      social: {
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        email: "emily@ggc.com"
      }
    },
    {
      id: 4,
      name: "David Kim",
      role: "Events Coordinator",
      bio: "Business and Technology double major organizing amazing events and workshops for our community.",
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23fbbc04'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='60' font-family='Arial'%3EDK%3C/text%3E%3C/svg%3E",
      social: {
        linkedin: "https://linkedin.com",
        github: "https://github.com",
        email: "david@ggc.com"
      }
    }
  ];

  return (
    <section id="team" className="team">
      <div className="container">
        <h2>Meet Our Team</h2>
        <p className="team-intro">
          Passionate leaders driving innovation and building community
        </p>
        
        <div className="team-grid">
          {teamMembers.map(member => (
            <div key={member.id} className="team-card">
              <div className="member-image">
                <img src={member.image} alt={member.name} />
              </div>
              <div className="member-info">
                <h3>{member.name}</h3>
                <div className="member-role">{member.role}</div>
                <p className="member-bio">{member.bio}</p>
                <div className="member-social">
                  <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                    <span>💼</span>
                  </a>
                  <a href={member.social.github} target="_blank" rel="noopener noreferrer" className="social-link">
                    <span>💻</span>
                  </a>
                  <a href={`mailto:${member.social.email}`} className="social-link">
                    <span>📧</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="join-team">
          <h3>Want to Join Our Team?</h3>
          <p>We're always looking for passionate individuals to help lead our community</p>
          <button className="join-btn">Apply Now</button>
        </div>
      </div>
    </section>
  );
};

export default Team;
