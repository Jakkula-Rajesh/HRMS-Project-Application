module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Organisation', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false }
  }, {
    tableName: 'organisations',
    underscored: true,
    timestamps: true
  });
};
