/**
 * Request Logger Middleware
 */
const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  
  if (req.body && Object.keys(req.body).length > 0) {
    if (Array.isArray(req.body)) {
      console.log(`  Body: Array with ${req.body.length} items`);
    } else {
      console.log(`  Body:`, JSON.stringify(req.body).substring(0, 100));
    }
  }
  
  next();
};

module.exports = requestLogger;

