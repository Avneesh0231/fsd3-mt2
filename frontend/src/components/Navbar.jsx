import React from 'react';

function Navbar({ activePage, onNavigate }) {
  const items = [
    ['dashboard', 'Dashboard'],
    ['events', 'Manage Events'],
    ['registrations', 'Registrations'],
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">CE</div>
        <div>
          <strong>Campus Events</strong>
          <span>Management Portal</span>
        </div>
      </div>
      <nav aria-label="Primary navigation">
        {items.map(([id, label]) => (
          <button
            key={id}
            className={activePage === id ? 'nav-item active' : 'nav-item'}
            onClick={() => onNavigate(id)}
            type="button"
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">Campus Administration</div>
    </aside>
  );
}

export default Navbar;
