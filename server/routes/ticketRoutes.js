const express = require('express');
const router = express.Router();
const {
    getMyTickets,
    createTicket,
    getTickets,
    updateTicket
} = require('../controllers/ticketController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getTickets).post(protect, createTicket);
router.route('/my-tickets').get(protect, getMyTickets);
router.route('/:id').put(protect, admin, updateTicket);

module.exports = router;
