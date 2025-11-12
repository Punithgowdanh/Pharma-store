import dotenv from 'dotenv';
dotenv.config({ path: process.env.DOTENV_PATH || undefined });

import bcrypt from 'bcryptjs';
import { sequelize } from '../config/database.js';
import { Worker, Company, MedicalStore, Medicine } from '../models/index.js';

async function run() {
  await sequelize.sync();

  const users = [
    { name: 'Admin', role: 'admin', contact_info: 'admin@pharma.local', password: 'Admin@1234' },
    { name: 'Manager', role: 'manager', contact_info: 'manager@pharma.local', password: 'Manager@1234' },
    { name: 'Sales', role: 'sales', contact_info: 'sales@pharma.local', password: 'Sales@1234' }
  ];
  for (const u of users) {
    const existing = await Worker.findOne({ where: { contact_info: u.contact_info } });
    if (!existing) {
      await Worker.create({
        name: u.name,
        role: u.role,
        contact_info: u.contact_info,
        password: await bcrypt.hash(u.password, 10)
      });
    }
  }

  await Company.findOrCreate({ where: { name: 'Acme Pharma' }, defaults: { address: 'HQ', contact_info: '111-111' } });
  await MedicalStore.findOrCreate({ where: { name: 'City Med Store' }, defaults: { contact_info: '222-222' } });

  await Medicine.findOrCreate({
    where: { name: 'Paracetamol 500mg', batch_no: 'B001' },
    defaults: { company: 'Acme', composition: 'Paracetamol', form: 'Tablet', expiry_date: '2026-12-31', quantity_in_stock: 100, unit_price: 2.5 }
  });

  console.log('Seeding completed');
}

run().then(() => process.exit(0));


