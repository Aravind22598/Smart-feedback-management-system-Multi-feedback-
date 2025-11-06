
const { Sequelize } = require('sequelize');
const config = require('../config');

const sequelize = new Sequelize(
  config.DB.database,
  config.DB.username,
  config.DB.password,
  {
    host: config.DB.host,
    dialect: config.DB.dialect,
    logging: false
  }
);

const FeedbackForm = require('./FeedbackForm')(sequelize);
const FeedbackResponse = require('./FeedbackResponse')(sequelize);

FeedbackForm.hasMany(FeedbackResponse, { foreignKey: 'formId', onDelete: 'CASCADE' });
FeedbackResponse.belongsTo(FeedbackForm, { foreignKey: 'formId' });

module.exports = { sequelize, FeedbackForm, FeedbackResponse };
