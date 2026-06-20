const Ticket = require('../models/ticketModel');

// @desc    Get user tickets
// @route   GET /api/tickets/my-tickets
// @access  Private
const getMyTickets = async (req, res, next) => {
    try {
        const tickets = await Ticket.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(tickets);
    } catch (error) {
        next(error);
    }
};

// @desc    Create new ticket
// @route   POST /api/tickets
// @access  Private
const createTicket = async (req, res, next) => {
    try {
        const { subject, description } = req.body;
        const ticket = await Ticket.create({
            user: req.user._id,
            subject,
            description
        });
        res.status(201).json(ticket);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all tickets
// @route   GET /api/tickets
// @access  Private/Admin
const getTickets = async (req, res, next) => {
    try {
        const tickets = await Ticket.find({}).populate('user', 'name email').sort({ createdAt: -1 });
        res.json(tickets);
    } catch (error) {
        next(error);
    }
};

// @desc    Update ticket status/reply
// @route   PUT /api/tickets/:id
// @access  Private/Admin
const updateTicket = async (req, res, next) => {
    try {
        const { status, adminReply } = req.body;
        const ticket = await Ticket.findById(req.params.id);

        if (ticket) {
            if (status) ticket.status = status;
            if (adminReply) ticket.adminReply = adminReply;

            const updatedTicket = await ticket.save();
            res.json(updatedTicket);
        } else {
            res.status(404);
            throw new Error('Ticket not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getMyTickets,
    createTicket,
    getTickets,
    updateTicket
};
