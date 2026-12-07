export default function Journal() {
  return (
    <section className="band section" id="journal">
     <div className="wrap">
      <div className="section-head"><div className="eyebrow">The journal</div><h2>Clear answers. Better questions.</h2><p>Articles and explainers that translate scientific concepts into useful ideas for everyday beauty practice. The cards below are proposed editorial topics, ready to be developed into full, referenced posts.</p></div>
      <div className="grid">
       <article className="card"><div className="card-top">01</div><div className="card-body"><div className="tag">Hygiene · For MUAs</div><h3>What is the difference between cleaning and disinfecting makeup tools?</h3><p>A practical explainer on why the terms are not interchangeable, and why following the right product instructions matters.</p><a className="textlink" href="#contact">Suggest this article</a></div></article>
       <article className="card"><div className="card-top">02</div><div className="card-body"><div className="tag">Cosmetic science · For everyone</div><h3>Why do cosmetic products need preservatives?</h3><p>An introduction to product formulation, microbial risk and the role preservatives may play when properly selected and used.</p><a className="textlink" href="#contact">Suggest this article</a></div></article>
       <article className="card"><div className="card-top">03</div><div className="card-body"><div className="tag">Research · Beauty industry</div><h3>What could Ghana learn from research on makeup hygiene practices?</h3><p>Introducing the questions behind a proposed study of knowledge, attitudes and practices among professional makeup artists in Ghana.</p><a className="textlink" href="#contact">Suggest this article</a></div></article>
      </div>
      <p className="small" style={{marginTop: '1.2rem'}}>Journal status: these are planned topics, not published research findings. Articles should include credible references, publication dates and clear distinctions between evidence and opinion.</p>
     </div>
    </section>
  )
}
