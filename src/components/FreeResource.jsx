export default function FreeResource() {
  return (
    <section className="section" id="free-resource">
     <div className="wrap">
      <div className="research" style={{gridTemplateColumns: '1fr 1fr', alignItems: 'center'}}>
       <div>
        <div className="eyebrow">Free starter resource</div>
        <h2>A practical hygiene checklist for makeup artists.</h2>
        <p>Start with a simple, printable checklist for preparing a workstation, handling products thoughtfully, managing reusable and single-use tools, and reviewing client-safety routines.</p>
        <p className="small">This introductory resource is educational. Always follow the product label, manufacturer instructions, local requirements and relevant professional guidance.</p>
        <a className="btn dark" href="professional-makeup-hygiene-checklist.pdf" download>Download the free checklist (PDF)</a>
       </div>
       <div className="research-box" style={{background: '#eee5db', color: '#2e2925'}}>
        <div className="eyebrow">Inside the checklist</div>
        <h3 style={{color: '#2e2925'}}>A better routine starts before the first brushstroke.</h3>
        <ul className="research-list">
         <li><strong>01</strong><div><b>Before the appointment</b><p>Prepare a clean workspace and check product condition and instructions.</p></div></li>
         <li><strong>02</strong><div><b>During the service</b><p>Keep clean and used tools separate and avoid avoidable product contamination.</p></div></li>
         <li><strong>03</strong><div><b>After the service</b><p>Follow suitable cleaning and disinfection procedures and store equipment appropriately.</p></div></li>
        </ul>
       </div>
      </div>
     </div>
    </section>
  )
}
