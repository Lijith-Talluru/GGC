import React from 'react';
import { Link } from 'react-router-dom';
import ChromaGrid from '../components/ChromaGrid';
import { 
  SiGooglecloud,
  SiPython,
  SiJavascript,
  SiReact,
  SiNodedotjs
} from 'react-icons/si';
import './TeamDetailPage.css';

const AdvisorsDetailPage = () => {
  // Function to get member image path
  const getMemberImage = (name) => {
    const imageMap = {
      'Pavan Sai HV': '/team-images/pavan-sai-hv.jpg',
      'Koushik Gautham': '/team-images/koushik-gautham.jpg', // Note: Need to convert from HEIC
    };
    return imageMap[name] || null;
  };

  // Advisors data
  const advisors = [
    {
      id: 1,
      name: "Pavan Sai HV",
      role: "Club Advisor",
      department: "B.Tech CSE 7 AI&DS",
      email: "pavan.sai@ggc.edu",
      bio: "Pavan Sai HV is a senior student pursuing B.Tech in Computer Science Engineering with specialization in Artificial Intelligence and Data Science. He provides valuable guidance and mentorship to club members.",
      techIcons: [<SiPython />, <SiReact />, <SiGooglecloud />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-blue-600">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
        </span>
      )
    },
    {
      id: 2,
      name: "Koushik Gautham",
      role: "Club Advisor",
      department: "B.Tech CSE 7 AI&DS",
      email: "koushik.gautham@ggc.edu",
      bio: "Koushik Gautham is a senior student pursuing B.Tech in Computer Science Engineering with specialization in Artificial Intelligence and Data Science. He brings experience and leadership to guide the club's vision.",
      techIcons: [<SiJavascript />, <SiNodedotjs />, <SiPython />],
      centerContent: (
        <span className="w-20 h-20 inline-block text-green-600">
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
          <h1>Advisors</h1>
          <p>Experienced mentors guiding our vision and providing invaluable guidance</p>
        </div>
      </div>

      <div className="team-content">
        <div className="container">
          <div style={{ position: 'relative' }}>
            <ChromaGrid
              items={advisors.map((m) => ({
                image: getMemberImage(m.name) || 'https://i.pravatar.cc/300',
                title: m.name,
                subtitle: m.role,
                handle: m.department,
                borderColor: '#06B6D4',
                gradient: 'linear-gradient(135deg,#06B6D4,#000)',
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

export default AdvisorsDetailPage;
