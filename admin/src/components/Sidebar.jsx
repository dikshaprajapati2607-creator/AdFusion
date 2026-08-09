import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navSections = [
  {
    label: 'Overview',
    items: [
      { to: '/', icon: '⊞', label: 'Dashboard' },
    ],
  },
  {
    label: 'People',
    items: [
      { to: '/users',     icon: '👥', label: 'Clients' },
      { to: '/marketers', icon: '📣', label: 'Marketers' },
    ],
  },
  {
    label: 'Work',
    items: [
      { to: '/projects',    icon: '📁', label: 'Projects' },
    ],
  },
  {
    label: 'Master Data',
    items: [
      { to: '/category',    icon: '🗂️', label: 'Category' },
      { to: '/subcategory', icon: '📂', label: 'Sub Category' },
      { to: '/state',       icon: '🗺️', label: 'State' },
      { to: '/city',        icon: '🏙️', label: 'City' },
    ],
  },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="sidebar">
      {/* Brand */}
      <Link to="/" className="sidebar-brand">
        <div className="sidebar-brand-icon">AF</div>
        <div className="sidebar-brand-text">
          <span className="sidebar-brand-name">AdFusion</span>
          <span className="sidebar-brand-sub">Admin Panel</span>
        </div>
      </Link>

      {/* Nav */}
      <nav className="sidebar-nav">
        {navSections.map((section) => (
          <div key={section.label}>
            <div className="sidebar-section-label">{section.label}</div>
            {section.items.map((item) => {
              const isActive =
                item.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.to);
              return (
                <div className="sidebar-nav-item" key={item.to}>
                  <Link
                    to={item.to}
                    className={`sidebar-nav-link${isActive ? ' active' : ''}`}
                  >
                    <span className="sidebar-nav-icon">{item.icon}</span>
                    <span className="sidebar-nav-label">{item.label}</span>
                  </Link>
                </div>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer admin card */}
      <div className="sidebar-footer">
        <div className="sidebar-admin-card">
          <div className="sidebar-admin-avatar">A</div>
          <div className="sidebar-admin-info">
            <div className="sidebar-admin-name">Administrator</div>
            <div className="sidebar-admin-role">Super Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;