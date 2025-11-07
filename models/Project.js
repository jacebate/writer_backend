const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: ['novel', 'content', 'ghostwriting', 'editing', 'other']
  },
  image: {
    type: String,
    default: '/images/default-project.jpg'
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  featured: {
    type: Boolean,
    default: false
  },
  tags: [String],
  wordCount: Number,
  completionDate: Date,
  excerpt: String,
  client: String,
  testimonial: String
}, {
  timestamps: true
});

// Index for better query performance
projectSchema.index({ category: 1, status: 1 });
projectSchema.index({ featured: 1, status: 1 });

module.exports = mongoose.model('Project', projectSchema);