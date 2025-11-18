import express from 'express';
import auth from '../middleware/auth.js';
import Document from '../models/Document.js';
import User from '../models/User.js';
import qr from 'qr-image';

const router = express.Router();

// Send Document
router.post('/send', auth, async (req, res) => {
  try {
    const {
      documentName,
      natureOfCommunication,
      referringTo,
      typeOfCommunication,
      receivingOfficeName
    } = req.body;

    // Generate unique file ID
    const uniqueFileId = `DOC-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Generate QR code
    const qrSvg = qr.imageSync(uniqueFileId, { type: 'svg' });
    const qrCode = Buffer.from(qrSvg).toString('base64');

    const document = new Document({
      documentName,
      natureOfCommunication,
      referringTo,
      typeOfCommunication,
      sourceOffice: req.user.userId,
      sourceOfficeName: req.user.officeName,
      receivingOfficeName,
      uniqueFileId,
      qrCode
    });

    await document.save();
    res.status(201).json(document);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Receive Document
router.post('/receive', auth, async (req, res) => {
  try {
    const { uniqueFileId } = req.body;

    const document = await Document.findOne({ uniqueFileId });
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    document.receivingOffice = req.user.userId;
    document.receivingOfficeName = req.user.officeName;
    document.status = 'received';
    document.receivedAt = new Date();

    await document.save();
    res.json(document);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Track Document
router.get('/track/:uniqueFileId', async (req, res) => {
  try {
    const document = await Document.findOne({ uniqueFileId: req.params.uniqueFileId })
      .populate('sourceOffice', 'officeName')
      .populate('receivingOffice', 'officeName');

    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    res.json(document);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get documents for office
router.get('/office', auth, async (req, res) => {
  try {
    const sentDocuments = await Document.find({ sourceOffice: req.user.userId });
    const receivedDocuments = await Document.find({ receivingOffice: req.user.userId });
    
    res.json({
      sent: sentDocuments,
      received: receivedDocuments
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;