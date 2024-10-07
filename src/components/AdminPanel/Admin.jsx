import React, { useState, useEffect } from 'react';
import './Admin.css';
import View from "../View/View.jsx";
import Edit from "../Edit/Edit.jsx"; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEdit, faTrash, faDownload, faSyncAlt, faBars, faDashboard, faCartShopping, faFile, faPeopleRoof } from '@fortawesome/free-solid-svg-icons';

const Admin = () => {
  const [qrCodes, setQrCodes] = useState([]); 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;
  const [selectedQR, setSelectedQR] = useState(null);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [planFilter, setPlanFilter] = useState('All');
  const [editingQR, setEditingQR] = useState(null); 
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const totalPages = Math.ceil(qrCodes.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = qrCodes
  .slice(indexOfFirstItem, indexOfLastItem)
  .filter(qr => {
    // Filter by status
    if (filter === 'Available') return qr.status === 'Available';
    if (filter === 'Purchased') return qr.status === 'Purchased';
    return true;
  })
  .filter(qr => {
    // Filter by plan
    if (planFilter === 'All') return true;
    return qr.plan === planFilter;
  })
  .filter(qr => {
    // Search functionality
    const searchTermLower = searchTerm.toLowerCase();
    return (
      qr.uniqueCode.toLowerCase().includes(searchTermLower) ||
      qr.companyName.toLowerCase().includes(searchTermLower)
    );
  });

  useEffect(() => {
    const fetchQrCodes = async () => {
      try {
        const response = await fetch('http://localhost:5000/get-qr');
        const data = await response.json();
  
        if (response.ok) {
          setQrCodes(data);
        } else {
          console.error('Error fetching QR codes:', data.message);
        }
      } catch (error) {
        console.error('Error fetching QR codes:', error);
      }
    };
  
    fetchQrCodes();
  }, []);
  

  const handleView = (qr) => {
    setSelectedQR(qr);
  };

  const handleCloseModal = () => {
    setSelectedQR(null);
  };

  const handleChangeStatus = async (uniqueCode) => {
    try {
      const currentStatus = qrCodes.find(qr => qr.uniqueCode === uniqueCode).status;
      const updatedStatus = currentStatus === 'Available' ? 2 : 1;
  
      // Send the status change to the backend
      const response = await fetch(`http://localhost:5000/update-status/${uniqueCode}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: updatedStatus })
      });
  
      const data = await response.json();
  
      if (response.ok) {
        // Update the frontend status to 'Available' or 'Purchased'
        setQrCodes((prevCodes) =>
          prevCodes.map(qr =>
            qr.uniqueCode === uniqueCode
              ? { ...qr, status: updatedStatus === 1 ? 'Available' : 'Purchased' }
              : qr
          )
        );
      } else {
        console.error('Error updating status:', data.message);
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async (uniqueCode) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this QR code?');
    
    if (confirmDelete) {
      try {
        const response = await fetch(`http://localhost:5000/delete-qr/${uniqueCode}`, {
          method: 'POST',
        });
        
        const data = await response.json();
        
        if (response.ok) {
          setQrCodes(prevCodes => prevCodes.filter(qr => qr.uniqueCode !== uniqueCode));  // Remove QR from frontend list
          console.log('QR code deleted successfully:', data.message);
        } else {
          console.error('Error deleting QR code:', data.message);
        }
      } catch (error) {
        console.error('Error deleting QR code:', error);
      }
    }
  };

  const handleDownload = (qrCodeUrl, uniqueCode) => {
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = `QRCode_${uniqueCode}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGenerateQRCode = async () => {
    try {
      const response = await fetch('http://localhost:5000/create-qr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          companyName: "Example Company",
          plan: "Basic Plan",
          purchaseDate: new Date().toLocaleDateString(),
          expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toLocaleDateString()
        })
      });
      const data = await response.json();
      if (response.ok) {
        setQrCodes((prevCodes) => [
          ...prevCodes,
          {
            uniqueCode: data.uniqueCode, 
            qrCodeUrl: data.qrCodeUrl, 
            status: 'Available',
            companyName: "-",
            plan: "-", 
          },
        ]);
      } else {
        console.error('Error generating QR Code:', data.message);
      }
    } catch (error) {
      console.error('Error generating QR Code:', error);
    }
  };

  const handleEdit = (qr) => {
    setEditingQR(qr);
  };

  const handleSaveEdit = (updatedQR) => {
    setQrCodes((prevCodes) =>
      prevCodes.map((qr) => (qr.uniqueCode === updatedQR.uniqueCode ? updatedQR : qr))
    );
    setEditingQR(null);
  };

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
      <div>
      <button className="toggle-sidebar-btn" onClick={toggleSidebar}>
            <FontAwesomeIcon icon={faBars} />
          </button>
      </div>
        <h1>Admin Panel</h1>
        <button className="logout-btn">Logout</button>
      </header>
      <div className="admin-body">
        <nav className={`admin-sidebar ${sidebarOpen ? '' : 'closed'}`}>
          <ul>
            <li>
              <a href="/dashboard">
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
                <FontAwesomeIcon icon={faFile} />
                {sidebarOpen && <span> Reports</span>}
              </a>
            </li>
          </ul>
        </nav>
        <section className="admin-main">
          <div className="header">
            <h2>QR Code Dashboard</h2>
            <button className="generate-qr-btn" onClick={handleGenerateQRCode}>
              Generate QR Code
            </button>
          </div>

           {/* Search and Filter Options */}
           <div className="search-and-filter">
            {/* Search Box */}
            <div className="search-box-wrapper">
    <input
      type="text"
      placeholder="Search by Unique Code or Company Name"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="search-box"
    />
    <button className="search-btn" onClick={() => console.log('Search clicked')}>
      Search
    </button>
  </div>

            {/* Filter by Status */}
            <div className="filter-container">
              <label htmlFor="filter" className="filter-label">Filter By Status:</label>
              <div className="custom-select">
                <select 
                  id="filter"
                  value={filter} 
                  onChange={(e) => setFilter(e.target.value)} 
                  className="filter-dropdown"
                >
                  <option value="All">All</option>
                  <option value="Available">Available</option>
                  <option value="Purchased">Purchased</option>
                </select>
              </div>
            </div>

            {/* Filter by Plan */}
            <div className="filter-container">
              <label htmlFor="planFilter" className="filter-label">Filter By Plan:</label>
              <div className="custom-select">
                <select 
                  id="planFilter"
                  value={planFilter} 
                  onChange={(e) => setPlanFilter(e.target.value)} 
                  className="filter-dropdown"
                >
                  <option value="All">All</option>
                  <option value="Basic Plan">Google Reviews</option>
                  <option value="Premium Plan">Google Maps</option>
                  <option value="Enterprise Plan">All in One</option>
                </select>
              </div>
            </div>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Unique Code</th>
                <th>Company Name</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.length > 0 ? (
                currentItems.map((qr, index) => (
                  <tr key={index}>
                    <td>{qr.uniqueCode}</td>
                    <td>{qr.companyName}</td>
                    <td>{qr.plan}</td>
                    <td>{qr.status}</td>
                    <td id="actions">
                      <button className="view-btn" onClick={() => handleView(qr)}>
                        <FontAwesomeIcon icon={faEye} />
                      </button>
                      <button className="edit-btn" onClick={() => handleEdit(qr)}>
                        <FontAwesomeIcon icon={faEdit} />
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(qr.uniqueCode)}>
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                      <button className="download-btn" onClick={() => handleDownload(qr.qrCodeUrl, qr.uniqueCode)}>
                        <FontAwesomeIcon icon={faDownload} />
                      </button>
                      <button className="change-status-btn" onClick={() => handleChangeStatus(qr.uniqueCode)}>
                        <FontAwesomeIcon icon={faSyncAlt} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">No QR Codes found</td>
                </tr>
              )}
            </tbody>
          </table>

          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`page-btn ${currentPage === i + 1 ? 'active' : ''}`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </section>
      </div>

      {selectedQR && (
        <View 
          uniqueCode={selectedQR.uniqueCode} 
          qrCodeUrl={selectedQR.qrCodeUrl} 
          companyName={selectedQR.companyName} 
          url={selectedQR.url} 
          plan={selectedQR.plan} 
          purchasedDate={selectedQR.purchasedDate} 
          onClose={handleCloseModal} 
        />
      )}
      {editingQR && (
        <Edit 
          qr={editingQR} 
          onSubmit={handleSaveEdit}
          onClose={() => setEditingQR(null)} 
        />
      )}
    </div>
  );
};

export default Admin;
