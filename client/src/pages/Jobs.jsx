import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { request } from '../api/http.js';
import { JobCard } from '../components/JobCard.jsx';
import { useJobFilters } from '../hooks/useJobFilters.js';

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const filters = useJobFilters();

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    const query = new URLSearchParams(params);
    request('/jobs?' + query.toString())
      .then(data => { if (active) setJobs(data.jobs); })
      .catch(problem => { if (active) setError(problem.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [params]);

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  return (
    <section className="section listing-page">
      <div className="eyebrow muted">Find your next chapter</div>
      <h1 className="page-title">Work worth<br/><em>showing up for.</em></h1>
      <p className="page-intro">Explore open roles from teams ready to meet you.</p>
      <div className="filters">
        <label className="filter-search">
          <span aria-hidden="true">⌕</span>
          <input aria-label="Search jobs" list="job-title-suggestions" placeholder="Job title, skill, or company" value={params.get('q') || ''} onChange={event => set('q', event.target.value)}/>
          <datalist id="job-title-suggestions">{filters.titles.map(title => <option key={title} value={title}/>)}</datalist>
        </label>
        <label className="sr-only" htmlFor="category-filter">Job category</label>
        <select id="category-filter" value={params.get('category') || ''} onChange={event => set('category', event.target.value)}>
          <option value="">All categories</option>
          {filters.categories.map(category => <option key={category} value={category}>{category}</option>)}
        </select>
        <label className="sr-only" htmlFor="type-filter">Job type</label>
        <select id="type-filter" value={params.get('type') || ''} onChange={event => set('type', event.target.value)}>
          <option value="">All job types</option>
          {filters.types.map(type => <option key={type} value={type}>{type}</option>)}
        </select>
        <label className="sr-only" htmlFor="location-filter">Location</label>
        <input id="location-filter" className="filter-location" list="job-location-suggestions" aria-label="Location" placeholder="Location" value={params.get('location') || ''} onChange={event => set('location', event.target.value)}/>
        <datalist id="job-location-suggestions">{filters.locations.map(location => <option key={location} value={location}/>)}</datalist>
      </div>
      <div className="results-label" aria-live="polite">
        {loading ? 'Finding opportunities…' : jobs.length + ' ' + (jobs.length === 1 ? 'opportunity' : 'opportunities')}
      </div>
      {error ? <div className="notice" role="alert">{error}</div> : loading ? (
        <div className="empty-state">Loading open roles…</div>
      ) : jobs.length ? (
        <div className="job-list">{jobs.map(job => <JobCard key={job.id} job={job}/>)}</div>
      ) : (
        <div className="empty-state"><span className="empty-icon" aria-hidden="true">⌕</span><h3>No matching roles yet</h3><p>Try another title or location. New roles are added regularly.</p></div>
      )}
    </section>
  );
}
