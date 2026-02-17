function logger(req, res, next) {
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.originalUrl;
  
    console.log(`[${timestamp}] ${method} ${url}`);
  
    // Only log body for POST/PUT
    if (method === "POST" || method === "PUT") {
      console.log("Body:", req.body);
    }
  
    next();
  }
  
  module.exports = logger;
  