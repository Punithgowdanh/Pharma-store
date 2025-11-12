// Role matrix according to spec
// Admin: full access where specified
// Manager and Sales have restricted permissions

const POLICY = {
  Medicines: {
    create: ['admin', 'manager', 'sales'],
    read: ['admin', 'manager', 'sales'],
    update: ['admin', 'manager', 'sales'],
    delete: ['admin']
  },
  Companies: { crud: ['admin', 'manager'] },
  MedicalStores: { crud: ['admin', 'manager', 'sales'] },
  Workers: { crud: ['admin'] },
  Purchases: { create: ['admin', 'manager'], read: ['admin', 'manager'] },
  Sales: { create: ['admin', 'manager', 'sales'], read: ['admin', 'manager', 'sales'] },
  Reports: { read: ['admin', 'manager'] }
};

export function enforce(resource, action) {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!role) return res.status(401).json({ message: 'Unauthorized' });

    const resPolicy = POLICY[resource];
    if (!resPolicy) return res.status(500).json({ message: 'Unknown resource policy' });

    // Support `crud` shortcut
    if (['create', 'read', 'update', 'delete'].includes(action) && resPolicy.crud) {
      if (resPolicy.crud.includes(role)) return next();
    }

    const allowed = (resPolicy[action] || []).includes(role);
    if (!allowed) return res.status(403).json({ message: 'Forbidden' });
    return next();
  };
}


