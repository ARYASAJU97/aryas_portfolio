
import React from 'react';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About Me</h2>
        </div>

        <div className="row align-items-center">

          <div className="col-lg-5 mb-4 mb-lg-0">
            <div className="about-card">
              <h3>Full Stack Developer</h3>
              <p>
                Passionate about building modern,
                scalable and user-friendly web applications.
              </p>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="about-content">

              <h3>
                Turning Ideas Into Web Applications
              </h3>

              <p>
                I'm Arya Saju, a Full Stack Developer with
                a background in Python development and
                technical project guidance.

                I have experience working with Python,
                Django, React, JavaScript and MySQL to
                develop web applications and practical
                software solutions.
              </p>

              <p>
                Along with my development experience,
                I work as a Technical Lead at IPCS Global,
                Cochin, where I contribute to technical
                guidance, student project development
                and academic activities.
              </p>

              <p>
                I'm continuously improving my development
                skills and exploring modern technologies
                to build efficient and meaningful applications.
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;
