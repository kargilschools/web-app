import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Campus from './pages/Campus';
import CalendarPage from './pages/CalenderPage';
import Contact from './pages/Contact';
import Disclosure from './pages/Disclosure';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/campus" element={<Campus />} />
          <Route path="/calendar" element={<CalendarPage />} />
          <Route path="/disclosure" element={<Disclosure />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
