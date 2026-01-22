import { Routes, Route } from 'react-router-dom';
import './App.css';
import 'react-toastify/dist/ReactToastify.css';

// Import ALL components as default exports (remove curly braces)
import {Home} from './Pages/Employer/Home';
import Navbar from './components/Navbar';
import {PostJob} from './Pages/Employer/PostJob';
import {AllJobs} from './Pages/Employer/AllJobs';
import Login from './components/Login/Login';
import {Register} from './components/Login/Register';
import {RecruiterDashboard} from './Pages/Recruiter/RecruiterDashboard';
import {CoordinatorDashboard} from './Pages/Coordinator/CoordinatorDashboard';
import JobDetails from './components/Home/JobDetails';
import {CandidateProfile} from './Pages/Recruiter/CandidateProfile';
import {ShortlistedCandidates} from './components/ShortlistedCandidates';
import {ShortlistedDetails} from './components/ShortlistedDetails';
import {ApplicationForm} from './Pages/Candidate/ApplicationForm';
import {AssignRecruiter} from './Pages/Coordinator/AssignRecruiter';
import {Footer} from './components/Footer';
import {AllPostedJobs} from './components/AllPostedJobs';
import Dashboard from './Pages/Dashboard';
import {UpdateJob} from './Pages/Employer/UpdateJob';
import {MyJobs} from './Pages/Candidate/MyJobs';
import {UserProfile} from './Pages/Employer/UserProfile'; // ✅ Remove curly braces
import FeaturedJobs from './components/Home/FeaturedJobs';

// Remove these if not used (you're importing but not using them)
// import { useContext, useEffect } from 'react';
// import { LoginContext } from './components/ContextProvider/Context';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Navbar />}>
          <Route index element={<Home />} />
          <Route path='*' element={<Home />} />
          <Route path='/post-job' element={<PostJob />} />
          <Route path='/all-jobs' element={<AllJobs />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Register />} />
          <Route path='/current-job/:id' element={<JobDetails />} />
          <Route path='/application-form/:id' element={<ApplicationForm />} />
          <Route path='/candidate/:id' element={<CandidateProfile />} />
          <Route path='/shortlist' element={<ShortlistedCandidates />} />
          <Route path='/shortlist/details/:candidate_id/:job_id' element={<ShortlistedDetails />} />
          <Route path='/assign-recruiter/:id' element={<AssignRecruiter />} />
          <Route path='/recruiter/review' element={<RecruiterDashboard />} />
          <Route path='/coordinator/review' element={<CoordinatorDashboard />} />
          <Route path='/dash' element={<Dashboard />} />
          <Route path='/all-posted-jobs' element={<AllPostedJobs />} />
          <Route path='/update-job/:id' element={<UpdateJob />} />
          <Route path='/my-jobs/' element={<MyJobs />} />
          <Route path="/profile" element={<UserProfile />} /> {/* Line 59 */}
          <Route path="/featured-jobs" element={<FeaturedJobs />} />
        </Route>
      </Routes>
      <Footer />
    </div>
  );
}

export default App;