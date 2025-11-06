const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('FeedbackForm', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    // fields stored as JSON array: [{id, label, type, options?}]
    fields: { type: DataTypes.JSON, allowNull: false }
  });
};
