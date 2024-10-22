// /src/components/PurchaseList/PurchaseList.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from '../Header/Header';
import Navbar from '../Header/Navbar';
import './PurchaseList.css';

const PurchaseList = () => {
  const [purchasedQrCodes, setPurchasedQrCodes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    axios.get('http://localhost:5000/purchased-qr-codes')
      .then(res => {
        if (Array.isArray(res.data)) {
          setPurchasedQrCodes(res.data);
        } else {
          setPurchasedQrCodes([]);
        }
      })
      .catch(error => {
        console.error('Error fetching purchased QR codes:', error);
        setPurchasedQrCodes([]);
      });
  }, []);

  // Calculate total pages
  const totalPages = Math.ceil(purchasedQrCodes.length / itemsPerPage);

  // Get current items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = purchasedQrCodes.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div>
      <Header />
      <div className="main-container">
        <Navbar />
        <div className="purchase-dashboard-container">
          <div className="qr-codes-table">
            <table className="purchase-dashboard-table">
              <thead>
                <tr>
                  <th>Unique Code</th>
                  <th>Company Name</th>
                  <th>Plan</th>
                  <th>Purchased Date</th>
                  <th>Renewal Date</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map(qr => (
                  <tr key={qr.uniqueCode}>
                    <td>{qr.uniqueCode}</td>
                    <td>{qr.companyName}</td>
                    <td>{qr.plan}</td>
                    <td>{new Date(qr.purchasedDate).toLocaleDateString()}</td>
                    <td>{new Date(qr.renewalDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => handlePageChange(index + 1)}
                className={`page-button ${currentPage === index + 1 ? 'active' : ''}`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseList;
