import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

// Define all models
export const Company = sequelize.define('Companies', {
  company_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  address: { type: DataTypes.TEXT },
  contact_info: { type: DataTypes.STRING }
});

export const MedicalStore = sequelize.define('Medical_Stores', {
  store_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  route: { type: DataTypes.STRING },
  location: { type: DataTypes.TEXT },
  contact_info: { type: DataTypes.STRING }
});

export const Worker = sequelize.define('Workers', {
  worker_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('admin', 'manager', 'sales', 'distribution', 'accounts', 'maintenance'), allowNull: false },
  contact_info: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false }
});

export const Medicine = sequelize.define('Medicines', {
  medicine_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  company: { type: DataTypes.STRING },
  composition: { type: DataTypes.TEXT },
  form: { type: DataTypes.STRING(100) },
  batch_no: { type: DataTypes.STRING(100), allowNull: false },
  expiry_date: { type: DataTypes.DATEONLY, allowNull: false },
  quantity_in_stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
  unit_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
});

export const Purchase = sequelize.define('Purchases', {
  purchase_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  total_amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false }
});

export const PurchaseItem = sequelize.define('Purchase_Items', {
  purchase_item_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  price_per_unit: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
});

export const PurchaseInvoice = sequelize.define('Purchase_Invoices', {
  invoice_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  due_date: { type: DataTypes.DATEONLY },
  payment_status: { type: DataTypes.ENUM('Paid', 'Unpaid', 'Partial'), allowNull: false, defaultValue: 'Unpaid' }
});

export const Sale = sequelize.define('Sales', {
  sale_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  total_amount: { type: DataTypes.DECIMAL(12, 2), allowNull: false }
});

export const SaleItem = sequelize.define('Sale_Items', {
  sale_item_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  quantity: { type: DataTypes.INTEGER, allowNull: false },
  price_per_unit: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
});

export const SalesInvoice = sequelize.define('Sales_Invoices', {
  invoice_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  due_date: { type: DataTypes.DATEONLY },
  payment_status: { type: DataTypes.ENUM('Paid', 'Unpaid', 'Partial'), allowNull: false, defaultValue: 'Unpaid' }
});

// Associations
Company.hasMany(Purchase, { foreignKey: { name: 'company_id', allowNull: false } });
Purchase.belongsTo(Company, { foreignKey: { name: 'company_id', allowNull: false }, onDelete: 'RESTRICT' });

MedicalStore.hasMany(Sale, { foreignKey: { name: 'store_id', allowNull: false } });
Sale.belongsTo(MedicalStore, { foreignKey: { name: 'store_id', allowNull: false }, onDelete: 'RESTRICT' });

Purchase.hasMany(PurchaseItem, { foreignKey: { name: 'purchase_id', allowNull: false }, onDelete: 'CASCADE' });
PurchaseItem.belongsTo(Purchase, { foreignKey: { name: 'purchase_id', allowNull: false }, onDelete: 'CASCADE' });

Medicine.hasMany(PurchaseItem, { foreignKey: { name: 'medicine_id', allowNull: false }, onDelete: 'RESTRICT' });
PurchaseItem.belongsTo(Medicine, { foreignKey: { name: 'medicine_id', allowNull: false }, onDelete: 'RESTRICT' });

Purchase.hasOne(PurchaseInvoice, { foreignKey: { name: 'purchase_id', allowNull: false, unique: true }, onDelete: 'CASCADE' });
PurchaseInvoice.belongsTo(Purchase, { foreignKey: { name: 'purchase_id', allowNull: false, unique: true }, onDelete: 'CASCADE' });

Sale.hasMany(SaleItem, { foreignKey: { name: 'sale_id', allowNull: false }, onDelete: 'CASCADE' });
SaleItem.belongsTo(Sale, { foreignKey: { name: 'sale_id', allowNull: false }, onDelete: 'CASCADE' });

Medicine.hasMany(SaleItem, { foreignKey: { name: 'medicine_id', allowNull: false }, onDelete: 'RESTRICT' });
SaleItem.belongsTo(Medicine, { foreignKey: { name: 'medicine_id', allowNull: false }, onDelete: 'RESTRICT' });

Sale.hasOne(SalesInvoice, { foreignKey: { name: 'sale_id', allowNull: false, unique: true }, onDelete: 'CASCADE' });
SalesInvoice.belongsTo(Sale, { foreignKey: { name: 'sale_id', allowNull: false, unique: true }, onDelete: 'CASCADE' });

export default {
  sequelize,
  Company,
  MedicalStore,
  Worker,
  Medicine,
  Purchase,
  PurchaseItem,
  PurchaseInvoice,
  Sale,
  SaleItem,
  SalesInvoice
};


