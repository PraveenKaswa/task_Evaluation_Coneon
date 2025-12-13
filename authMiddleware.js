const jwt = require('jsonwebtoken');
const config = require('./config');
const users = require('./users');
const { isBlacklisted } = require('./tokenBlacklist');

const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized access - No token provided'
      });
    }
    if (isBlacklisted(token)) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized access - Token has been revoked'
      });
    }
    jwt.verify(token, config.JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized access - Invalid token'
        });
      }
      const user = users.find(u => u.id === decoded.id);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized access - User not found'
        });
      }
      req.user = {
        id: decoded.id,
        username: decoded.username,
        role: decoded.role
      };

      next(); 
    });

  } catch (error) {
    console.error('Authentication error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = authenticateToken;