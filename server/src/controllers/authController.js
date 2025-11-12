import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Worker } from '../models/index.js';

export async function login(req, res) {
  const { contact_info, password } = req.body;
  if (!contact_info || !password) return res.status(400).json({ message: 'contact_info and password are required' });
  const user = await Worker.findOne({ where: { contact_info } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ worker_id: user.worker_id, role: user.role }, process.env.JWT_SECRET || 'supersecretjwtkey', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  return res.json({ token, user: { worker_id: user.worker_id, name: user.name, role: user.role } });
}

export async function signup(req, res) {
  const { name, contact_info, password, role = 'sales' } = req.body;
  if (!name || !contact_info || !password) return res.status(400).json({ message: 'name, contact_info, password are required' });
  try {
    const exists = await Worker.findOne({ where: { contact_info } });
    if (exists) return res.status(409).json({ message: 'Account already exists' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await Worker.create({ name, role, contact_info, password: hashed });
    const token = jwt.sign({ worker_id: user.worker_id, role: user.role }, process.env.JWT_SECRET || 'supersecretjwtkey', { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    return res.status(201).json({ token, user: { worker_id: user.worker_id, name: user.name, role: user.role } });
  } catch (e) {
    return res.status(400).json({ message: e.message });
  }
}


