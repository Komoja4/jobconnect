import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { request } from '../api/http.js';
import { useAuth } from '../api/auth.jsx';
import { JobCard } from '../components/JobCard.jsx';

export default function Dashboard() {
  const { user, loading } = useAuth();
  const [applications, setApplications] = useState([]);
  const [applicationError, setApplicationError] = useState('');
  const [recommendations, setRecommendations] = useState({ jobs: [], hasSkills: false });
  const [recommendationError, setRecommendationError] = useState('');
  const [recommendationsLoading, setRecommendationsLoading] = useState(true);

  useEffect(() => {
    if (user?.role !== 'seeker') return;
    request('/applications/mine')
      .then(data => setApplications(data.applications))
      .catch(error => setApplicationError(error.message));
    request('/jobs/recommended')
      .then(data => setRecommendations(data))
      .catch(error => setRecommendationError(error.message))
      .finally(() => setRecommendationsLoading(false));
  }, [user]);

  if (loading) return <section className="section empty-state">Loading your dashboard…</section>;
  if (!user) return <Navigate to="/login" replace/>;
  if (user.role === 'employer') return <Navigate to="/dashboard/employer" replace/>;
  if (user.role === 'admin') return <Navigate to="/dashboard/admin" replace/>;

  return (
    <section className="section dashboard-page">
      <div className="eyebrow muted">Your workspace</div>
      <h1 className="page-title">Welcome back,<br/><em>{user.name.split(' ')[0]}.</em></h1>
      <div className="section-heading matching-heading">
        <div>
          <div className="eyebrow muted">Picked for your skills</div>
          <h2>Matching <em>roles.</em></h2>
        </div>
        <Link className="text-link" to="/profile">Update your skills ↗</Link>
      </div>
      {recommendationError ? <div className="notice" role="alert">{recommendationError}</div> : recommendationsLoading ? (
        <div className="empty-state">Finding roles that match your skills…</div>
      ) : recommendations.jobs.length ? (
        <div className="job-list matching-list">
          {recommendations.jobs.map(job => (
            <div className="matching-item" key={job.id}>
              <JobCard job={job}/>
              <p className="matching-skills">Matches your skills: {job.matched_skills}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state matching-empty">
          <h3>{recommendations.hasSkills ? 'No matching roles yet' : 'Add your skills to get matched'}</h3>
          <p>{recommendations.hasSkills
            ? 'We’ll suggest published vacancies when they match your skills.'
            : 'Add skills to your profile and we’ll compare them with published vacancies.'}</p>
          <Link className="text-link" to={recommendations.hasSkills ? '/jobs' : '/profile'}>
            {recommendations.hasSkills ? 'Browse all open jobs ↗' : 'Add skills to your profile ↗'}
          </Link>
        </div>
      )}

      <div className="dashboard-heading">
        <div><h2>Your applications</h2><p>Keep an eye on your progress and next steps.</p></div>
        <Link className="button button-primary" to="/jobs">Find a role <span>→</span></Link>
      </div>
      {applicationError ? <div className="notice" role="alert">{applicationError}</div> : applications.length ? (
        <div className="application-list">
          {applications.map(application => (
            <div className="application-row" key={application.id}>
              <div>
                <h3>{application.job_title}</h3>
                <p>{application.company_name} · Applied {new Date(application.created_at).toLocaleDateString()}</p>
              </div>
              <span className={'status status-' + application.status}>{application.status.replaceAll('_', ' ')}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">✳</span>
          <h3>Your next opportunity is out there</h3>
          <p>When you apply for a role, you’ll find its updates here.</p>
          <Link className="text-link" to="/jobs">Browse open jobs ↗</Link>
        </div>
      )}
    </section>
  );
}
