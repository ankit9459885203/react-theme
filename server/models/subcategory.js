const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const subcategory = sequelize.define('subcategory', {

    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },

    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },

    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: ""
    },

    status: {
      type: DataTypes.ENUM('0', '1'),
      allowNull: false,
      defaultValue: "1"
    },
     price: {
      type: DataTypes.DECIMAL(10, 2), 
      allowNull: false,
      defaultValue: 0.00
    },

  }, {
    sequelize,
    tableName: 'subcategory',
    timestamps: true,
    paranoid: true
  });

  // ASSOCIATION
  subcategory.associate = function(models) {
    subcategory.belongsTo(models.category, {
      foreignKey: 'categoryId',
      as: 'category'
    });
 

  subcategory.hasMany(models.bookings, {
  foreignKey: 'subcategoryId',
  as: 'bookings'
});
 };

  return subcategory;
};