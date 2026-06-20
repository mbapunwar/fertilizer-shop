const express = require('express');
const router = express.Router();
const {
    registerUser,
    authUser,
    logoutUser,
    getUserProfile,
    getUsers,
    deleteUser,
    getUserById,
    updateUser,
    getWishlist,
    addToWishlist,
    removeFromWishlist,
    requestOtp,
    verifyOtp,
    sendRegisterOtp,
    updateUserProfile
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(registerUser).get(protect, admin, getUsers);
router.route('/wishlist').get(protect, getWishlist).post(protect, addToWishlist);
router.route('/wishlist/:productId').delete(protect, removeFromWishlist);
router.route('/:id').get(protect, admin, getUserById).put(protect, admin, updateUser).delete(protect, admin, deleteUser);
router.post('/login', authUser);
router.post('/logout', logoutUser);
router.post('/request-otp', requestOtp);
router.post('/verify-otp', verifyOtp);
router.post('/send-register-otp', sendRegisterOtp);
router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);

module.exports = router;
