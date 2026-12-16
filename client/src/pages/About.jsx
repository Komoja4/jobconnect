import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon.jsx';

const principles = [
  { icon:'people', title:'People first', text:'We make room for the people behind every profile, application, and hiring decision.' },
  { icon:'compass', title:'Clarity at every step', text:'Vacancies, application status, and next actions should be easy to understand.' },
  { icon:'shield', title:'Trust matters', text:'Personal information belongs in a protected hiring process and should be handled with care.' },
];

export default function About() {
  return <>
    <section className="page-hero about-hero"><div className="section">
      <div className="eyebrow muted">About JobConnect</div>
      <h1 className="page-title">Work is personal.<br/><em>Finding it should be, too.</em></h1>
      <p className="page-intro">We are building a more thoughtful way for people to find meaningful work and for employers to meet the right candidates.</p>
    </div></section>
    <section className="section about-story">
      <div className="about-story-label"><span className="eyebrow muted">Why we are here</span><div className="about-logo-lockup" aria-label="JobConnect logo"><span className="about-logo-mark">JC</span><span className="about-logo-name">JobConnect<small>CAREERS CONNECTED</small></span></div></div>
      <div className="about-story-copy"><h2>Connecting skills<br/>with <em>opportunity.</em></h2>
        <p>Job searching and hiring can both be difficult to navigate. JobConnect brings vacancies, candidate profiles, applications, and updates into one clear place.</p>
        <p>Job seekers can show their skills, discover relevant openings, and follow an application. Employers can introduce their company, publish roles, and review candidates in an organized way.</p>
        <p>Our goal is simple: make the next step in work easier to find and easier to take.</p>
      </div>
    </section>
    <section className="section about-principles">
      <div className="eyebrow muted">What guides us</div><h2 className="section-title">A useful platform,<br/><em>grounded in care.</em></h2>
      <div className="principle-grid">{principles.map(item => <article className="principle-card" key={item.title}><span className="principle-icon"><Icon name={item.icon} size={22}/></span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>
    <section className="section about-audience">
      <div><span className="eyebrow muted">For job seekers</span><h2>Make your skills<br/><em>easy to discover.</em></h2><p>Build a profile, explore live vacancies, save roles, and keep track of each application.</p><Link className="text-link" to="/register">Create a seeker account <Icon name="arrow" size={15}/></Link></div>
      <div><span className="eyebrow muted">For employers</span><h2>Meet people ready<br/><em>to make a difference.</em></h2><p>Present your company, share opportunities, and review candidates from one workspace.</p><Link className="text-link" to="/register">Join as an employer <Icon name="arrow" size={15}/></Link></div>
    </section>
    <section className="cta-band"><div><div className="eyebrow">A more considered way to connect</div><h2>Let's make the next step<br/><em>a good one.</em></h2></div><Link className="button button-cream" to="/jobs">Explore opportunities <Icon name="arrow" size={16}/></Link></section>
  </>;
}

