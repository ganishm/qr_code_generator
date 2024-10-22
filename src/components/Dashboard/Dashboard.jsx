import React, { useEffect, useState } from 'react';
import './Dashboard.css';
import Header from '../Header/Header';
import Navbar from '../Header/Navbar';
import axios from 'axios';

const Dashboard = () => {
  const [qrData, setQrData] = useState({});
  const [allQrCodes, setAllQrCodes] = useState([]);
  const [expiringQrCodes, setExpiringQrCodes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  useEffect(() => {
    axios.get('http://localhost:5000/dashboard-count')
      .then(res => {
        setQrData(res.data);     
      })
      .catch(error => {
        console.error('Error fetching dashboard data:', error);
      });
  }, []);

  useEffect(() => {
    axios.get('http://localhost:5000/get-qr')
      .then(res => {
        if (Array.isArray(res.data)) {
          setAllQrCodes(res.data);
        } else {
          setAllQrCodes([]);
        }
      })
      .catch(error => {
        console.error('Error fetching all QR codes:', error);
        setAllQrCodes([]);
      });
  }, []);

  useEffect(() => {
    axios.get('http://localhost:5000/expiring-next-month')
      .then(res => {
        if (Array.isArray(res.data)) {
          setExpiringQrCodes(res.data);
        } else {
          setExpiringQrCodes([]);
        }
      })
      .catch(error => {
        console.error('Error fetching expiring QR codes:', error);
        setExpiringQrCodes([]);
      });
  }, []);

  const totalPages = Math.ceil(allQrCodes.length / itemsPerPage);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = allQrCodes.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div>
      <Header />
      <div className="main-container">
        <Navbar />
        <div className="dashboard-container">
          <div className="row">
            <div className="col">
              <div className="dashboard-card">
                <h3>List Of QR Codes</h3>
                <p className="count">{qrData.totalQrCount}</p>
              </div>
            </div>
            <div className="col">
              <div className="dashboard-card">
                <h3>Purchased QR Codes</h3>
                <p className="count">{qrData.purchasedQrCount}</p>
              </div>
            </div>
            <div className="col">
              <div className="dashboard-card">
                <h3>Available QR Codes</h3>
                <p className="count">{qrData.availableQrCount}</p>
              </div>
            </div>
            <div className="col">
              <div className="dashboard-card">
                <h3>Renewal QR Codes</h3>
                <p className="count">{expiringQrCodes.length}</p>
              </div>
            </div>
          </div>

          <div className="qr-codes-table">
            <table className="dashboard-table">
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

export default Dashboard;
