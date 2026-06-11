const { DataTypes, Model } = require('sequelize');

class Meeting extends Model {}

module.exports = (sequelize) => {
  Meeting.init(
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      meeting_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      meeting_id: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'Meeting',
      tableName: 'meetings',
    }
  );

  return Meeting;
};
