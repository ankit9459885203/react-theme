const db = require('../../models');
const helper = require('../../helper/helper');

module.exports = {

  createBooking: async (req, res) => {
    try {
      const userId = req.admin.id; 
      const { subcategoryId, date, time, location } = req.body;

      if (!subcategoryId) {
        return helper.failed(res, "SubcategoryId is required");
      }

      
      const subcategory = await db.subcategory.findByPk(subcategoryId);
      if (!subcategory) {
        return helper.failed(res, "Subcategory not found");
      }

      
      const price = subcategory.price;

      const booking = await db.bookings.create({
        userId,
        subcategoryId,
        price,
        date: date || "",
        time: time || "",
        location: location || ""
      });

      return helper.success(res, "Booking created successfully", booking);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // ✅ GET ALL BOOKINGS
  getBookings: async (req, res) => {
    try {
      const data = await db.bookings.findAll({
        include: [
          {
            model: db.users,
            as: 'user',
            attributes: ['id', 'name', 'email']
          },
          {
            model: db.subcategory,
            as: 'subcategory',
            attributes: ['id', 'name', 'price']
          }
        ],
        order: [['id', 'DESC']]
      });

      return helper.success(res, "Bookings fetched successfully", data);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // ✅ GET USER BOOKINGS (important)
  getMyBookings: async (req, res) => {
    try {
      const userId = req.admin.id;

      const data = await db.bookings.findAll({
        where: { userId },
        include: [
          {
            model: db.subcategory,
            as: 'subcategory'
          }
        ],
        order: [['id', 'DESC']]
      });

      return helper.success(res, "My bookings fetched", data);

    } catch (error) {
      return helper.failed(res, error.message);
    }
  },

  // ✅ CANCEL / DELETE BOOKING
  cancelBooking: async (req, res) => {
    try {
      const { id } = req.params;

      const booking = await db.bookings.findByPk(id);
      if (!booking) {
        return helper.failed(res, "Booking not found");
      }

      await db.bookings.destroy({ where: { id } });

      return helper.success(res, "Booking cancelled successfully");

    } catch (error) {
      return helper.failed(res, error.message);
    }
  }

};