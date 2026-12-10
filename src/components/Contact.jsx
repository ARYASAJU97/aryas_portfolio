
import React from 'react';
import { FaEnvelope,FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa';

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <div className="section-heading">
          <p>LET'S CONNECT</p>
          <h2>Contact Me</h2>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">

            <div className="contact-content">
              <h3>Let's Work Together</h3>

              <p>
                I'm open to opportunities where I can contribute
                my skills, build meaningful applications and grow
                as a Full Stack Developer.
              </p>

              <div className="contact-details">

               <div className="contact-item">
               <FaEnvelope />
               <a href="mailto:sajumg04@gmail.com">
                sajumg04@gmail.com
               </a>
               </div>
                

                <div className="contact-item">
                  <FaMapMarkerAlt />
                  <span>Kochi, Kerala, India</span>
                </div>

              </div>

             
<div className="contact-socials">

  <a
    href="https://www.linkedin.com/in/arya-saju-500827251/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn Profile"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://github.com/ARYASAJU97"
    target="_blank"
    rel="noreferrer"
    aria-label="GitHub Profile"
  >
    <FaGithub />
  </a>

</div>


            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
