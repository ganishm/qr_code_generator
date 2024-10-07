// HeaderNavbar.jsx
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDashboard, faCartShopping, faFlag, faPeopleRoof } from '@fortawesome/free-solid-svg-icons';
import './NavBar.css'; // Combined CSS file

const NavBar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  return (
    <div className="header-navbar-container">
      {/* Header Section */}
      <header className="admin-header">
        <div>
          <button className="toggle-sidebar-btn" onClick={toggleSidebar}>
            <i className="fas fa-bars"></i>
          </button>
        </div>
        <h1>Admin Panel</h1>
        <button className="logout-btn">Logout</button>
      </header>

      {/* Navbar Section */}
      <nav className={`admin-sidebar ${sidebarOpen ? '' : 'closed'}`}>
        <ul>
          <li>
            <a href="#">
              <FontAwesomeIcon icon={faDashboard} />
              {sidebarOpen && <span> Dashboard</span>}
            </a>
          </li>
          <li>
            <a href="#">
              <FontAwesomeIcon icon={faCartShopping} />
              {sidebarOpen && <span> Purchase List</span>}
            </a>
          </li>
          <li>
            <a href="#">
              <FontAwesomeIcon icon={faPeopleRoof} />
              {sidebarOpen && <span> User Management</span>}
            </a>
          </li>
          <li>
            <a href="/reports">
              <FontAwesomeIcon icon={faFlag} />
              {sidebarOpen && <span> Reports</span>}
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default NavBar;
