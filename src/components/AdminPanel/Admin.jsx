import React, { useState, useEffect } from 'react';
import './Admin.css';
import View from "../View/View.jsx";
import Edit from "../Edit/Edit.jsx"; 
import Header from '../Header/Header';
import Navbar from '../Header/Navbar';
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
  const [suggestions, setSuggestions] = useState([]);


  const totalPages = Math.ceil(qrCodes.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = qrCodes
  .slice(indexOfFirstItem, indexOfLastItem)
  .filter(qr => {
    if (filter === 'Available') return qr.availability === 1;
    if (filter === 'Purchased') return qr.availability === 2;
    return true;
  })
  .filter(qr => {
    if (planFilter === 'All') return true;
    return qr.plan === planFilter;
  })

  .filter(qr => {
    return (
      qr.uniqueCode && qr.uniqueCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      qr.companyName && qr.companyName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  })

  const handleSearchChange = (e) => {
  const value = e.target.value;
  setSearchTerm(value);

  if (value) {
    const filteredSuggestions = qrCodes.filter(qr => 
      (qr.uniqueCode && qr.uniqueCode.toLowerCase().includes(value.toLowerCase())) ||
      (qr.companyName && qr.companyName.toLowerCase().includes(value.toLowerCase()))
    ).map(qr => qr.uniqueCode); 

    setSuggestions(filteredSuggestions);
  } else {
    setSuggestions([]);
  }
};

  const handleView = (qr) => {
    setSelectedQR(qr);
  };

  const handleCloseModal = () => {
    setSelectedQR(null);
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
          setQrCodes(prevCodes => prevCodes.filter(qr => qr.uniqueCode !== uniqueCode));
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
        companyName: "-",
        plan: "-",
      }),
    });

    const data = await response.json();
    if (response.ok) {
         window.location.reload();
    } else {
      console.error('Error generating QR Code:', data.message);
    }
  } catch (error) {
    console.error('Error generating QR Code:', error);
  }
};

useEffect(() => {
  const fetchQrCodes = async () => {
    try {
      const response = await fetch('http://localhost:5000/get-qr');
      const data = await response.json();

      if (response.ok) {
        setQrCodes(data)
      } else {
        console.error('Error fetching QR codes:', data.message);
      }
    } catch (error) {
      console.error('Error fetching QR codes:', error);
    }
  };

  fetchQrCodes();
}, []);


  const handleEdit = (qr) => {
    setEditingQR(qr);
  };

  return (
    <div><Header />
    <div className="main-container">
      <Navbar />
      <div className="admin-body">
        <section className="admin-main">
          <div className="generate-btn">
            <h2>QR Code Dashboard</h2>
            <button className="generate-qr-btn" onClick={handleGenerateQRCode}>
              Generate QR Code
            </button>
          </div>

            <div className="search-and-filter">
              <div className="search-box-wrapper">
                <input
                  type="text"
                  placeholder="Search by Unique Code or Company Name"
                  value={searchTerm}
                  onChange={handleSearchChange} 
                  className="search-box"
                />
                   <button className="search-btn" onClick={() => console.log('Search clicked')}>
                     Search
                   </button>
              </div>
   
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
                     <option value="Google Reviews">Google Reviews</option>
                     <option value="Google Maps">Google Maps</option>
                     <option value="All in One">All in One</option>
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
                   <td>{qr.availability == 1 ? 'Available' : 'Purchased'}</td>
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
          onClose={() => setEditingQR(null)} 
        />
      )}
    </div>
    </div>
  );
};

export default Admin;
