import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTachometerAlt,
  faUsers,
  faFileAlt,
  faChartPie,
  faBars,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import "./Header.css";

const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(true);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  return (
    <div className={`navcontainer ${isNavOpen ? "open" : "closed"}`}>
      <nav className="nav">
        <div className="nav-upper-options">
          <div className="toggle-btn" onClick={toggleNav}>
            <FontAwesomeIcon icon={isNavOpen ? faArrowLeft : faBars} className="toggle-icon" />
          </div>
          <a href="/">
            <div className="nav-option">
              <FontAwesomeIcon icon={faTachometerAlt} className="nav-icon" />
              {isNavOpen && <h3>Dashboard</h3>}
            </div>
          </a>
          <a href="/user-management">
            <div className="nav-option">
              <FontAwesomeIcon icon={faUsers} className="nav-icon" />
              {isNavOpen && <h3>User Management</h3>}
            </div>
          </a>
          <a href="/purchaselists">
            <div className="nav-option">
              <FontAwesomeIcon icon={faFileAlt} className="nav-icon" />
              {isNavOpen && <h3>Purchase Lists</h3>}
            </div>
          </a>
          <a href="/reports">
            <div className="nav-option">
              <FontAwesomeIcon icon={faChartPie} className="nav-icon" />
              {isNavOpen && <h3>Report</h3>}
            </div>
          </a>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
