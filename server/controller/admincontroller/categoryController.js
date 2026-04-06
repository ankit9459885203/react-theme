const db = require('../../models');
const helper = require('../../helper/helper');

module.exports = {

  // ✅ CREATE CATEGORY
  createCategory: async (req, res) => {
    try {
      const { name, status } = req.body;

      if (!name) {
        return helper.failed(res, "Category name is required");
      }

      let imagePath = "";

      // handle image upload
      if (req.files && req.files.image) {
        imagePath = await helper.fileUpload(req.files.image);
      }

      const category = await db.category.create({
        name,
        status: status || "1",
        image: imagePath
      });

      return helper.success(res, "Category created successfully", category);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // ✅ GET ALL CATEGORIES
  getCategories: async (req, res) => {
    try {
      const categories = await db.category.findAll({
        include: [
          {
            model: db.subcategory,
            as: 'subcategories'
          }
        ],
        order: [['id', 'DESC']]
      });

      return helper.success(res, "Category list fetched", categories);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // ✅ GET SINGLE CATEGORY
  getCategoryById: async (req, res) => {
    try {
      const { id } = req.params;

      const category = await db.category.findByPk(id, {
        include: [
          {
            model: db.subcategory,
            as: 'subcategories'
          }
        ]
      });

      if (!category) {
        return helper.failed(res, "Category not found");
      }

      return helper.success(res, "Category fetched", category);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // ✅ UPDATE CATEGORY
  updateCategory: async (req, res) => {
    try {
      const { id } = req.params;

      const category = await db.category.findByPk(id);

      if (!category) {
        return helper.failed(res, "Category not found");
      }

      let imagePath = category.image;

      // update image if new provided
      if (req.files && req.files.image) {
        imagePath = await helper.fileUpload(req.files.image);
      }

      await db.category.update(
        {
          name: req.body.name || category.name,
          status: req.body.status || category.status,
          image: imagePath
        },
        { where: { id } }
      );

      const updatedCategory = await db.category.findByPk(id);

      return helper.success(res, "Category updated successfully", updatedCategory);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // ✅ DELETE CATEGORY (soft delete because paranoid = true)
  deleteCategory: async (req, res) => {
    try {
      const { id } = req.params;

      const category = await db.category.findByPk(id);

      if (!category) {
        return helper.failed(res, "Category not found");
      }

      await db.category.destroy({ where: { id } });

      return helper.success(res, "Category deleted successfully");

    } catch (error) {
      return helper.failed(res, error.message);
    }
  }

};