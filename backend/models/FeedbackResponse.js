const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('FeedbackResponse', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    formId: { type: DataTypes.INTEGER, allowNull: false },
    // answers stored as JSON object { fieldId: value }
    answers: { type: DataTypes.JSON, allowNull: false }
  });
};
