const db = require('../../models');
const helper = require('../../helper/helper');

module.exports = {

  // CREATE SUBCATEGORY
  createSubcategory: async (req, res) => {
    try {
      const { categoryId, name, status, price } = req.body;

      if (!categoryId || !name) {
        return helper.failed(res, "CategoryId and name are required");
      }

    
      const subcategory = await db.subcategory.create({
        categoryId,
        name,
        status: status || "1",
        price: price || 0
      });

      return helper.success(res, "Subcategory created successfully", subcategory);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // GET ALL SUBCATEGORIES
  getSubcategories: async (req, res) => {
    try {
      const data = await db.subcategory.findAll({
        include: [
          {
            model: db.category,
            as: 'category'
          },
         
        ],
        order: [['id', 'DESC']]
      });

      return helper.success(res, "Subcategory list fetched", data);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // GET SINGLE SUBCATEGORY
  getSubcategoryById: async (req, res) => {
    try {
      const { id } = req.params;

      const data = await db.subcategory.findByPk(id, {
        include: [
          {
            model: db.category,
            as: 'category'
          },
        
        ]
      });

      if (!data) {
        return helper.failed(res, "Subcategory not found");
      }

      return helper.success(res, "Subcategory fetched", data);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // UPDATE SUBCATEGORY
  updateSubcategory: async (req, res) => {
    try {
      const { id } = req.params;

      const subcategory = await db.subcategory.findByPk(id);
      if (!subcategory) {
        return helper.failed(res, "Subcategory not found");
      }

      await db.subcategory.update(
        {
          categoryId: req.body.categoryId || subcategory.categoryId,
          name: req.body.name || subcategory.name,
          status: req.body.status || subcategory.status,
          price: req.body.price || subcategory.price
        },
        { where: { id } }
      );

      const updated = await db.subcategory.findByPk(id);

      return helper.success(res, "Subcategory updated successfully", updated);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  //  DELETE SUBCATEGORY (soft delete)
  deleteSubcategory: async (req, res) => {
    try {
      const { id } = req.params;

      const subcategory = await db.subcategory.findByPk(id);
      if (!subcategory) {
        return helper.failed(res, "Subcategory not found");
      }

      await db.subcategory.destroy({ where: { id } });

      return helper.success(res, "Subcategory deleted successfully");

    } catch (error) {
      return helper.failed(res, error.message);
    }
  }

};