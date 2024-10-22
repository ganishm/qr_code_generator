import React, { useState } from 'react';
import './Edit.css';
import axios from 'axios';

const Edit = ({ qr, onClose, onSubmit }) => {
  const [qrcode, setQrcode] = useState(qr);
  const handlechange = (e) => {
    const { name, value } = e.target;
    setQrcode({ ...qrcode, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault(); 
    
   
    axios.post(`http://localhost:5000/update-qr/${qrcode.uniqueCode}`,qrcode)
    .then(res => {
        window.location.reload();        
    })
    .catch(error => {
      return (error)
    })
  };

  return (
    <div className="modal">
      <div className="edit-form-container">
        <div className="edit-form">
          <h2>Edit QR Code Details</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Unique Code (Read-Only)</label>
              <input type="text" value={qrcode.uniqueCode} readOnly />
            </div>
            <div className="form-group">
              <label>Company Name</label>
              <input
                type="text"
                value={qrcode.companyName}
               onChange={handlechange} 
                required
                name='companyName'
              />
            </div>
            <div className="form-group">
              <label>URL</label>
              <input
                type="text"
                value={qrcode.url}
                onChange={handlechange} 
                required
                name='url'
              />
            </div>
            <div className="form-group">
              <label>Plan</label>
              <select
                value={qrcode.plan}
               onChange={handlechange} 
                required
                name='plan'
              >
                <option value="">Select Plan</option>
                <option value="Google Maps">Google Maps</option>
                <option value="Google Reviews">Google Reviews</option>
                <option value="All in One">All in One</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select
                onChange={handlechange} 
                required
                name='availability'
              >
                <option selected={qrcode.availability == '1' ? true : false}  value="1">Available</option>
                <option selected={qrcode.availability == '2' ? true : false}  value="2">Purchased</option>
              </select>
            </div>
            <div className="form-group">
              <label>Purchased Date</label>
              <input
                type="date"
                value={qrcode.purchasedDate}
                onChange={handlechange} 
                required
                name='purchasedDate'
              />
            </div>
            <div className="form-actions">
              <button type="button" onClick={onClose}>Cancel</button>
              <button type="submit">Submit</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Edit;
