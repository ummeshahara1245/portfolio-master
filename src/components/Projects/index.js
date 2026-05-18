import { useEffect, useState } from 'react'

import Loader from 'react-loaders'

import projImg1 from '../../assets/images/project1.png'
import projImg2 from '../../assets/images/project2.png'
import projImg3 from '../../assets/images/project3.png'
import projImg4 from '../../assets/images/project4.png'
import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const projectsData = [
  {
    id: 1,
    title: 'BabyCare Guidelines',
    category: 'HEALTHCARE',
    year: '2024',
    status: 'COMPLETED',
    description: 'A complete medical guideline app for newborns to toddlers, providing expert health advice for new parents.',
    image: projImg1,
    url: 'https://inspiring-stardust-92eed6.netlify.app/', // আপনার লাইভ লিঙ্ক
  },
  {
    id: 2,
    title: 'Daily Bazar E-comm',
    category: 'E-COMMERCE',
    year: '2024',
    status: 'COMPLETED',
    description: 'A robust grocery platform inspired by Chaldal, featuring local payment gateway integration and fast checkout.',
    image: projImg2,
    url: 'https://daily-bazar-bd.web.app',
  },
  {
    id: 3,
    title: 'Visit Nature Travel',
    category: 'TOURISM',
    year: '2024',
    status: 'COMPLETED',
    description: 'Full-stack travel booking site with package selection, user dashboards, and real-time booking status.',
    image: projImg3,
    url: 'https://bespoke-cendol-d484af.netlify.app/',
  },
  {
    id: 4,
    title: 'NBR Audit Tracker',
    category: 'FINTECH',
    year: '2024',
    status: 'COMPLETED',
    description: 'Specialized tool for checking tax audit status using TIN database, built with React and optimized search logic.',
    image: projImg4,
    url: 'https://nbr-audit-tracker-qffu.vercel.app/',
  }
]

const Projects = () => {
  const [letterClass, setLetterClass] = useState('text-animate')

  useEffect(() => {
    setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 3000)
  }, [])

  return (
    <>
      <div className="container projects-page">
        <div className="left-content-pane">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={'Projects'.split('')}
              idx={15}
            />
          </h1>
          <p>
            Explore my recently completed works. I specialize in building
            high-quality websites using WordPress and modern React frameworks.
            Each project represents a solution to real-world challenges.
          </p>
        </div>

        <div className="right-scroll-pane">
          <div className="projects-grid">
            {projectsData.map((project) => (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                key={project.id}
                className="mini-project-card"
              >
                <div className="card-top">
                  <span>{project.category} {project.year}</span>
                  <div className="dot-status">{project.status}</div>
                </div>
                <div className="image-holder">
                  <div className="scroll-wrapper">
                    <img src={project.image} alt={project.title} />
                  </div>
                </div>
                <div className="card-bottom">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  )
}

export default Projects