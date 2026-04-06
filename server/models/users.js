const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const users = sequelize.define('users', {

    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },

    role: {
      type: DataTypes.ENUM('0', '1', '2', '3'),
      allowNull: false,
      defaultValue: "1",
      comment: "o=>admin,1=>users,2=>providers"
    },

    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    countryCode: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: ""
    },

    phoneNumber: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: ""
    },

    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    image: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    otp: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    otpVerify: {
      type: DataTypes.ENUM('0', '1'),
      allowNull: false,
      defaultValue: "0"
    },

    status: {
      type: DataTypes.ENUM('0', '1'),
      allowNull: false,
      defaultValue: "1"
    },

    loginTime: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },

    location: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    latitude: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    longitude: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    forgotPasswordToken: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    isNotification: {
      type: DataTypes.ENUM('0', '1'),
      allowNull: false,
      defaultValue: "0"
    },

    deviceToken: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ""
    },

    deviceType: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },

    socketId: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    online: {
      type: DataTypes.ENUM('0', '1'),
      allowNull: false,
      defaultValue: "1"
    },

    customerId: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    hashAccount: {
      type: DataTypes.ENUM('0', '1'),
      allowNull: false,
      defaultValue: "0"
    },

    gender: {
      type: DataTypes.ENUM('0', '1', '2'),
      allowNull: false,
      defaultValue: "0"
    },

    dob: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: ""
    },

    isProfileComplete: {
      type: DataTypes.ENUM('0', '1'),
      allowNull: true,
      defaultValue: "0"
    },

    bio: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ""
    },

    alias: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    adminCommission: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    }

  }, {
    sequelize,
    tableName: 'users',
    timestamps: true,
    paranoid: true
  });

 users.associate = function(models) {
  users.hasMany(models.bookings, {
    foreignKey: 'userId',
    as: 'bookings'
  });

};
  return users;
};