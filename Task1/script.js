import { useState } from 'react';
import './styles.css';

export default function Skills() {
  const [showSkills, setShowSkills] = useState(false);

  return (
    <div className="skills-section">
      <button 
        className="skills-btn" 
        onClick={() => setShowSkills(!showSkills)}
      >
        {showSkills ? 'Hide Skills' : 'My Skills'}
      </button>

      {showSkills && (
        <ul className="grid">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
        </ul>
      )}
    </div>
  );
}
