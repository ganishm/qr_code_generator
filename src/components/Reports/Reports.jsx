import React, { useState, useEffect } from 'react';
import './Reports.css';
import * as XLSX from 'xlsx';
import Header from '../Header/Header';
import Navbar from '../Header/Navbar';

const Reports = () => {
  const [qrCodes, setQrCodes] = useState([]); 
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filter, setFilter] = useState('All'); 
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = qrCodes.slice(indexOfFirstItem, indexOfLastItem).filter(qr => {
    if (filter === 'Available') return qr.status === 'Available';
    if (filter === 'Purchased') return qr.status === 'Purchased';
    return true; 
  });

  useEffect (() => {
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
    const allQrCodes = qrCodes.slice();
    const originalCurrentPage = currentPage;
    const originalItemsPerPage = itemsPerPage;

    setCurrentPage(1);
    setItemsPerPage(qrCodes.length);

    setTimeout(() => {
      window.print();

      setCurrentPage(originalCurrentPage);
      setItemsPerPage(10);
    }, 1000);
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
        </div>
      </div>
    </div>
  );
};

export default Reports;
