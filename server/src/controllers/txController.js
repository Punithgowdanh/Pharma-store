import { sequelize } from '../config/database.js';
import { Purchase, PurchaseItem, PurchaseInvoice, Sale, SaleItem, Medicine } from '../models/index.js';

export async function createPurchase(req, res) {
  const { company_id, date, items = [], invoice } = req.body;
  if (!company_id || !date || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'company_id, date and items are required' });
  }
  const t = await sequelize.transaction();
  try {
    const total_amount = items.reduce((sum, it) => sum + Number(it.quantity) * Number(it.price_per_unit), 0);
    const purchase = await Purchase.create({ company_id, date, total_amount }, { transaction: t });
    for (const it of items) {
      await PurchaseItem.create({ purchase_id: purchase.purchase_id, medicine_id: it.medicine_id, quantity: it.quantity, price_per_unit: it.price_per_unit }, { transaction: t });
      const med = await Medicine.findByPk(it.medicine_id, { transaction: t, lock: t.LOCK.UPDATE });
      if (!med) throw new Error('Medicine not found: ' + it.medicine_id);
      await med.update({ quantity_in_stock: med.quantity_in_stock + Number(it.quantity) }, { transaction: t });
    }
    if (invoice) {
      await PurchaseInvoice.create({ purchase_id: purchase.purchase_id, due_date: invoice.due_date || null, payment_status: invoice.payment_status || 'Unpaid' }, { transaction: t });
    }
    await t.commit();
    return res.status(201).json({ purchase_id: purchase.purchase_id, total_amount });
  } catch (e) {
    await t.rollback();
    return res.status(400).json({ message: e.message });
  }
}

export async function createSale(req, res) {
  const { store_id, date, items = [], invoice } = req.body;
  if (!store_id || !date || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'store_id, date and items are required' });
  }
  const t = await sequelize.transaction();
  try {
    const total_amount = items.reduce((sum, it) => sum + Number(it.quantity) * Number(it.price_per_unit), 0);
    const sale = await Sale.create({ store_id, date, total_amount }, { transaction: t });
    for (const it of items) {
      const med = await Medicine.findByPk(it.medicine_id, { transaction: t, lock: t.LOCK.UPDATE });
      if (!med) throw new Error('Medicine not found: ' + it.medicine_id);
      if (med.quantity_in_stock < Number(it.quantity)) throw new Error(`Insufficient stock for medicine ${it.medicine_id}`);
      await SaleItem.create({ sale_id: sale.sale_id, medicine_id: it.medicine_id, quantity: it.quantity, price_per_unit: it.price_per_unit }, { transaction: t });
      await med.update({ quantity_in_stock: med.quantity_in_stock - Number(it.quantity) }, { transaction: t });
    }
    if (invoice) {
      // share model name on import: SalesInvoice
      const { SalesInvoice } = await import('../models/index.js');
      await SalesInvoice.create({ sale_id: sale.sale_id, due_date: invoice.due_date || null, payment_status: invoice.payment_status || 'Unpaid' }, { transaction: t });
    }
    await t.commit();
    return res.status(201).json({ sale_id: sale.sale_id, total_amount });
  } catch (e) {
    await t.rollback();
    return res.status(400).json({ message: e.message });
  }
}


