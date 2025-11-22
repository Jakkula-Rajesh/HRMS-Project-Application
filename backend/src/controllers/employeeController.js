const { models } = require('../db');

async function listEmployees(req, res) {
  const orgId = req.user.orgId;
  const employees = await models.Employee.findAll({ where: { organisation_id: orgId }, include: [ { model: models.Team } ] });
  return res.json(employees);
}

async function createEmployee(req, res) {
  try {
    const orgId = req.user.orgId;
    const { first_name, last_name, email, phone } = req.body;
    const employee = await models.Employee.create({ organisation_id: orgId, first_name, last_name, email, phone });
    await models.Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'employee_created', meta: { employeeId: employee.id } });
    return res.status(201).json(employee);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function getEmployee(req, res) {
  const orgId = req.user.orgId;
  const id = req.params.id;
  const emp = await models.Employee.findOne({ where: { id, organisation_id: orgId }, include: [{ model: models.Team }] });
  if (!emp) return res.status(404).json({ message: 'Not found' });
  return res.json(emp);
}

async function updateEmployee(req, res) {
  try {
    const orgId = req.user.orgId;
    const id = req.params.id;
    const emp = await models.Employee.findOne({ where: { id, organisation_id: orgId } });
    if (!emp) return res.status(404).json({ message: 'Not found' });
    await emp.update(req.body);
    await models.Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'employee_updated', meta: { employeeId: emp.id } });
    return res.json(emp);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function deleteEmployee(req, res) {
  try {
    const orgId = req.user.orgId;
    const id = req.params.id;
    const emp = await models.Employee.findOne({ where: { id, organisation_id: orgId } });
    if (!emp) return res.status(404).json({ message: 'Not found' });
    await emp.destroy();
    await models.Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'employee_deleted', meta: { employeeId: id } });
    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { listEmployees, createEmployee, getEmployee, updateEmployee, deleteEmployee };
