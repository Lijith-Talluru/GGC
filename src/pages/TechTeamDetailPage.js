import React from 'react';
import { Link } from 'react-router-dom';
import ChromaGrid from '../components/ChromaGrid';
import { 
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiGithub,
  SiNodedotjs,
  SiMongodb,
  SiPython,
  SiLaravel,
  SiGooglecloud,
  SiFirebase,
  SiMysql,
  SiTypescript,
  SiVuedotjs,
  SiDocker,
  SiTensorflow
} from 'react-icons/si';
import './TeamDetailPage.css';

const TechTeamDetailPage = () => {
  // Function to get member image path
  const getMemberImage = (name) => {
    const imageMap = {
      'Manju Shree': '/team-images/manju-shree.jpg', // Note: Need to convert from HEIC
      'Arun Kumar': '/team-images/arun-kumar.jpg',
      'Siva Sagar': '/team-images/siva-sagar.jpg',
      'Talluru Lijith': '/team-images/talluru-lijith.jpg',
      'RSM Sri Vishnu': '/team-images/rsm-sri-vishnu.jpg',
    };
    return imageMap[name] || null;
  };

  // Technical Committee data
  const techTeam = [
    {
      id: 4,
      name: "Talluru Lijith",
      role: "Technical Committee Member",
      year: "5th Year",
      major: "B.Tech CSE 5D",
      email: "talluru.lijith@student.ggc.edu",
      bio: "Talluru Lijith works on web development and database management. He contributes to full-stack projects and helps organize coding competitions.",
      techIcons: [<SiReact />, <SiNodedotjs />, <SiMongodb />, <SiGithub />],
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
      name: "RSM Sri Vishnu",
      role: "Technical Committee Member",
      year: "3rd Year",
      major: "B.Tech CSE 3A",
      email: "rsm.srivishnu@student.ggc.edu",
      bio: "RSM Sri Vishnu is an enthusiastic developer who focuses on mobile app development and cloud technologies. He brings fresh perspectives to technical projects.",
      techIcons: [<SiReact />, <SiFirebase />, <SiJavascript />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-green-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 1,
      name: "Manju Shree",
      role: "Technical Committee Member",
      year: "5th Year",
      major: "B.Tech CSE AIML 5",
      email: "manju.shree@student.ggc.edu",
      bio: "Manju Shree specializes in Artificial Intelligence and Machine Learning. She contributes to AI/ML projects and helps organize technical workshops on emerging technologies.",
      techIcons: [<SiPython />, <SiTensorflow />, <SiJavascript />, <SiGithub />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-purple-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 2,
      name: "Arun Kumar",
      role: "Technical Committee Member",
      year: "5th Year",
      major: "B.Tech CSE 5F",
      email: "arun.kumar@student.ggc.edu",
      bio: "Arun Kumar is passionate about software development and system design. He contributes to various technical projects and mentors junior members in programming.",
      techIcons: [<SiJavascript />, <SiReact />, <SiNodedotjs />, <SiGithub />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-orange-500">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 3,
      name: "Siva Sagar",
      role: "Technical Committee Member",
      year: "5th Year",
      major: "B.Tech CSE Cybersecurity 5",
      email: "siva.sagar@student.ggc.edu",
      bio: "Siva Sagar specializes in cybersecurity and ethical hacking. He leads security-related workshops and ensures club projects follow best security practices.",
      techIcons: [<SiPython />, <SiGooglecloud />, <SiDocker />, <SiGithub />],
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
          <h1>Technical Committee</h1>
          <p>Building innovative solutions and pushing the boundaries of technology</p>
        </div>
      </div>

      <div className="team-content">
        <div className="container">
          <div style={{ position: 'relative' }}>
            <ChromaGrid
              items={techTeam.map((m) => ({
                image: getMemberImage(m.name) || 'https://i.pravatar.cc/300',
                title: m.name,
                subtitle: `${m.role} • ${m.year}`,
                handle: m.major,
                borderColor: '#10B981',
                gradient: 'linear-gradient(180deg, #10B981, #000)',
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

export default TechTeamDetailPage;
