import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { request } from '../api/http.js';
import { JobCard } from '../components/JobCard.jsx';
import { Icon } from '../components/Icon.jsx';
import { useJobFilters } from '../hooks/useJobFilters.js';

const steps = [
  { number: '01', icon: 'search', title: 'Explore real openings', text: 'Search current vacancies by role, location, category, and work type.' },
  { number: '02', icon: 'people', title: 'Show what you can do', text: 'Build a profile, add your skills, and share a CV with employers.' },
  { number: '03', icon: 'check', title: 'Move forward with clarity', text: 'Apply once and follow each update from your dashboard.' },
];

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const filters = useJobFilters();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    request('/jobs?limit=3')
      .then(data => { if (active) setJobs(data.jobs); })
      .catch(problem => { if (active) setError(problem.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const search = event => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? '/jobs?q=' + encodeURIComponent(term) : '/jobs');
  };

  return <>
    <section className="hero home-hero">
      <div className="hero-inner">
        <div className="hero-copy-panel">
          <div className="eyebrow"><span className="live-dot"/>A clearer way to find your next role</div>
          <h1>Find work that<br/><em>fits your future.</em></h1>
          <p className="hero-copy">JobConnect brings job seekers and employers together through thoughtful profiles, clear opportunities, and a more personal application journey.</p>
          <form className="search-box home-search" onSubmit={search} role="search">
            <Icon name="search" size={20}/>
            <label className="sr-only" htmlFor="hero-search">Search by job title, skill, or company</label>
            <input id="hero-search" list="home-job-title-suggestions" placeholder="Job title, skill, or company" value={query} onChange={event => setQuery(event.target.value)}/>
            <datalist id="home-job-title-suggestions">{filters.titles.map(title => <option key={title} value={title}/>)}</datalist>
            <button className="button button-primary" type="submit">Search roles <Icon name="arrow" size={16}/></button>
          </form>
          <div className="hero-meta"><span>Thoughtful hiring. Real opportunities.</span><span>Made for the next step in your career.</span></div>
        </div>
        <figure className="hero-visual">
          <img src="/hero-work.svg" alt="A professional reviewing job opportunities on a laptop at a desk"/>
          <figcaption><span className="hero-visual-dot"/><span><strong>Find your next opportunity</strong><small>Good work starts with a good connection.</small></span></figcaption>
        </figure>
      </div>      <div className="hero-orbit orbit-one" aria-hidden="true"/><div className="hero-orbit orbit-two" aria-hidden="true"/>
      <div className="hero-stamp" aria-hidden="true"><span>JC</span><small>Work with<br/>purpose</small></div>
    </section>

    <section className="section home-trending">
      <div className="section-heading">
        <div><div className="eyebrow muted">Start with what matters</div><h2>Search with<br/><em>direction.</em></h2></div>
        <Link className="text-link" to="/jobs">Browse all jobs <Icon name="arrow" size={16}/></Link>
      </div>
      {filters.categories.length ? <div className="category-chips" aria-label="Browse job categories">
        {filters.categories.slice(0, 8).map(category => <Link className="category-chip" key={category} to={'/jobs?category=' + encodeURIComponent(category)}>{category}<Icon name="arrow" size={14}/></Link>)}
      </div> : <p className="section-note">Browse every open role, or search by a title, skill, or location that suits you.</p>}
    </section>

    <section className="section home-opportunities">
      <div className="section-heading">
        <div><div className="eyebrow muted">The latest openings</div><h2>Opportunities with<br/><em>room to grow.</em></h2></div>
        <Link className="text-link" to="/jobs">Explore all jobs <Icon name="arrow" size={16}/></Link>
      </div>
      {error ? <div className="notice" role="alert">{error} Please try again when the job service is available.</div> : loading ? (
        <div className="empty-state" role="status">Loading current opportunities...</div>
      ) : jobs.length ? <div className="job-list">{jobs.map(job => <JobCard key={job.id} job={job}/>)}</div> : (
        <div className="empty-state"><span className="empty-icon"><Icon name="compass" size={25}/></span><h3>New opportunities are on the way</h3><p>Search all current vacancies or create a seeker profile to be ready for the next opening.</p><Link className="button button-light button-small" to="/jobs">Browse open jobs <Icon name="arrow" size={15}/></Link></div>
      )}
    </section>

    <section className="section how-it-works">
      <div className="eyebrow muted">A straightforward process</div><h2 className="section-title">A better connection,<br/><em>step by step.</em></h2>
      <div className="steps-grid">{steps.map(step => <article className="step-card" key={step.number}><span className="step-icon"><Icon name={step.icon} size={21}/></span><span className="step-number">{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
    </section>

    <section className="section home-values">
      <div className="values-copy"><div className="eyebrow muted">Built around people</div><h2>Good work begins<br/><em>with trust.</em></h2><p>Job searching can feel uncertain. We make the process easier to understand, keep applications in one place, and help employers review candidates with care.</p><Link className="text-link" to="/about">Learn about JobConnect <Icon name="arrow" size={16}/></Link></div>
      <div className="values-list">
        <div><Icon name="shield" size={21}/><span><strong>Respect and privacy</strong><small>Candidate information stays within the hiring process.</small></span></div>
        <div><Icon name="compass" size={21}/><span><strong>Clear next steps</strong><small>Applications have a status you can follow.</small></span></div>
        <div><Icon name="people" size={21}/><span><strong>Better connections</strong><small>Skills and opportunities meet in one place.</small></span></div>
      </div>
    </section>

    <section className="cta-band home-cta">
      <div><div className="eyebrow">Your next chapter starts here</div><h2>Ready to take<br/><em>the next step?</em></h2></div>
      <div className="cta-actions"><Link className="button button-cream" to="/register">Create an account <Icon name="arrow" size={16}/></Link><Link className="cta-secondary" to="/contact">Talk to our team</Link></div>
    </section>

    <section className="section home-faq">
      <div className="eyebrow muted">A few useful answers</div><h2 className="section-title">Frequently asked<br/><em>questions.</em></h2>
      <div className="faq-list">
        <details><summary>Is it free to create a job seeker account?</summary><p>Yes. Job seekers can create a profile, add skills, browse vacancies, and track submitted applications.</p></details>
        <details><summary>How do I apply for a role?</summary><p>Create a seeker account, complete your profile, upload a PDF CV, then open a vacancy and choose Apply.</p></details>
        <details><summary>How do employers publish vacancies?</summary><p>Employers create a company profile and submit a vacancy. An administrator reviews it before it appears publicly.</p></details>
      </div>
    </section>
  </>;
}

