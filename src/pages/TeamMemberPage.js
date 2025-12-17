import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './TeamMemberPage.css';

const TeamMemberPage = () => {
  const { memberSlug } = useParams();

  const teamMembers = {
    'sarah-johnson': {
      name: 'Sarah Johnson',
      role: 'President',
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%234285f4'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='120' font-family='Arial'%3ESJ%3C/text%3E%3C/svg%3E",
      bio: "Computer Science major passionate about AI and machine learning. Leading the club's vision for innovation and driving technological advancement in our community.",
      email: 'sarah@ggc.com',
      linkedin: 'https://linkedin.com/in/sarah-johnson',
      github: 'https://github.com/sarah-johnson',
      achievements: [
        'Led 15+ successful tech workshops',
        'Organized Google I/O Extended 2024',
        'Published research on ML applications',
        'Mentored 50+ students in tech careers'
      ],
      skills: ['Machine Learning', 'Python', 'TensorFlow', 'Leadership', 'Public Speaking'],
      projects: [
        {
          name: 'AI Study Assistant',
          description: 'ML-powered study companion for students',
          tech: 'Python, TensorFlow, React'
        },
        {
          name: 'Club Management System',
          description: 'Full-stack platform for club operations',
          tech: 'Node.js, MongoDB, React'
        }
      ]
    },
    'michael-chen': {
      name: 'Michael Chen',
      role: 'Vice President',
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%2334a853'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='120' font-family='Arial'%3EMC%3C/text%3E%3C/svg%3E",
      bio: "Software Engineering student with expertise in cloud technologies and full-stack development. Passionate about scalable systems and modern web technologies.",
      email: 'michael@ggc.com',
      linkedin: 'https://linkedin.com/in/michael-chen',
      github: 'https://github.com/michael-chen',
      achievements: [
        'Google Cloud Certified Professional',
        'Built 10+ production applications',
        'Led DevOps transformation initiative',
        'Contributed to 5+ open source projects'
      ],
      skills: ['Cloud Architecture', 'JavaScript', 'Docker', 'Kubernetes', 'DevOps'],
      projects: [
        {
          name: 'Event Management Platform',
          description: 'Scalable platform for club events',
          tech: 'React, Node.js, Google Cloud'
        },
        {
          name: 'Real-time Chat System',
          description: 'WebSocket-based communication tool',
          tech: 'Socket.io, Redis, MongoDB'
        }
      ]
    },
    'emily-rodriguez': {
      name: 'Emily Rodriguez',
      role: 'Technical Lead',
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23ea4335'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='120' font-family='Arial'%3EER%3C/text%3E%3C/svg%3E",
      bio: "Data Science enthusiast focused on using technology to solve real-world problems. Specializes in analytics, visualization, and machine learning applications.",
      email: 'emily@ggc.com',
      linkedin: 'https://linkedin.com/in/emily-rodriguez',
      github: 'https://github.com/emily-rodriguez',
      achievements: [
        'Data Science competition winner',
        'Published 3 research papers',
        'Led analytics for 20+ projects',
        'Kaggle Expert ranking'
      ],
      skills: ['Data Science', 'Python', 'R', 'Tableau', 'Statistical Analysis'],
      projects: [
        {
          name: 'Student Performance Analytics',
          description: 'Predictive model for academic success',
          tech: 'Python, Scikit-learn, Pandas'
        },
        {
          name: 'Club Engagement Dashboard',
          description: 'Real-time analytics for member engagement',
          tech: 'D3.js, Python, PostgreSQL'
        }
      ]
    },
    'david-kim': {
      name: 'David Kim',
      role: 'Events Coordinator',
      image: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23fbbc04'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='white' font-size='120' font-family='Arial'%3EDK%3C/text%3E%3C/svg%3E",
      bio: "Business and Technology double major organizing amazing events and workshops for our community. Expert in project management and community building.",
      email: 'david@ggc.com',
      linkedin: 'https://linkedin.com/in/david-kim',
      github: 'https://github.com/david-kim',
      achievements: [
        'Organized 25+ successful events',
        'Increased membership by 200%',
        'Partnership with 10+ tech companies',
        'Event Management certification'
      ],
      skills: ['Project Management', 'Event Planning', 'Marketing', 'Partnership Development'],
      projects: [
        {
          name: 'Event Registration System',
          description: 'Streamlined registration for club events',
          tech: 'React, Firebase, Stripe'
        },
        {
          name: 'Networking Platform',
          description: 'Connect members with industry professionals',
          tech: 'Vue.js, Express, MySQL'
        }
      ]
    }
  };

  const member = teamMembers[memberSlug];

  if (!member) {
    return (
      <div className="member-not-found">
        <h1>Member Not Found</h1>
        <Link to="/team" className="back-btn">← Back to Team</Link>
      </div>
    );
  }

  return (
    <div className="team-member-page">
      <Link to="/team" className="back-btn">← Back to Team</Link>
      
      <div className="member-hero">
        <div className="member-image">
          <img src={member.image} alt={member.name} />
        </div>
        <div className="member-info">
          <h1>{member.name}</h1>
          <h2>{member.role}</h2>
          <p className="member-bio">{member.bio}</p>
          
          <div className="member-contact">
            <a href={`mailto:${member.email}`} className="contact-btn email">
              📧 Email
            </a>
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="contact-btn linkedin">
              💼 LinkedIn
            </a>
            <a href={member.github} target="_blank" rel="noopener noreferrer" className="contact-btn github">
              💻 GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="member-details">
        <div className="achievements-section">
          <h3>🏆 Achievements</h3>
          <ul className="achievements-list">
            {member.achievements.map((achievement, index) => (
              <li key={index}>{achievement}</li>
            ))}
          </ul>
        </div>

        <div className="skills-section">
          <h3>🚀 Skills & Expertise</h3>
          <div className="skills-grid">
            {member.skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>

        <div className="projects-section">
          <h3>💡 Featured Projects</h3>
          <div className="projects-grid">
            {member.projects.map((project, index) => (
              <div key={index} className="project-card">
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <div className="project-tech">{project.tech}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamMemberPage;
