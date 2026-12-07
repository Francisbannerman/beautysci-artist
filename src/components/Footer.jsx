export default function Footer() {
  return (
    <footer className="footer"><div className="wrap footer-row"><div><a className="brand" href="#home">BEAUTY SCI-ARTIST<span>by Olivia Dornu</span></a><p>Beauty, Health & Science · Ghana</p></div><div className="footer-links"><a href="#education">Education</a><a href="#programmes">Courses</a><a href="#journal">Journal</a><a href="#research">Research</a><a href="#contact">Contact</a><a href="privacy.html">Privacy</a></div></div><div className="wrap"><p className="small">© <span id="year">{new Date().getFullYear()}</span> Beauty Sci-Artist. Content is for education and information, not medical advice. Research ideas are proposals unless explicitly identified as completed work. <a href="privacy.html">Privacy notice</a>.</p></div></footer>
  )
}
