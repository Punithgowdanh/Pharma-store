export function buildCrudController(Model) {
  return {
    async create(req, res) {
      try {
        const row = await Model.create(req.body);
        return res.status(201).json(row);
      } catch (e) {
        return res.status(400).json({ message: e.message });
      }
    },
    async list(req, res) {
      const rows = await Model.findAll();
      return res.json(rows);
    },
    async get(req, res) {
      const row = await Model.findByPk(req.params.id);
      if (!row) return res.status(404).json({ message: 'Not found' });
      return res.json(row);
    },
    async update(req, res) {
      const row = await Model.findByPk(req.params.id);
      if (!row) return res.status(404).json({ message: 'Not found' });
      await row.update(req.body);
      return res.json(row);
    },
    async remove(req, res) {
      const row = await Model.findByPk(req.params.id);
      if (!row) return res.status(404).json({ message: 'Not found' });
      await row.destroy();
      return res.status(204).send();
    }
  };
}

