import React, { useState } from 'react';
import './SkillsApp.css';

const SkillsApp = () => {
  const [selectedCategory, setSelectedCategory] = useState('Frontend');
  
  const skillCategories = {
    'Frontend': {
      icon: '🎨',
      skills: [
        { name: 'React', level: 90, experience: '3 years' },
        { name: 'Vue.js', level: 85, experience: '2 years' },
        { name: 'JavaScript', level: 95, experience: '4 years' },
        { name: 'TypeScript', level: 80, experience: '2 years' },
        { name: 'CSS/SCSS', level: 90, experience: '4 years' },
        { name: 'HTML5', level: 95, experience: '4 years' }
      ]
    },
    'Backend': {
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 85, experience: '3 years' },
        { name: 'Python', level: 80, experience: '2 years' },
        { name: 'Express.js', level: 85, experience: '3 years' },
        { name: 'MongoDB', level: 75, experience: '2 years' },
        { name: 'PostgreSQL', level: 70, experience: '1.5 years' },
        { name: 'REST APIs', level: 90, experience: '3 years' }
      ]
    },
    'DevOps': {
      icon: '🚀',
      skills: [
        { name: 'Docker', level: 70, experience: '1 year' },
        { name: 'AWS', level: 65, experience: '1 year' },
        { name: 'Git', level: 90, experience: '4 years' },
        { name: 'Linux', level: 75, experience: '2 years' },
        { name: 'CI/CD', level: 60, experience: '6 months' },
        { name: 'Nginx', level: 55, experience: '6 months' }
      ]
    },
    'Tools': {
      icon: '🛠️',
      skills: [
        { name: 'VS Code', level: 95, experience: '4 years' },
        { name: 'Figma', level: 80, experience: '2 years' },
        { name: 'Postman', level: 85, experience: '3 years' },
        { name: 'Webpack', level: 70, experience: '2 years' },
        { name: 'Jest', level: 75, experience: '2 years' },
        { name: 'Chrome DevTools', level: 90, experience: '3 years' }
      ]
    }
  };

  const getSkillColor = (level) => {
    if (level >= 90) return '#34c759';
    if (level >= 75) return '#007aff';
    if (level >= 60) return '#ff9500';
    return '#ff3b30';
  };

  return (
    <div className="skills-app">
      <div className="system-header">
        <div className="system-icon">💻</div>
        <div className="system-info">
          <h2>System Skills</h2>
          <p>Technical Proficiency Overview</p>
        </div>
        <div className="system-status">
          <div className="status-indicator active"></div>
          <span>All Systems Operational</span>
        </div>
      </div>
      
      <div className="skills-content">
        <div className="categories-sidebar">
          <h3>Categories</h3>
          {Object.keys(skillCategories).map((category) => (
            <div 
              key={category}
              className={`category-item ${selectedCategory === category ? 'selected' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              <span className="category-icon">{skillCategories[category].icon}</span>
              <span className="category-name">{category}</span>
              <span className="skill-count">{skillCategories[category].skills.length}</span>
            </div>
          ))}
        </div>
        
        <div className="skills-detail">
          <div className="category-header">
            <h3>
              {skillCategories[selectedCategory].icon} {selectedCategory} Skills
            </h3>
            <div className="category-stats">
              <span>{skillCategories[selectedCategory].skills.length} Skills</span>
              <span>Avg: {Math.round(skillCategories[selectedCategory].skills.reduce((acc, skill) => acc + skill.level, 0) / skillCategories[selectedCategory].skills.length)}%</span>
            </div>
          </div>
          
          <div className="skills-grid">
            {skillCategories[selectedCategory].skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <div className="skill-header">
                  <h4>{skill.name}</h4>
                  <span className="skill-level">{skill.level}%</span>
                </div>
                
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ 
                      width: `${skill.level}%`,
                      backgroundColor: getSkillColor(skill.level)
                    }}
                  ></div>
                </div>
                
                <div className="skill-experience">
                  Experience: {skill.experience}
                </div>
              </div>
            ))}
          </div>
          
          <div className="skill-summary">
            <h4>Proficiency Legend</h4>
            <div className="legend">
              <div className="legend-item">
                <div className="legend-color expert"></div>
                <span>90-100% Expert</span>
              </div>
              <div className="legend-item">
                <div className="legend-color advanced"></div>
                <span>75-89% Advanced</span>
              </div>
              <div className="legend-item">
                <div className="legend-color intermediate"></div>
                <span>60-74% Intermediate</span>
              </div>
              <div className="legend-item">
                <div className="legend-color beginner"></div>
                <span>0-59% Beginner</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsApp;