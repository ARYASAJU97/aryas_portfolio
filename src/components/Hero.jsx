
import React from 'react';

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center">

          {/* Left Side - Introduction */}
          <div className="col-lg-7">
            <p className="hero-greeting">
              HELLO, I'M
            </p>

            <h1>Arya Saju</h1>

            <h2>
              Full Stack Developer
            </h2>

            <p className="hero-description">
              I am a Full Stack Developer specializing in
              Python, Django, React and modern web technologies.
              I enjoy building scalable web applications,
              developing backend systems and creating
              user-friendly digital experiences.
            </p>

            {/* Hero Buttons */}
            <div className="hero-buttons">

              <a
                href="#projects"
                className="hero-btn hero-btn-primary"
              >
                View My Projects
              </a>

              <a
                href="#contact"
                className="hero-btn hero-btn-secondary"
              >
                Get In Touch
              </a>

              {/* View Resume */}
              <a
                href="/AryaSajuTeacher.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-btn hero-btn-secondary"
              >
                View Resume
              </a>

            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="col-lg-5 text-center">
            <div className="hero-image-wrapper">
              <img
                src="/arya-profile.webp"
                alt="Arya Saju - Full Stack Developer"
                className="hero-profile-image"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
