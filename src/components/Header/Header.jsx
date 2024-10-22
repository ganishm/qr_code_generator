import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div>
      <header>
        <div className="logosec">
          <div className="logo"></div>
          <i 
            className={`fas ${isNavOpen ? 'fa-bars' : 'fa-times'} menuicn`} 
            onClick={toggleNav}
            style={{ cursor: 'pointer', fontSize: '24px' }}
          ></i>
        </div>

        {/* <div className="searchbar">
          <input type="text" placeholder="Search" />
          <div className="searchbtn">
            <i className="fas fa-search srchicn"></i>
          </div>
        </div> */}

        <div className="message">
          <div className="dp" onClick={toggleDropdown} style={{ cursor: 'pointer' }}>
            <img
              src="https://media.geeksforgeeks.org/wp-content/uploads/20221210180014/profile-removebg-preview.png"
              className="dpicn"
              alt="dp"
            />
          </div>
          {isDropdownOpen && (
            <div className="dropdown-menu">
              <div className="dropdown-item">Profile</div>
              <div className="dropdown-item" onClick={handleLogout}>
                Logout
              </div>
            </div>
          )}
        </div>
      </header>
    </div>
  );
};

export default Header;
