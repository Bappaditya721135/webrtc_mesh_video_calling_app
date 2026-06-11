const path = require('path');
const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT || "mysql",
    logging: false
  }
);

const User = require('./user')(sequelize);
const Meeting = require('./meeting')(sequelize);

User.hasMany(Meeting, {
  foreignKey: 'userId',
  as: 'meetings',
});

Meeting.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

module.exports = {
  sequelize,
  User,
  Meeting,
};
