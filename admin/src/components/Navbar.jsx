import React from 'react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/':            { name: 'Dashboard',    sub: 'Overview of your platform' },
  '/users':       { name: 'Clients',      sub: 'Manage all registered clients' },
  '/marketers':   { name: 'Marketers',    sub: 'Manage all marketers' },
  '/projects':    { name: 'Projects',     sub: 'All project listings' },
  '/category':    { name: 'Category',     sub: 'Manage ad categories' },
  '/subcategory': { name: 'Sub Category', sub: 'Manage sub-categories' },
  '/state':       { name: 'State',        sub: 'Manage states' },
  '/city':        { name: 'City',         sub: 'Manage cities' },
};

const Navbar = () => {
  const location = useLocation();

  const findTitle = () => {
    // exact match first
    if (pageTitles[location.pathname]) return pageTitles[location.pathname];
    // prefix match for update routes
    const prefix = Object.keys(pageTitles).find(k => location.pathname.startsWith(k) && k !== '/');
    if (prefix) return pageTitles[prefix];
    return { name: 'AdFusion Admin', sub: 'Control panel' };
  };

  const { name, sub } = findTitle();

  return (
    <header className="topbar">
      {/* Left – page title */}
      <div className="topbar-title">
        <span className="topbar-page-name">{name}</span>
        <span className="topbar-breadcrumb">Admin · {sub}</span>
      </div>

      {/* Center – search */}
      <div className="topbar-search">
        <span className="topbar-search-icon">🔍</span>
        <input type="text" placeholder="Search anything…" />
      </div>

      {/* Right – actions */}
      <div className="topbar-actions">
        <button className="topbar-btn" title="Notifications">
          🔔
          <span className="topbar-badge"></span>
        </button>
        <button className="topbar-btn" title="Settings">
          ⚙️
        </button>
        <div className="topbar-user">
          <div className="topbar-user-avatar">A</div>
          <span className="topbar-user-name">Admin</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;