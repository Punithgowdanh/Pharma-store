import dotenv from 'dotenv';
dotenv.config({ path: process.env.DOTENV_PATH || undefined });

import { sequelize } from '../config/database.js';

async function fixSchema() {
  const queryInterface = sequelize.getQueryInterface();
  
  try {
    // Check if contact_info column exists, if not add it
    const tableInfo = await queryInterface.describeTable('Workers');
    
    if (!tableInfo.contact_info) {
      console.log('Adding contact_info column...');
      await queryInterface.sequelize.query(
        "ALTER TABLE Workers ADD COLUMN contact_info VARCHAR(255) NOT NULL UNIQUE AFTER role"
      );
    }
    
    if (!tableInfo.password) {
      console.log('Adding password column...');
      await queryInterface.sequelize.query(
        "ALTER TABLE Workers ADD COLUMN password VARCHAR(255) NOT NULL AFTER contact_info"
      );
    }
    
    if (tableInfo.salary) {
      console.log('Removing salary column...');
      await queryInterface.sequelize.query("ALTER TABLE Workers DROP COLUMN salary");
    }
    
    console.log('✓ Schema fixed successfully');
  } catch (error) {
    console.error('✗ Error fixing schema:', error.message);
  } finally {
    await sequelize.close();
  }
}

fixSchema().then(() => process.exit(0));
