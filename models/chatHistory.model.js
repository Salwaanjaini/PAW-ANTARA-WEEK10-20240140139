const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ChatHistory = sequelize.define(
  'ChatHistory',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    sessionId: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    userMessage: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    botResponse: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    isSaved: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: 'chat_histories',
    timestamps: true,
  }
);

module.exports = ChatHistory;
