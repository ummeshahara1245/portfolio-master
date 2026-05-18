import { useEffect, useState } from 'react'

import { faBriefcase, faGraduationCap, faLaptopCode } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Loader from 'react-loaders'

import AnimatedLetters from '../AnimatedLetters'

import './index.scss'

const workExperience = [
  {
    id: 1,
    company: 'Independent Freelance Projects',
    companyUrl: '#',
    position: 'Full-Stack Developer',
    duration: '2024 - Present',
    location: 'Remote',
    icon: faLaptopCode,
    achievements: [
      'Successfully developed a Nature Travel Booking platform and an NBR Audit Tracker using the MERN stack.',
      'Built a specialized BabyCare guideline application, focusing on high-performance UI and complex data structures.',
      'Implemented secure local payment gateways (bKash/Nagad) for various e-commerce solutions.'
    ]
  },
  {
    id: 2,
    company: 'WordPress & CMS Solutions',
    companyUrl: '#',
    position: 'Web Developer (Contract)',
    duration: '2023 - 2024',
    location: 'Remote',
    icon: faBriefcase,
    achievements: [
      'Customized and launched 10+ professional WordPress sites using Elementor and custom SCSS.',
      'Optimized website speed and SEO, achieving a 90+ score on Google PageSpeed Insights for client projects.',
      'Converted complex Figma designs into pixel-perfect WordPress themes with a focus on responsiveness.'
    ]
  },
  {
    id: 3,
    company: 'Self-Driven Technical Training',
    companyUrl: 'https://github.com/',
    position: 'Advanced React & MERN Learner',
    duration: '2023 - Present',
    location: 'Bangladesh',
    icon: faGraduationCap,
    achievements: [
      'Mastered core React.js concepts (Hooks, Context API, Redux) and backend integration with Node.js/MongoDB.',
      'Dedicated 500+ hours to building open-source projects on GitHub, focusing on clean code and modular architecture.',
      'Refined frontend skills by implementing advanced SCSS animations and interactive UI components.'
    ]
  }
]

const Experience = () => {
  const [letterClass, setLetterClass] = useState('text-animate')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container experience-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={'Experience'.split('')}
              idx={15}
            />
          </h1>
          <p>
            Although I began my journey as a self-taught developer, my "Experience"
            is built through hundreds of hours of coding and delivering real-world
            projects. I specialize in turning complex ideas into functional,
            high-performance web applications.
          </p>
        </div>

        <div className="experience-container">
          <div className="timeline">
            {workExperience.map((job, index) => (
              <div
                key={job.id}
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
              >
                <div className="timeline-marker">
                  <FontAwesomeIcon icon={job.icon} />
                </div>
                <div className="timeline-content">
                  <div className="job-header">
                    <h3 className="company-name">
                      <a href={job.companyUrl} target="_blank" rel="noreferrer">
                        {job.company}
                      </a>
                    </h3>
                    <h4 className="position">{job.position}</h4>
                    <div className="job-meta">
                      <span className="duration">{job.duration}</span>
                      <span className="location">{job.location}</span>
                    </div>
                  </div>
                  <ul className="achievements">
                    {job.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  )
}

export default Experience