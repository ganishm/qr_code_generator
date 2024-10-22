import React, { useState, useEffect } from 'react';
import './Reports.css';
import Edit from "../Edit/Edit.jsx"; 
import Header from '../Header/Header';
import Navbar from '../Header/Navbar';
import * as XLSX from 'xlsx';

const Reports = () => {
  const [qrCodes, setQrCodes] = useState([]); 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [filter, setFilter] = useState('All'); 
  const [editingQR, setEditingQR] = useState(null); 
  const totalPages = Math.ceil(qrCodes.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = qrCodes.slice(indexOfFirstItem, indexOfLastItem).filter(qr => {
    if (filter === 'Available') return qr.status === 'Available';
    if (filter === 'Purchased') return qr.status === 'Purchased';
    return true; 
  });

  useEffect (()=> {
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

  const handleSaveEdit = (updatedQR) => {
    setQrCodes((prevCodes) =>
      prevCodes.map((qr) => (qr.uniqueCode === updatedQR.uniqueCode ? updatedQR : qr))
    );
    setEditingQR(null);
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(qrCodes.map(qr => ({
      UniqueCode: qr.uniqueCode,
      CompanyName: qr.companyName,
      URL: qr.url,
      Plan: qr.plan,
      PurchaseDate: qr.purchasedDate,
      RenewalDate: qr.renewalDate,
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "QR Codes");
    XLSX.writeFile(wb, "Reports.xlsx"); 
  };

  const handlePrint = () => {
    const printContents = document.getElementById('printableTable').innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  return (
    <div>
      <Header />
      <div className="main-container">
        <Navbar />
        <div className="reports-container">
          <button className="export-button" onClick={exportToExcel}>Export to Excel</button>
          <button className="print-button" onClick={handlePrint}>Print</button>
          <div id="printableTable">
            <table className="reports-table">
              <thead>
                <tr>
                  <th>Unique Code</th>
                  <th>Company Name</th>
                  <th>URL</th>
                  <th>Plan</th>
                  <th>Purchase Date</th>
                  <th>Renewal Date</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length > 0 ? (
                  currentItems.map((qr, index) => (
                    <tr key={index}>
                      <td>{qr.uniqueCode}</td>
                      <td>{qr.companyName}</td>
                      <td>{qr.url}</td>
                      <td>{qr.plan}</td>
                      <td>{qr.purchasedDate}</td>
                      <td>{qr.renewalDate}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6">No QR Codes found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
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
          {editingQR && (
            <Edit 
              qr={editingQR} 
              onSubmit={handleSaveEdit}
              onClose={() => setEditingQR(null)} 
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;
