import React, { useState, useEffect } from 'react';
import './Edit.css';

const Edit = ({ qr, onClose, onSubmit }) => {
  const [companyName, setCompanyName] = useState('');
  const [url, setUrl] = useState('');
  const [plan, setPlan] = useState('');
  const [purchasedDate, setPurchasedDate] = useState('');

  useEffect(() => {
    if (qr) {
      setCompanyName(qr.companyName || '');
      setUrl(qr.url || '');
      setPlan(qr.plan || '');
      setPurchasedDate(qr.purchasedDate || '');
    }
  }, [qr]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formattedUrl = url.startsWith('http://') || url.startsWith('https://') ? url : `http://${url}`;

    const updatedQR = {
      uniqueCode: qr.uniqueCode, // Include uniqueCode in the updated object
      companyName,
      url: formattedUrl,
      plan,
      purchasedDate,
    };

    try {
      const response = await fetch(`http://localhost:5000/update-qr/${qr.uniqueCode}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedQR),
      });

      const data = await response.json();

      if (response.ok) {
        onSubmit(data.updatedQr); // Send updated data to the parent component
        onClose();
      } else {
        console.error('Error updating QR code:', data.message);
      }
    } catch (error) {
      console.error('Error updating QR code:', error);
    }
  };

  return (
    <div className="modal">
      <div className="edit-form-container">
        <div className="edit-form">
          <h2>Edit QR Code Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Unique Code (Read-Only)</label>
              <input type="text" value={qr.uniqueCode} readOnly />
            </div>
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>URL</label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Plan</label>
              <select
                value={plan}
                onChange={(e) => setPlan(e.target.value)}
                required
              >
                <option value="">Select Plan</option>
                <option value="Google Maps">Google Maps</option>
                <option value="Reviews">Reviews</option>
                <option value="All in One">All in One</option>
              </select>
            </div>
            <div className="form-group">
              <label>Purchased Date</label>
              <input
                type="date"
                value={purchasedDate}
                onChange={(e) => setPurchasedDate(e.target.value)}
                required
              />
            </div>
            <div className="form-actions">
              <button type="submit">Submit</button>
              <button type="button" onClick={onClose}>Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Edit;
