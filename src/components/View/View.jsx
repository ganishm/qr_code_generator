// View.jsx
import React from 'react';
import './View.css';

const View = ({ uniqueCode, qrCodeUrl, companyName, url, plan, purchasedDate, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">QR Code Details</h2>
        <img src={qrCodeUrl} alt="QR Code" className="qr-code-image" />
        <div className="info-section">
          <p><strong>Unique Code:</strong> {uniqueCode}</p>
          <p><strong>Company Name:</strong> {companyName}</p>
          <p><strong>URL:</strong> <a href={url} target="_blank" rel="noopener noreferrer">{url}</a></p>
          <p><strong>Plan:</strong> {plan}</p>
          <p><strong>Purchase Date:</strong> {purchasedDate}</p>
        </div>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

export default View;
