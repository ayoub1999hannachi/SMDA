import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

export async function registerUser({ username, password, role='patient' }) {
  const existing = await User.findOne({ username });
  if (existing) throw new Error('Username already used');
  const user = new User({ username, password, role });
  await user.save();
  return { id: user._id, username: user.username, role: user.role };
}

export async function loginUser({ username, password }) {
  const user = await User.findOne({ username });
  if (!user) throw new Error('Invalid credentials');
  const ok = await user.comparePassword(password);
  if (!ok) throw new Error('Invalid credentials');
  const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '2h' });
  return { token, user: { id: user._id, username: user.username, role: user.role } };
}
