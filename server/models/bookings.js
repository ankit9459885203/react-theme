const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const bookings = sequelize.define('bookings', {

    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },

    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },

    subcategoryId: {   
      type: DataTypes.INTEGER,
      allowNull: true,
      defaultValue: 0
    },

   

    time: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: ""
    },

    verificationCode: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },

    paymentMethod: {
      type: DataTypes.ENUM('stripe_card', 'stripe_apple_pay', 'stripe_google_pay', 'stripe_paypal', 'other'),
      allowNull: true
    },

    paymenStatus: {
      type: DataTypes.ENUM('0', '1', '2'),
      allowNull: false,
      defaultValue: "0"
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

    date: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    status: {
      type: DataTypes.ENUM('0', '1', '2', '3', '4', '5', '6'),
      allowNull: false,
      defaultValue: "0"
    },

    tipPrice: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },

    stripPaymentIntenId: {
      type: DataTypes.STRING(255),
      allowNull: true
    },

    stripChargeId: {
      type: DataTypes.STRING(255),
      allowNull: true
    },

    paymentMethodId: {
      type: DataTypes.STRING(255),
      allowNull: true
    },

    payoutStatus: {
      type: DataTypes.ENUM('0', '1', '2'),
      allowNull: false,
      defaultValue: "0"
    }

  }, {
    sequelize,
    tableName: 'bookings',
    timestamps: true,
  });

  // ✅ ASSOCIATIONS (VERY IMPORTANT)
  bookings.associate = function(models) {

    bookings.belongsTo(models.users, {
      foreignKey: 'userId',
      as: 'user'
    });

    bookings.belongsTo(models.subcategory, {
      foreignKey: 'subcategoryId',
      as: 'subcategory'
    });

  };

  return bookings;
};