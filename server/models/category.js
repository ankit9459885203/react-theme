const Sequelize = require('sequelize');

module.exports = function (sequelize, DataTypes) {

  const category = sequelize.define('category', {

    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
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

      image: {
      type: DataTypes.STRING(500), // store image path or URL
      allowNull: true,             // optional (can be null)
      defaultValue: ""
    },

  }, {
    sequelize,
    tableName: 'category',
    timestamps: true,
    paranoid: true
  });

  // ADD ASSOCIATION LIKE THIS
  category.associate = function(models) {
 

    category.hasMany(models.subcategory, {
      foreignKey: 'categoryId',
      as: 'subcategories'
    });
  };

  return category;
};