import dotenv from 'dotenv';
dotenv.config({ path: process.env.DOTENV_PATH || undefined });

import { sequelize } from '../config/database.js';
import '../models/index.js';

await sequelize.sync({ alter: true });
console.log('Database synchronized');
process.exit(0);


