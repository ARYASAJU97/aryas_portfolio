
import React from 'react';

function Experience() {

  const experiences = [
    {
      role: 'Technical Lead – Cochin',
      company: 'IPCS Global',
      period: 'Present',
      responsibilities: [
        'Managing technical and academic activities at the Cochin branch.',
        'Providing technical guidance and mentoring students in Python Full Stack development.',
        'Supporting curriculum alignment, project development and academic quality.',
        'Coordinating technical activities and supporting faculty development.'
      ]
    },
    {
      role: 'Python Full Stack Instructor',
      company: 'IPCS Global',
      period:'February 2024 – Present',
      responsibilities: [
        'Teaching Python programming and Full Stack development.',
        'Training students in Django, HTML, CSS, JavaScript and React.',
        'Guiding students through practical exercises and full stack projects.',
        'Helping students improve their programming and problem-solving skills.'
      ]
    }
  ];

  return (
    <section className="experience-section" id="experience">
      <div className="container">

        <div className="section-heading">
          <p>MY PROFESSIONAL JOURNEY</p>
          <h2>Experience</h2>
        </div>

        <div className="experience-container">

          {experiences.map((experience, index) => (
            <div className="experience-card" key={index}>

              <div className="experience-header">
                <div>
                  <h3>{experience.role}</h3>
                  <h4>{experience.company}</h4>
                </div>

                <span className="experience-period">
                  {experience.period}
                </span>
              </div>

              <ul>
                {experience.responsibilities.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Experience;
