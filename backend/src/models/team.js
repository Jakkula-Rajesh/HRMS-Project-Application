module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Team', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    organisation_id: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT }
  }, {
    tableName: 'teams',
    underscored: true,
    timestamps: true
  });
};
