export default function Hero() {
  return (
    <section className="wrap hero" id="home">
      <div>
        <div className="eyebrow">Where science meets the art of beauty</div>
        <h1>Beauty deserves<br /><em>better science.</em></h1>
        <p>Making beauty science understandable, practical and relevant—for makeup artists, beauticians, beauty students and everyone who wants to make informed choices about beauty.</p>
        <div className="actions"><a className="btn dark" href="#education">Explore the learning hub</a><a className="btn light" href="#research">Discover the research</a></div>
        <p className="small" style={{marginTop: '1rem'}}><a href="professional-makeup-hygiene-checklist.pdf" download>Download the free starter checklist →</a></p>
        <p className="small" style={{marginTop: '1.4rem'}}>Microbiology · Biochemistry · Professional practice · Research</p>
      </div>
      <div className="hero-art" role="img" aria-label="Abstract editorial artwork representing beauty and science">
        <div className="orb"></div><div className="molecule"></div>
        <div className="art-label"><small>Beauty × Health × Science × Artistry</small>Beautiful practice.<br />Evidence-led thinking.</div>
      </div>
    </section>
  )
}
