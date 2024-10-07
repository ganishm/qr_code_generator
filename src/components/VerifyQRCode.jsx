import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // useNavigate instead of useHistory

const VerifyQRCode = () => {
  const { uniqueCode } = useParams();  // Get the uniqueCode from the URL
  const navigate = useNavigate();      // Updated to useNavigate

  useEffect(() => {
    // Verify the QR code when the component mounts
    const verifyQrCode = async () => {
      try {
        const response = await fetch(`http://localhost:5000/verify-qr/${uniqueCode}`);
        if (!response.ok) {
          throw new Error('QR code not valid');
        }
        const data = await response.json();
        // Redirect to the QR code URL
        window.location.href = data.url;
      } catch (error) {
        console.error(error);
        alert('QR code verification failed. Please try again.');
        navigate('/');
      }
    };
    verifyQrCode();
  }, [uniqueCode, navigate]);

  return (
    <div>
     
    </div>
  );
};

export default VerifyQRCode;
