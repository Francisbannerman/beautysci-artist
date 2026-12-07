import { useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
    <div className="topbar">Beauty, Health & Science · Evidence-informed beauty education and research</div>
    <header className="wrap nav">
      <a className="brand" href="#home">BEAUTY SCI-ARTIST<span>by Olivia Dornu</span></a>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>Menu ☰</button>
      <nav className={open ? 'navlinks open' : 'navlinks'} aria-label="Main navigation">
        <a href="#about">About</a><a href="#education">Education</a><a href="#programmes">Courses & Workshops</a><a href="#free-resource">Free Resource</a><a href="#journal">Journal</a><a href="#research">Research</a><a href="#contact">Collaborate</a>
      </nav>
    </header>
    </>
  )
}
