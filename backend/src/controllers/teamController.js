const { models } = require('../db');

async function listTeams(req, res) {
  const orgId = req.user.orgId;
  const teams = await models.Team.findAll({ where: { organisation_id: orgId }, include: [{ model: models.Employee }] });
  return res.json(teams);
}

async function createTeam(req, res) {
  try {
    const orgId = req.user.orgId;
    const { name, description } = req.body;
    const team = await models.Team.create({ organisation_id: orgId, name, description });
    await models.Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'team_created', meta: { teamId: team.id } });
    return res.status(201).json(team);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function assignToTeam(req, res) {
  try {
    const orgId = req.user.orgId;
    const teamId = req.params.teamId;
    const { employeeId } = req.body;
    // verify ownership
    const team = await models.Team.findOne({ where: { id: teamId, organisation_id: orgId } });
    if (!team) return res.status(404).json({ message: 'Team not found' });
    const employee = await models.Employee.findOne({ where: { id: employeeId, organisation_id: orgId } });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    await team.addEmployee(employee);
    await models.Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'employee_assigned_to_team', meta: { employeeId, teamId } });
    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function unassignFromTeam(req, res) {
  try {
    const orgId = req.user.orgId;
    const teamId = req.params.teamId;
    const { employeeId } = req.body;
    const team = await models.Team.findOne({ where: { id: teamId, organisation_id: orgId } });
    if (!team) return res.status(404).json({ message: 'Team not found' });
    const employee = await models.Employee.findOne({ where: { id: employeeId, organisation_id: orgId } });
    if (!employee) return res.status(404).json({ message: 'Employee not found' });
    await team.removeEmployee(employee);
    await models.Log.create({ organisation_id: orgId, user_id: req.user.userId, action: 'employee_unassigned_from_team', meta: { employeeId, teamId } });
    return res.json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { listTeams, createTeam, assignToTeam, unassignFromTeam };
