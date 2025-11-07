const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['whatsapp', 'email']
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  projectType: {
    type: String,
    required: [true, 'Project type is required'],
    enum: ['novel', 'content', 'ghostwriting', 'editing', 'other']
  },
  message: {
    type: String,
    maxlength: [2000, 'Message cannot exceed 2000 characters']
  },
  budget: {
    type: String,
    default: 'Not specified'
  },
  timeline: {
    type: String,
    default: 'Not specified'
  },
  status: {
    type: String,
    enum: ['new', 'contacted', 'in-progress', 'completed', 'archived'],
    default: 'new'
  },
  ip: String,
  userAgent: String
}, {
  timestamps: true
});

// Index for better query performance
inquirySchema.index({ type: 1, status: 1 });
inquirySchema.index({ createdAt: -1 });

module.exports = mongoose.model('Inquiry', inquirySchema);