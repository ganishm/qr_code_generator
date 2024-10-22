import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; 
import axios from 'axios';
import './VerifyQrCode.css';

const VerifyQRCode = () => {
  const { uniqueCode } = useParams(); 
  const [modalMessage, setModalMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!uniqueCode) {
      console.error('No unique code provided');
      return;
    }

    axios.get(`http://localhost:5000/verify-qr/${uniqueCode}`)
      .then(res => {
        const { url } = res.data;

        if (url) {
          console.log('Redirecting to:', url);
          window.location.replace(url);
        } else {
          setModalMessage('No URL found for this QR code.');
          setIsModalOpen(true);
        }
      })
      .catch(error => {
        const { data } = error.response || {};
        if (data && data.message) {
          setModalMessage(data.message);
        } else {
          setModalMessage('An error occurred while verifying the QR code.');
        }
        setIsModalOpen(true);
        console.error(error);
      });
  }, [uniqueCode]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Message</h2>
            <p>{modalMessage}</p>
            <button onClick={handleCloseModal}>Close</button>
          </div>
        </div>
      )}
      
    </div>
  );
};

export default VerifyQRCode;
