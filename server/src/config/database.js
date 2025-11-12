import dotenv from 'dotenv';
import { Sequelize } from 'sequelize';

dotenv.config({ path: process.env.DOTENV_PATH || undefined });

const {
  DB_HOST = 'localhost',
  DB_PORT = '3306',
  DB_NAME = 'pharma_db',
  DB_USER = 'root',
  DB_PASS = 'password',
  NODE_ENV = 'development'
} = process.env;

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: Number(DB_PORT),
  dialect: 'mysql',
  logging: NODE_ENV === 'development' ? console.log : false,
  define: {
    underscored: false,
    freezeTableName: true
  }
});

export async function assertDatabaseConnection() {
  try {
    await sequelize.authenticate();
    console.log('✓ Database connection established');
  } catch (error) {
    console.error('✗ Unable to connect to the database:', error);
    process.exit(1);
  }
}

