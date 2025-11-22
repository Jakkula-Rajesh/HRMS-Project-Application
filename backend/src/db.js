const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DB_NAME || 'hrms_db', process.env.DB_USER || 'user', process.env.DB_PASS || 'pass', {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  dialect: 'postgres',
  logging: false
});

// Import model definitions
const Organisation = require('./models/organisation')(sequelize, DataTypes);
const User = require('./models/user')(sequelize, DataTypes);
const Employee = require('./models/employee')(sequelize, DataTypes);
const Team = require('./models/team')(sequelize, DataTypes);
const EmployeeTeam = require('./models/employeeTeam')(sequelize, DataTypes);
const Log = require('./models/log')(sequelize, DataTypes);

// Associations
Organisation.hasMany(User, { foreignKey: 'organisation_id' });
User.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Employee, { foreignKey: 'organisation_id' });
Employee.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Organisation.hasMany(Team, { foreignKey: 'organisation_id' });
Team.belongsTo(Organisation, { foreignKey: 'organisation_id' });

Employee.belongsToMany(Team, { through: EmployeeTeam, foreignKey: 'employee_id' });
Team.belongsToMany(Employee, { through: EmployeeTeam, foreignKey: 'team_id' });

module.exports = {
  sequelize,
  models: {
    Organisation,
    User,
    Employee,
    Team,
    EmployeeTeam,
    Log
  }
};
