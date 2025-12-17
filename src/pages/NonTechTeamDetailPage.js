import React from 'react';
import { Link } from 'react-router-dom';
import ChromaGrid from '../components/ChromaGrid';
import { 
  SiCanva,
  SiFigma,
  SiAdobephotoshop,
  SiWordpress,
  SiInstagram,
  SiTiktok,
  SiLinkedin,
  SiMailchimp
} from 'react-icons/si';
import './TeamDetailPage.css';

const NonTechTeamDetailPage = () => {
  // Function to get member image path
  const getMemberImage = (name) => {
    const imageMap = {
      'K. Mohammad Zaheer': '/team-images/mohammad-zaheer.jpg',
      'Joshua Vian Cardoza': '/team-images/joshua-cardoza.jpg',
      'Sam Jebasingh M': '/team-images/sam-jebasingh.jpg',
      'Sikander Basha Aasif': '/team-images/sikander-aasif.jpg',
      'Arifa Banu P': '/team-images/arifa-banu.jpg',
      'Adithyan S': '/team-images/adithyan.jpg',
    };
    return imageMap[name] || null;
  };

  // Non-technical Committee data
  const nonTechTeam = [
    {
      id: 1,
      name: "K. Mohammad Zaheer",
      role: "Logistics Lead",
      year: "5th Year",
      major: "B.Tech CSE 5A",
      email: "mohammad.zaheer@student.ggc.edu",
      bio: "Mohammad Zaheer manages all logistics for club events and activities. He ensures smooth coordination of venues, equipment, and resources for successful events.",
      techIcons: [<SiCanva />, <SiWordpress />, <SiLinkedin />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-pink-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 2,
      name: "Joshua Vian Cardoza",
      role: "Content Lead",
      year: "5th Year",
      major: "B.Tech CSE Cybersecurity 5",
      email: "joshua.cardoza@student.ggc.edu",
      bio: "Joshua leads content creation for the club, developing engaging material for blogs, newsletters, and educational resources. He ensures all content aligns with the club's mission.",
      techIcons: [<SiWordpress />, <SiCanva />, <SiAdobephotoshop />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-yellow-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 3,
      name: "Sam Jebasingh M",
      role: "Public Relations",
      year: "3rd Year",
      major: "B.Tech CSE 3A",
      email: "sam.jebasingh@student.ggc.edu",
      bio: "Sam manages the club's public relations and external communications. He builds relationships with industry partners, alumni, and other organizations.",
      techIcons: [<SiLinkedin />, <SiMailchimp />, <SiCanva />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-purple-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 4,
      name: "Sikander Basha Aasif",
      role: "Designer",
      year: "3rd Year",
      major: "B.Tech CSE 3D",
      email: "sikander.aasif@student.ggc.edu",
      bio: "Sikander is responsible for all visual design aspects of the club, from event posters to promotional materials. His creative designs help establish the club's visual identity.",
      techIcons: [<SiAdobephotoshop />, <SiFigma />, <SiCanva />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-blue-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 5,
      name: "Arifa Banu P",
      role: "Social Media Manager",
      year: "5th Year",
      major: "B.Tech CSE 5D",
      email: "arifa.banu@student.ggc.edu",
      bio: "Arifa manages the club's social media presence across all platforms. She creates engaging content, manages online communities, and promotes club activities.",
      techIcons: [<SiInstagram />, <SiTiktok />, <SiCanva />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-green-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 6,
      name: "Adithyan S",
      role: "Photographer/Videographer",
      year: "3rd Year",
      major: "B.Tech CSE Cybersecurity",
      email: "adithyan.s@student.ggc.edu",
      bio: "Adithyan captures all club events and activities through photography and videography. He creates visual content that showcases the club's culture and achievements.",
      techIcons: [<SiAdobephotoshop />, <SiCanva />, <SiInstagram />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-red-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    }
  ];

  return (
    <div className="team-detail-page">
      <div className="page-header">
        <div className="container">
          <Link to="/team" className="back-link">
            ← Back to Team
          </Link>
          <h1>Non-Technical Committee</h1>
          <p>Creating amazing experiences and building meaningful connections</p>
        </div>
      </div>

      <div className="team-content">
        <div className="container">
          <div style={{ position: 'relative' }}>
            <ChromaGrid
              items={nonTechTeam.map((m) => ({
                image: getMemberImage(m.name) || 'https://i.pravatar.cc/300',
                title: m.name,
                subtitle: `${m.role} • ${m.year}`,
                handle: m.major,
                borderColor: '#F59E0B',
                gradient: 'linear-gradient(165deg,#F59E0B,#000)',
                url: `mailto:${m.email}`
              }))}
              radius={300}
              damping={0.45}
              fadeOut={0.6}
              ease="power3.out"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NonTechTeamDetailPage;
