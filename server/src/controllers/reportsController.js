import { Op, fn, col, literal } from 'sequelize';
import { Medicine, Sale, SaleItem } from '../models/index.js';

export async function stats(req, res) {
  const today = new Date();
  const soon = new Date();
  soon.setMonth(soon.getMonth() + 2);

  const [totalSales] = await Sale.findAll({
    attributes: [[fn('COALESCE', fn('SUM', col('total_amount')), 0), 'total_sales']]
  });

  const lowStock = await Medicine.count({ where: { quantity_in_stock: { [Op.lte]: 10 } } });
  const expiringSoon = await Medicine.count({ where: { expiry_date: { [Op.between]: [today, soon] } } });

  // Sales by date (last 30 days)
  const salesSeries = await Sale.findAll({
    attributes: [
      [fn('DATE', col('date')), 'date'],
      [fn('SUM', col('total_amount')), 'amount']
    ],
    where: literal('date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)'),
    group: [fn('DATE', col('date'))],
    order: [[col('date'), 'ASC']]
  });

  return res.json({
    totalSales: Number(totalSales?.get('total_sales') || 0),
    lowStock,
    expiringSoon,
    salesSeries
  });
}


