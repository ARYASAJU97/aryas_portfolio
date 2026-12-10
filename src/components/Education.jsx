
import React from 'react';

function Education() {

  const educationDetails = [
    {
      degree: 'Master of Computer Applications',
      shortName: 'MCA',
      institution: 'APJ Abdul Kalam Technological University',
      level: 'Postgraduate'
    },
    {
      degree: 'Bachelor of Computer Applications',
      shortName: 'BCA',
      institution: 'Mahatma Gandhi University',
      level: 'Undergraduate'
    }
  ];

  return (
    <section className="education-section" id="education">
      <div className="container">

        <div className="section-heading">
          <p>MY ACADEMIC BACKGROUND</p>
          <h2>Education</h2>
        </div>

        <div className="row justify-content-center">

          {educationDetails.map((education, index) => (
            <div className="col-md-6 mb-4" key={index}>

              <div className="education-card">

                <div className="education-icon">
                  <span>{education.shortName}</span>
                </div>

                <h3>{education.degree}</h3>

                <h4>{education.institution}</h4>

                <p>{education.level} Degree</p>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Education;
