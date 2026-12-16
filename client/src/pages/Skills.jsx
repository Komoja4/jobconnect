import { useEffect, useState } from 'react';
import { request } from '../api/http.js';

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    request('/profile/skills')
      .then(data => {
        const names = data.skills.map(skill => skill.name);
        setSkills(names);
        setText(names.join(', '));
      })
      .catch(err => setError(err.message));
  }, []);

  async function save(event) {
    event.preventDefault();
    const names = text.split(',').map(name => name.trim()).filter(Boolean);
    try {
      await request('/profile/skills', {
        method: 'PUT',
        body: JSON.stringify({ skills: names }),
      });
      setSkills(names);
      setMessage('Skills saved to your profile.');
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="section skills-section">
      <div className="management-card">
        <h2>Skills and strengths</h2>
        <p>Add up to 30 skills, separated by commas.</p>
        <form onSubmit={save} className="skills-form">
          <label htmlFor="skill-list">Your skills</label>
          <textarea
            id="skill-list"
            rows="3"
            placeholder="Communication, SQL, Project management"
            value={text}
            onChange={event => setText(event.target.value)}
          />
          <button className="button button-primary">Save skills</button>
        </form>
        {error && <div className="form-error" role="alert">{error}</div>}
        {message && <div className="form-success" role="status">{message}</div>}
        <div className="job-tags skills-tags">
          {skills.map(skill => <span key={skill}>{skill}</span>)}
        </div>
      </div>
    </section>
  );
}
