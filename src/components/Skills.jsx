
import React from 'react';

function Skills() {

  const skillCategories = [
  {
    title: 'Frontend Development',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap']
  },
  {
    title: 'Backend Development',
    skills: ['Python', 'Django', 'Node.js', 'Express.js', 'REST APIs']
  },
  {
    title: 'Database Management',
    skills: ['MySQL','MongoDB']
  },
  {
    title: 'Tools & Technologies',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code']
  }
];

  return (
    <section className="skills-section" id="skills">
      <div className="container">

        <div className="section-heading">
          <p>MY TECHNICAL EXPERTISE</p>
          <h2>Technical Skills</h2>
        </div>

        <div className="row">

          {skillCategories.map((category, index) => (
            <div className="col-lg-6 col-md-6 mb-4" key={index}>

              <div className="skill-card">

                <h3>{category.title}</h3>

                <div className="skill-list">
                  {category.skills.map((skill, skillIndex) => (
                    <span className="skill-item" key={skillIndex}>
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Skills;
