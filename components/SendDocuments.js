import React, { useState } from 'react';
import axios from 'axios';

const SendDocuments = ({ user }) => {
  const [formData, setFormData] = useState({
    documentName: '',
    natureOfCommunication: '',
    referringTo: '',
    typeOfCommunication: 'Internal',
    receivingOfficeName: ''
  });

  const [qrCode, setQrCode] = useState('');
  const [uniqueFileId, setUniqueFileId] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/documents/send', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setQrCode(res.data.qrCode);
      setUniqueFileId(res.data.uniqueFileId);
      alert('Document sent successfully!');
    } catch (error) {
      alert('Error sending document: ' + (error.response?.data?.message || error.message));
    }
  };

  const resetForm = () => {
    setFormData({
      documentName: '',
      natureOfCommunication: '',
      referringTo: '',
      typeOfCommunication: 'Internal',
      receivingOfficeName: ''
    });
    setQrCode('');
    setUniqueFileId('');
  };

  return (
    <div className="form-container">
      <h1>BulSU Document Tracker</h1>
      <h2>Send Documents</h2>
      
      <form onSubmit={handleSubmit}>
        <div>
          <label>Document Name / Nature of Communication:</label>
          <input
            type="text"
            name="documentName"
            value={formData.documentName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Referring To:</label>
          <input
            type="text"
            name="referringTo"
            value={formData.referringTo}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Type of Communication:</label>
          <select
            name="typeOfCommunication"
            value={formData.typeOfCommunication}
            onChange={handleChange}
          >
            <option value="Internal">Internal</option>
            <option value="External">External</option>
          </select>
        </div>

        <div>
          <label>Source Office Name:</label>
          <input type="text" value={user.officeName} disabled />
        </div>

        <div>
          <label>Receiving Office Name:</label>
          <input
            type="text"
            name="receivingOfficeName"
            value={formData.receivingOfficeName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="button-group">
          <button type="button" onClick={resetForm}>Reset</button>
          <button type="submit">Submit</button>
        </div>
      </form>

      {qrCode && (
        <div className="qr-section">
          <h3>Generated Tag & QR</h3>
          <p>Unique File ID: {uniqueFileId}</p>
          <img 
            src={`data:image/svg+xml;base64,${qrCode}`} 
            alt="QR Code" 
            style={{ width: '200px', height: '200px' }}
          />
        </div>
      )}
    </div>
  );
};

export default SendDocuments;