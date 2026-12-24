import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Events from './pages/Events.jsx';
import Registrations from './pages/Registrations.jsx';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const pages = {
    dashboard: <Dashboard onNavigate={setActivePage} />,
    events: <Events />,
    registrations: <Registrations />,
  };

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} onNavigate={setActivePage} />
      <main className="main-content">{pages[activePage]}</main>
    </div>
  );
}

export default App;
