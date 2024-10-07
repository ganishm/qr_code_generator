import React, { useState } from 'react';
import axios from 'axios';

const QrCode = () => {
  const [qrData, setQrData] = useState(null);

  const generateQRCode = async () => {
    try {
      const response = await axios.post('http://localhost:5000/create-qr');

      setQrData({
        uniqueCode: response.data.uniqueCode,
        qrCodeUrl: response.data.qrCodeUrl
      });
    } catch (error) {
      console.error('Error creating QR code:', error);
    }
  };

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = qrData.qrCodeUrl;
    link.download = `${qrData.uniqueCode}.png`; // File will download with the unique code as the filename
    link.click();
  };

  return (
    <div>
      <h2>Generate QR Code with Unique Code</h2>

      <button onClick={generateQRCode}>Generate QR Code</button>

      {qrData && (
        <div>
          <img src={qrData.qrCodeUrl} alt="Generated QR Code" />
          <button onClick={downloadImage}>Download QR Code</button>
        </div>
      )}
    </div>
  );
};

export default QrCode;
