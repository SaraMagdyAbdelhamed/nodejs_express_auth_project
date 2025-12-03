const jwt = require('jsonwebtoken');


exports.identification = (req, res, next) => {
    let token;
    
    // Check for token in different locations
    if(req.headers.client === "not-browser"){
        token = req.headers.authorization;
    } else {    
        token = req.cookies['Authorization'];
    }

    if (!token) {
        return res.status(403).json({ success: false, message: 'Not Authorized User' });
    }

    try {
        // Handle Bearer token format if present
        if (token.startsWith('Bearer ')) {
            token = token.split(' ')[1];
        }
        
        // Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        console.error('JWT verification error:', err.message);
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
}