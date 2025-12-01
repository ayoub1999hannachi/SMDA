import jwt from 'jsonwebtoken';
const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

export default function(req, res, next) {
  const auth = req.headers['authorization'];
  if (!auth) return res.status(401).json({ ok:false, error: 'Missing token' });
  const token = auth.split(' ')[1];
  if (!token) return res.status(401).json({ ok:false, error: 'Missing token' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.id, role: payload.role };
    next();
  } catch (e) {
    return res.status(403).json({ ok:false, error: 'Invalid token' });
  }
}
