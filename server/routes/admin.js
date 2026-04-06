var express = require('express');
var router = express.Router();
const auth = require('../controller/admincontroller/authcontroller');
const authtoken = require('../middleware/authtoken');
const usercontroller = require('../controller/admincontroller/usercontroller');
const contactUsController = require('../controller/admincontroller/contactUsController');
const cmsController = require('../controller/admincontroller/cmsController');
const categoryController = require('../controller/admincontroller/categoryController');
const subcategoryController = require('../controller/admincontroller/subcategoryController');
const bookingController = require('../controller/admincontroller/bookingController');



//________________________________________________________________________________________________________________

// CATEGORY ROUTES
router.post('/category', authtoken.verifyToken, categoryController.createCategory);
router.get('/category', authtoken.verifyToken, categoryController.getCategories);
router.get('/category/:id', authtoken.verifyToken, categoryController.getCategoryById);
router.post('/category/:id', authtoken.verifyToken, categoryController.updateCategory);
router.delete('/category/:id', authtoken.verifyToken, categoryController.deleteCategory);



// SUBCATEGORY ROUTES
router.post('/subcategory', authtoken.verifyToken, subcategoryController.createSubcategory);
router.get('/subcategory', authtoken.verifyToken, subcategoryController.getSubcategories);
router.get('/subcategory/:id', authtoken.verifyToken, subcategoryController.getSubcategoryById);
router.post('/subcategory/:id', authtoken.verifyToken, subcategoryController.updateSubcategory);
router.delete('/subcategory/:id', authtoken.verifyToken, subcategoryController.deleteSubcategory);


// BOOKING ROUTES
router.post('/booking', authtoken.verifyToken, bookingController.createBooking);
router.get('/bookinglist', authtoken.verifyToken, bookingController.getBookings);
router.get('/mybooking', authtoken.verifyToken, bookingController.getMyBookings);
router.delete('/booking/:id', authtoken.verifyToken, bookingController.cancelBooking);


//_________________________________________________________________________________________________________________
router.post('/login', auth.login);
router.get('/profile', authtoken.verifyToken, auth.profile);
router.post('/updateprofile',authtoken.verifyToken, auth.edit_profile);
router.post('/updatepassword', authtoken.verifyToken,auth.reset_password);
router.post('/logout', authtoken.verifyToken,auth.logout);
router.get('/dashboard', authtoken.verifyToken,auth.dashboard);
router.get('/chart', authtoken.verifyToken,auth.chartData);



// router for users
router.get('/userdetail/:id', authtoken.verifyToken,usercontroller.userDetail);
router.post('/userstatus', authtoken.verifyToken,usercontroller.userStatus);
router.post('/userdelete/:id',authtoken.verifyToken, usercontroller.userDelete);
router.get('/userlist',authtoken.verifyToken, usercontroller.userList);


// router for provider

router.get('/providerlist',authtoken.verifyToken, usercontroller.providerList);



// router for contact us
router.get('/contactList', authtoken.verifyToken,contactUsController.contactGet);
router.get('/contactDetail/:id', authtoken.verifyToken,contactUsController.contactView);
router.post('/contact/:id',authtoken.verifyToken, contactUsController.contactDelete);

// router for cms
router.get('/privacypolicy', authtoken.verifyToken,cmsController.privacy_policy);
router.post('/privacypolicy',authtoken.verifyToken, cmsController.privacypolicy);
router.get('/aboutus',authtoken.verifyToken, cmsController.aboutus);
router.post('/aboutus',authtoken.verifyToken, cmsController.updateabout);
router.get('/termsconditions', authtoken.verifyToken,cmsController.term);
router.post('/termsconditions',authtoken.verifyToken, cmsController.updateterm);





module.exports = router;
