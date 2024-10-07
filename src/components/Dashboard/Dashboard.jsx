import React, { useEffect, useState } from 'react';
import './Dashboard.css';  // Import custom CSS

const Dashboard = () => {
  const [qrData, setQrData] = useState({
    totalQrCodes: 0,
    purchasedQrCodes: 0,
    availableQrCodes: 0,
    renewalQrCodes: 0,
  });

  useEffect(() => {
    const fetchQrData = async () => {
      try {
        const response = await fetch('http://localhost:5000/get-qr');
        const data = await response.json();
        
        if (response.ok) {
          // Assuming the backend provides this data
          const totalQrCodes = data.length; // Total QR codes
          const purchasedQrCodes = data.filter(qr => qr.plan === 'Google Maps').length; // Example
          const availableQrCodes = data.filter(qr => qr.status === 1).length; // Available ones (status = 1)
          const renewalQrCodes = data.filter(qr => qr.status === 'renewal').length; // Renewal based on status

          setQrData({
            totalQrCodes,
            purchasedQrCodes,
            availableQrCodes,
            renewalQrCodes,
          });
        } else {
          console.error('Error fetching QR data:', data.message);
        }
      } catch (error) {
        console.error('Error fetching QR data:', error);
      }
    };

    fetchQrData();
  }, []);

  return (
    <div className="dashboard-container">
      <div className="row">
        <div className="col">
          <div className="dashboard-card">
            <h3>List Of QR Codes</h3>
            <p className="count">{qrData.totalQrCodes}</p>
          </div>
        </div>

        <div className="col">
          <div className="dashboard-card">
            <h3>Purchased QR Codes</h3>
            <p className="count">{qrData.purchasedQrCodes}</p>
          </div>
        </div>

        <div className="col">
          <div className="dashboard-card">
            <h3>Available QR Codes</h3>
            <p className="count">{qrData.availableQrCodes}</p>
          </div>
        </div>

        <div className="col">
          <div className="dashboard-card">
            <h3>Renewal QR Codes</h3>
            <p className="count">{qrData.renewalQrCodes}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
