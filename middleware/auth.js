// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Access token required'
    });
  }

  // Simple demo token verification (replace with JWT verification)
  if (token.startsWith('demo-admin-token-')) {
    next();
  } else {
    return res.status(403).json({
      success: false,
      error: 'Invalid or expired token'
    });
  }
};

const optionalAuth = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token && token.startsWith('demo-admin-token-')) {
    req.user = { username: 'admin', role: 'admin' };
  }
  
  next();
};

module.exports = { authenticateToken, optionalAuth };