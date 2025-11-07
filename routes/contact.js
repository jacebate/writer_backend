const express = require('express');
const router = express.Router();

// Store inquiries in memory (replace with database in production)
let inquiries = [];

// Submit WhatsApp inquiry
router.post('/whatsapp', (req, res) => {
  try {
    const { name, email, projectType, message, budget, timeline } = req.body;

    // Validation
    if (!name || !email || !projectType) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and project type are required'
      });
    }

    // Create inquiry record
    const inquiry = {
      id: inquiries.length + 1,
      type: 'whatsapp',
      name,
      email,
      projectType,
      message: message || '',
      budget: budget || 'Not specified',
      timeline: timeline || 'Not specified',
      status: 'new',
      timestamp: new Date().toISOString(),
      ip: req.ip
    };

    inquiries.push(inquiry);
    console.log('📱 New WhatsApp inquiry:', inquiry);

    // Generate WhatsApp URL
    const phoneNumber = process.env.WHATSAPP_NUMBER || '1234567890';
    const whatsappMessage = `Hello! I'm interested in your ${projectType} services.

Name: ${name}
Email: ${email}
Project Type: ${projectType}
Budget: ${inquiry.budget}
Timeline: ${inquiry.timeline}

Message: ${message || 'No additional message provided'}

I found you through your PenPro portfolio website.`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    res.json({
      success: true,
      message: 'WhatsApp inquiry submitted successfully',
      data: {
        inquiryId: inquiry.id,
        whatsappUrl,
        timestamp: inquiry.timestamp
      }
    });

  } catch (error) {
    console.error('WhatsApp inquiry error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process WhatsApp inquiry'
    });
  }
});

// Submit Email inquiry
router.post('/email', (req, res) => {
  try {
    const { name, email, projectType, message, budget, timeline } = req.body;

    // Validation
    if (!name || !email || !projectType) {
      return res.status(400).json({
        success: false,
        error: 'Name, email, and project type are required'
      });
    }

    // Create inquiry record
    const inquiry = {
      id: inquiries.length + 1,
      type: 'email',
      name,
      email,
      projectType,
      message: message || '',
      budget: budget || 'Not specified',
      timeline: timeline || 'Not specified',
      status: 'new',
      timestamp: new Date().toISOString(),
      ip: req.ip
    };

    inquiries.push(inquiry);
    console.log('📧 New Email inquiry:', inquiry);

    // Generate mailto URL
    const emailAddress = process.env.CONTACT_EMAIL || 'writer@penpro.com';
    const subject = `PenPro Inquiry: ${projectType} - ${name}`;
    const emailBody = `Project Inquiry Details:

Name: ${name}
Email: ${email}
Project Type: ${projectType}
Budget: ${inquiry.budget}
Timeline: ${inquiry.timeline}

Message:
${message || 'No additional message provided'}

---
This inquiry was submitted through your PenPro portfolio website.`;

    const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

    res.json({
      success: true,
      message: 'Email inquiry submitted successfully',
      data: {
        inquiryId: inquiry.id,
        mailtoUrl,
        timestamp: inquiry.timestamp
      }
    });

  } catch (error) {
    console.error('Email inquiry error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process email inquiry'
    });
  }
});

// Get all inquiries (Admin only - add authentication later)
router.get('/inquiries', (req, res) => {
  try {
    res.json({
      success: true,
      count: inquiries.length,
      data: inquiries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch inquiries'
    });
  }
});

// Get inquiry statistics
router.get('/stats', (req, res) => {
  try {
    const stats = {
      total: inquiries.length,
      whatsapp: inquiries.filter(i => i.type === 'whatsapp').length,
      email: inquiries.filter(i => i.type === 'email').length,
      new: inquiries.filter(i => i.status === 'new').length,
      byProjectType: inquiries.reduce((acc, inquiry) => {
        acc[inquiry.projectType] = (acc[inquiry.projectType] || 0) + 1;
        return acc;
      }, {})
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch inquiry statistics'
    });
  }
});

module.exports = router;