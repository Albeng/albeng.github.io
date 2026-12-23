import { useState, useEffect } from 'react'
import './App.css'

const projects = [
  {
    id: 5,
    featured: true,
    title: 'PrimeFans — Creator Agency CRM',
    description: 'A full-stack CRM for creator agencies. Managers assign staff, track shifts and compare revenue by creator. Each sale stores the commission rate in effect when the team logged it.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    live: `${import.meta.env.BASE_URL}projects/primefans.html`,
    liveLabel: 'View Case Study',
    code: null,
    image: `${import.meta.env.BASE_URL}images/primefans-cover.svg`,
    alt: 'PrimeFans dashboard illustration with sample sales, commissions and a 30-day revenue chart',
  },
  {
    id: 4,
    featured: true,
    title: 'PrimePOS — Cloud POS System',
    description: 'A multi-tenant point-of-sale application for small businesses, with owner and staff accounts, inventory, sales tracking, shift management, and lifetime licensing. Available on Windows, Android, and the web.',
    tags: ['JavaScript', 'Node.js', 'Express', 'Electron', 'Android'],
    live: 'https://primeterminal.up.railway.app/',
    liveLabel: 'Open App',
    code: null,
    image: `${import.meta.env.BASE_URL}images/primepos-cover.webp`,
    alt: 'Illustrative PrimePOS product mockup showing desktop and mobile checkout',
  },
  {
    id: 1,
    title: 'JavaScript Calculator',
    description: 'A clean calculator built with HTML, CSS, and JavaScript. Supports basic arithmetic operations with a simple, intuitive interface.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://albeng.github.io/JS-Calculator/',
    code: 'https://github.com/albeng',
    image: 'https://images.unsplash.com/photo-1587145820266-a5151ecd9b0b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Rock Paper Scissors',
    description: 'Classic game built from scratch. Tracks player and computer scores with a clean UI and instant feedback.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://albeng.github.io/RPS-Project/',
    code: 'https://github.com/albeng',
    image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Library App',
    description: 'A simple library application that lets you add, display, and manage books. Built with pure HTML, CSS, and JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://albeng.github.io/Library-app/',
    code: 'https://github.com/albeng',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
  },
]

const services = [
  {
    icon: '📱',
    title: 'Web Design',
    description: 'Clean and responsive layouts that look great on every device. Focused on usability, visual hierarchy, and modern design principles.',
  },
  {
    icon: '</>',
    title: 'Web Development',
    description: 'Building fast, accessible websites using semantic HTML, modern CSS, and vanilla JavaScript with attention to performance.',
  },
  {
    icon: '🖥️',
    title: 'Front-end Development',
    description: 'Turning designs into interactive experiences. Creating smooth interfaces and functional components that users enjoy.',
  },
]

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = ['home', 'services', 'projects', 'contact']
      let current = 'home'
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) {
          current = id
        }
      }
      setActiveSection(current)
    }

    // A case-study link can reach the page before React mounts the target.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thanks for your message! (Demo form — connect it to Formspree or your backend)')
  }

  return (
    <>
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="container nav">
          <a href="#home" className="logo">A<span>a</span>.</a>
          <ul className="nav-links">
            <li><a href="#home" className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
            <li><a href="#services" className={activeSection === 'services' ? 'active' : ''}>Services</a></li>
            <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
            <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
          </ul>
          <a href="#contact" className="btn btn-primary nav-cta">Contact Me</a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <span className="hero-label">Hello, I'm</span>
            <h1>Alvin Alvaro</h1>
            <p className="hero-subtitle">
              Front-end <span>Web Developer</span>
            </p>
            <p className="hero-tagline">
              I build clean, responsive, and user-friendly websites with modern HTML, CSS, and JavaScript.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">View Projects</a>
              <a href="#contact" className="btn btn-outline">Contact Me</a>
            </div>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="container">
          <span className="section-label">What I Do</span>
          <h2 className="section-title">My <span>Services</span></h2>
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.title} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="container">
          <span className="section-label">Selected Work</span>
          <h2 className="section-title">My <span>Projects</span></h2>
          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.id} className={project.featured ? "project-card featured" : "project-card"}>
                <div className="project-image">
                  <img src={project.image} alt={project.alt || `${project.title} screenshot`} />
                </div>
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      {project.liveLabel || "Live Demo"}
                    </a>
                    {project.code && (
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                      >
                        Code
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-info">
              <h2>Contact <span>Me</span></h2>
              <p>
                Have a project in mind or just want to say hello? Feel free to reach out.
                I’m always open to new opportunities.
              </p>
              <ul className="contact-details">
                <li>
                  <span>📧</span>
                  <a href="mailto:alvinalvaro146@gmail.com">alvinalvaro146@gmail.com</a>
                </li>
                <li>
                  <span>📱</span>
                  <a href="tel:+639709187375">09709187375</a>
                </li>
              </ul>
              <div className="socials">
                <a
                  href="https://github.com/albeng"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.207 11.387.6.113.793-.26.793-.577 0-.285-.01-1.04-.016-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.386-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.333-5.467-5.93 0-1.31.468-2.382 1.236-3.222-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404 11.5 11.5 0 0 1 3.003.404c2.29-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.873.12 3.176.77.84 1.235 1.912 1.235 3.222 0 4.61-2.807 5.624-5.48 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .32.192.694.8.576C20.565 21.796 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
                <a href="#" aria-label="Facebook">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
                  </svg>
                </a>
                <a href="#" aria-label="Instagram">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                  </svg>
                </a>
              </div>
            </div>

            <form className="contact-form"
            action="https://formspree.io/f/myejkngy"  
              method="POST">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" name="name" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" placeholder="john@example.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="How can I help you?" required />
              </div>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>© {new Date().getFullYear()} Alvin Alvaro. Built with React.</p>
        </div>
      </footer>
    </>
  )
}

export default App