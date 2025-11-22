require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, models } = require('./src/db');

async function seed() {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced (tables created)');

    const org = await models.Organisation.create({ name: 'Demo Organisation' });
    const password_hash = await bcrypt.hash('password123', 10);
    const admin = await models.User.create({ organisation_id: org.id, email: 'admin@demo.local', password_hash, name: 'Admin' });

    // sample employees
    const alice = await models.Employee.create({ organisation_id: org.id, first_name: 'Alice', last_name: 'Joy', email: 'alice@example.com' });
    const bob = await models.Employee.create({ organisation_id: org.id, first_name: 'Bob', last_name: 'Smith', email: 'bob@example.com' });

    // sample teams
    const eng = await models.Team.create({ organisation_id: org.id, name: 'Engineering', description: 'Engineering team' });
    const ops = await models.Team.create({ organisation_id: org.id, name: 'Operations', description: 'Operations team' });

    // assignments
    await eng.addEmployee(alice);
    await eng.addEmployee(bob);
    await ops.addEmployee(bob);

    // sample logs
    await models.Log.create({ organisation_id: org.id, user_id: admin.id, action: 'organisation_registered', meta: { orgId: org.id } });
    await models.Log.create({ organisation_id: org.id, user_id: admin.id, action: 'user_logged_in', meta: { userId: admin.id } });
    await models.Log.create({ organisation_id: org.id, user_id: admin.id, action: 'employee_created', meta: { employeeId: alice.id } });
    await models.Log.create({ organisation_id: org.id, user_id: admin.id, action: 'team_created', meta: { teamId: eng.id } });
    await models.Log.create({ organisation_id: org.id, user_id: admin.id, action: 'employee_assigned_to_team', meta: { employeeId: alice.id, teamId: eng.id } });

    console.log('Seed complete');
    console.log('Admin user: email=admin@demo.local  password=password123');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed', err);
    process.exit(1);
  }
}

seed();
