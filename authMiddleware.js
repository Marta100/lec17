function authMiddleware(req, res, next) {
  const token = req.headers['x-auth-token'];

  if (!token) {
    return res.status(401).json({ message: 'Access denied' });
  }

  next();
}

module.exports = authMiddleware;
