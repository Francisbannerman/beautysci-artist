// Change this to the inbox that should receive enquiries.
const CONTACT_EMAIL = 'livprimebeauty@gmail.com'

function handleSubmit(e) {
  e.preventDefault()
  const d = new FormData(e.currentTarget)
  const subject = encodeURIComponent('Beauty Sci-Artist enquiry: ' + d.get('interest'))
  const body = encodeURIComponent(
    'Name: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\nInterest: ' + d.get('interest') + '\n\n' + d.get('message'),
  )
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
}

export default function Contact() {
  return (
    <section className="section contact" id="contact">
     <div className="wrap contact-grid">
      <div><div className="eyebrow">Get in touch</div><h2>Let’s make beauty science useful.</h2><p>Interested in a workshop, article, research collaboration, speaking opportunity or partnership? Send a message to start a conversation.</p><p><strong>For:</strong> Makeup artists · Beauticians · Beauty schools · Researchers · Brands · Institutions · Curious consumers</p><p className="small">For this starter version, enquiries open an email to the existing Liv Prime Makeup Artistry inbox. You can replace it with a dedicated Beauty Sci-Artist email at any time. Course registration and payments are not yet connected.</p></div>
      <form className="form" id="contactForm" onSubmit={handleSubmit}>
       <label htmlFor="name">Your name</label><input id="name" name="name" required placeholder="Name" />
       <label htmlFor="email">Email address</label><input id="email" name="email" type="email" required placeholder="you@example.com" />
       <label htmlFor="interest">I’m contacting you about</label><select id="interest" name="interest"><option>Training or workshop</option><option>Research collaboration</option><option>Article or media enquiry</option><option>Partnership</option><option>General question</option></select>
       <label htmlFor="message">Message</label><textarea id="message" name="message" required placeholder="Tell me a little about your enquiry…"></textarea>
       <button className="btn dark" type="submit">Prepare email enquiry</button>
       <p className="notice">This demo form opens your email application; it does not store or submit personal information to a server.</p>
      </form>
     </div>
    </section>
  )
}
