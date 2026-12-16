import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Jobs from './pages/Jobs.jsx';
import Auth from './pages/Auth.jsx';
import JobDetail from './pages/JobDetail.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Skills from './pages/Skills.jsx';
import { AdminDashboard, EmployerDashboard, ProfilePage, SavedJobs } from './pages/Management.jsx';

export default function App() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/><Route path="about" element={<About/>}/><Route path="contact" element={<Contact/>}/>
    <Route path="jobs" element={<Jobs/>}/><Route path="jobs/:id" element={<JobDetail/>}/>
    <Route path="login" element={<Auth mode="login"/>}/><Route path="register" element={<Auth mode="register"/>}/>
    <Route path="dashboard" element={<Dashboard/>}/><Route path="dashboard/employer" element={<EmployerDashboard/>}/>
    <Route path="dashboard/admin" element={<AdminDashboard/>}/><Route path="profile" element={<><ProfilePage/><Skills/></>}/>
    <Route path="saved-jobs" element={<SavedJobs/>}/>
    <Route path="*" element={<section className="section empty-state"><h1>Page not found</h1><a className="text-link" href="/">Return home</a></section>}/>
  </Route></Routes>;
}
