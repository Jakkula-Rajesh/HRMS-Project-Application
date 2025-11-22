const { models } = require('../db');

async function listLogs(req, res) {
  try {
    const orgId = req.user.orgId;
    const where = { organisation_id: orgId };
    // optional filters
    if (req.query.userId) where.user_id = req.query.userId;
    if (req.query.action) where.action = req.query.action;

    const logs = await models.Log.findAll({ where, order: [['created_at', 'DESC']], limit: 500 });
    return res.json(logs);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { listLogs };
