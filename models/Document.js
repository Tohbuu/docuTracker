import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema({
  documentName: {
    type: String,
    required: true
  },
  natureOfCommunication: String,
  referringTo: String,
  typeOfCommunication: {
    type: String,
    enum: ['Internal', 'External'],
    required: true
  },
  sourceOffice: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  sourceOfficeName: String,
  receivingOffice: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  receivingOfficeName: String,
  status: {
    type: String,
    enum: ['sent', 'received', 'completed'],
    default: 'sent'
  },
  uniqueFileId: {
    type: String,
    unique: true
  },
  qrCode: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  receivedAt: Date
});

export default mongoose.model('Document', documentSchema);