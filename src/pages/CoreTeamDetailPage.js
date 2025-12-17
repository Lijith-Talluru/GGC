import React from 'react';
import { Link } from 'react-router-dom';
import ChromaGrid from '../components/ChromaGrid';
import { 
  SiReact,
  SiPython,
  SiGooglecloud,
  SiGithub,
  SiNextdotjs,
  SiTypescript,
  SiFirebase,
  SiNodedotjs,
  SiJavascript
} from 'react-icons/si';
import './TeamDetailPage.css';

const CoreTeamDetailPage = () => {
  // Function to get member image path
  const getMemberImage = (name) => {
    const imageMap = {
      'Arsha M. Nair': '/team-images/arsha-nair.jpg',
      'Kaushik Srinivasan': '/team-images/kaushik-srinivasan.jpg',
      'Tania Roy': '/team-images/tania-roy.jpg',
      'Catherine Deborah': '/team-images/catherine-deborah.jpg',
      'Sanjay M': '/team-images/sanjay.jpg', // Note: Need to convert from HEIC
      'Akshay V. Kumar': '/team-images/akshay-kumar.jpg',
    };
    return imageMap[name] || null;
  };

  // Core team data
  const coreTeam = [
    {
      id: 1,
      name: "Arsha M. Nair",
      role: "President",
      year: "5th Year",
      major: "B.Tech CSE 5E",
      email: "arsha.nair@student.ggc.edu",
      bio: "Arsha leads the Google Genesis Club with passion and dedication. She drives the club's vision and ensures all members have opportunities to grow and excel in technology.",
      techIcons: [<SiReact />, <SiPython />, <SiGooglecloud />, <SiGithub />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-blue-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 3,
      name: "Tania Roy",
      role: "General Secretary",
      year: "5th Year",
      major: "B.Tech CSE AI&DS-5A",
      email: "tania.roy@student.ggc.edu",
      bio: "Tania manages all club documentation and communications. She ensures smooth operations and keeps everyone informed about upcoming events and opportunities.",
      techIcons: [<SiPython />, <SiGithub />, <SiJavascript />],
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
      name: "Catherine Deborah",
      role: "Treasurer",
      year: "5th Year",
      major: "B.Tech CSE AI&DS-5B",
      email: "catherine.deborah@student.ggc.edu",
      bio: "Catherine handles all financial aspects of the club and ensures responsible budget management. She also contributes to technical projects and workshops.",
      techIcons: [<SiPython />, <SiGooglecloud />, <SiGithub />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-orange-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 5,
      name: "Sanjay M",
      role: "Technical Lead",
      year: "3rd Year",
      major: "B.Tech CSE 3A",
      email: "sanjay.m@student.ggc.edu",
      bio: "Sanjay leads all technical initiatives of the club. He mentors members in coding, organizes technical workshops, and oversees development projects.",
      techIcons: [<SiReact />, <SiNodedotjs />, <SiPython />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-red-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 6,
      name: "Akshay V. Kumar",
      role: "Non-Technical Lead",
      year: "5th Year",
      major: "B.Tech CSE AI&DS 5B",
      email: "akshay.kumar@student.ggc.edu",
      bio: "Akshay leads all non-technical activities including events, marketing, and community outreach. He ensures the club maintains strong connections with members and external partners.",
      techIcons: [<SiJavascript />, <SiFirebase />, <SiGithub />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-pink-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    }
    ,
    {
      id: 7,
      name: "Kaushik Srinivasan",
      role: "Vice President",
      year: "5th Year",
      major: "B.Tech CSE Cybersecurity 5",
      email: "kaushik.srinivasan@student.ggc.edu",
      bio: "Kaushik Srinivasan specializes in cybersecurity and network security. He works on security audits and helps implement secure coding practices in club projects.",
      techIcons: [<SiPython />, <SiGooglecloud />, <SiGithub />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-indigo-500">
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
          <h1>Core Team</h1>
          <p>Leadership driving our mission forward and inspiring innovation</p>
        </div>
      </div>

      <div className="team-content">
        <div className="container">
          <div style={{ position: 'relative' }}>
            <ChromaGrid
              items={coreTeam.map((m) => ({
                image: getMemberImage(m.name) || 'https://i.pravatar.cc/300',
                title: m.name,
                subtitle: `${m.role} • ${m.year}`,
                handle: m.major,
                borderColor: '#3B82F6',
                gradient: 'linear-gradient(145deg, #3B82F6, #000)',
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

export default CoreTeamDetailPage;
