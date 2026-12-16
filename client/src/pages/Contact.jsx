import { useState } from 'react';
import { Icon } from '../components/Icon.jsx';

const emailAddress = 'chijiokeheavens@gmail.com';
const phoneNumber = '09076629400';
const whatsappUrl = 'https://wa.me/2349076629400';

export default function Contact() {
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');

  const composeEmail = event => {
    event.preventDefault();
    const emailSubject = subject.trim() || 'Hello JobConnect';
    const body = 'Hello JobConnect team,\n\n' + message.trim() + '\n\nFrom: ' + name.trim();
    window.location.href = 'mailto:' + emailAddress + '?subject=' + encodeURIComponent(emailSubject) + '&body=' + encodeURIComponent(body);
    setNotice('Your email app should open with a draft. Review it there and press Send to contact us.');
  };

  return <>
    <section className="page-hero contact-hero"><div className="section">
      <div className="eyebrow muted">Contact JobConnect</div>
      <h1 className="page-title">We are here<br/><em>to help you move forward.</em></h1>
      <p className="page-intro">Questions about finding a role, hiring, or using the platform? Reach out using whichever channel works for you.</p>
    </div></section>
    <section className="section contact-layout">
      <div className="contact-intro"><div className="eyebrow muted">Get in touch</div><h2>Talk to a<br/><em>real person.</em></h2>
        <p>Send us a note or call or WhatsApp us. We will be glad to hear what you need help with.</p>
        <div className="contact-details">
          <a className="contact-card" href={'mailto:' + emailAddress}><span className="contact-icon"><Icon name="mail" size={20}/></span><span><small>Email</small><strong>{emailAddress}</strong></span><Icon name="arrow" size={16}/></a>
          <a className="contact-card" href={'tel:' + phoneNumber}><span className="contact-icon"><Icon name="phone" size={20}/></span><span><small>Call us</small><strong>{phoneNumber}</strong></span><Icon name="arrow" size={16}/></a>
          <a className="contact-card" href={whatsappUrl} target="_blank" rel="noreferrer"><span className="contact-icon"><Icon name="chat" size={20}/></span><span><small>WhatsApp</small><strong>{phoneNumber}</strong></span><Icon name="arrow" size={16}/></a>
        </div>
      </div>
      <div className="contact-form-card"><h2>Write to us</h2><p>Your message will open as a draft in your email app.</p>
        <form className="form-stack contact-form" onSubmit={composeEmail}>
          <label htmlFor="contact-name">Your name</label><input id="contact-name" required maxLength="120" value={name} onChange={event => setName(event.target.value)} placeholder="How should we address you?"/>
          <label htmlFor="contact-subject">Subject</label><input id="contact-subject" maxLength="140" value={subject} onChange={event => setSubject(event.target.value)} placeholder="What can we help with?"/>
          <label htmlFor="contact-message">Message</label><textarea id="contact-message" required minLength="5" maxLength="3000" rows="6" value={message} onChange={event => setMessage(event.target.value)} placeholder="Tell us a little more..."/>
          <button className="button button-primary" type="submit">Create email draft <Icon name="arrow" size={16}/></button>
        </form>
        {notice && <p className="form-success" role="status">{notice}</p>}
      </div>
    </section>
  </>;
}

