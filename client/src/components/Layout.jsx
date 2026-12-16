import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../api/auth.jsx';
import { Icon } from './Icon.jsx';

export function Layout() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('jobconnect-theme') || 'light'; }
    catch { return 'light'; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('jobconnect-theme', theme); } catch {}
  }, [theme]);
  useEffect(() => { setMenuOpen(false); }, [user]);

  const closeMenu = () => setMenuOpen(false);
  const toggleTheme = () => setTheme(current => current === 'light' ? 'dark' : 'light');

  return <>
    <header className="topbar">
      <div className="nav-inner">
        <Link className="brand" to="/" onClick={closeMenu}><span className="brand-mark">J</span><span>JobConnect</span></Link>
        <button className="nav-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(open => !open)}>
          <Icon name={menuOpen ? 'close' : 'menu'} size={21}/>
        </button>
        <div id="primary-navigation" className={'nav-content' + (menuOpen ? ' is-open' : '')}>
          <nav aria-label="Main navigation">
            <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
            <NavLink to="/jobs" onClick={closeMenu}>Find jobs</NavLink>
            <NavLink to="/about" onClick={closeMenu}>About us</NavLink>
            <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
            {user && <NavLink to="/dashboard" onClick={closeMenu}>Dashboard</NavLink>}
          </nav>
          <div className="nav-actions">
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' mode'} title={'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' mode'}>
              <Icon name={theme === 'light' ? 'moon' : 'sun'} size={17}/>
            </button>
            {user ? <>
              <Link className="nav-extra" to="/profile" onClick={closeMenu}>Profile</Link>
              {user.role === 'seeker' && <Link className="nav-extra" to="/saved-jobs" onClick={closeMenu}>Saved jobs</Link>}
              <span className="user-name">{user.name}</span>
              <button className="button button-light button-small" onClick={() => { closeMenu(); logout(); }}>Sign out</button>
            </> : <>
              <Link className="sign-in" to="/login" onClick={closeMenu}>Sign in</Link>
              <Link className="button button-primary button-small" to="/register" onClick={closeMenu}>Get started <Icon name="arrow" size={15}/></Link>
            </>}
          </div>
        </div>
      </div>
    </header>
    <main id="main-content"><Outlet/></main>
    <footer className="footer site-footer">
      <div className="footer-main">
        <div className="footer-about">
          <Link className="brand" to="/"><span className="brand-mark">J</span><span>JobConnect</span></Link>
          <p>Connecting people and meaningful work with a clearer, more human hiring experience.</p>
        </div>
        <div className="footer-links"><strong>Explore</strong><Link to="/jobs">Find jobs</Link><Link to="/about">About us</Link><Link to="/contact">Contact</Link></div>
        <div className="footer-links"><strong>Get in touch</strong><a href="mailto:chijiokeheavens@gmail.com">chijiokeheavens@gmail.com</a><a href="tel:09076629400">0907 662 9400</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} JobConnect</span><span>Built to make the next step in work easier.</span></div>
    </footer>
  </>;
}
