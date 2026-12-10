
import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

function Projects() {
  const projects = [
    {
      title: 'MRI Image Denoising Application',
      description:
        'A Django-based web application for MRI image denoising using Convolutional Neural Networks (CNN). It applies deep learning techniques to reduce noise in MRI images while preserving important image details.',
      technologies: [
        'Python',
        'Django',
        'CNN',
        'Deep Learning',
        'OpenCV',
        'NumPy'
      ],
      github: 'https://github.com/ARYASAJU97/MAINPROJECT'
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>Featured Project</h2>
        </div>

        <div className="row justify-content-center">
          {projects.map((project, index) => (
            <div className="col-lg-8 col-md-10 mb-4" key={index}>
              <div className="project-card">
                <div className="project-card-content">
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology, techIndex) => (
                      <span key={techIndex}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaGithub /> GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
