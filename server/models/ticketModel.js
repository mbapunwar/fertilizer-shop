const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    subject: {
        type: String,
        required: [true, 'Please add a subject'],
        minlength: [4, 'Subject must be at least 4 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        minlength: [10, 'Description must be at least 10 characters']
    },
    status: {
        type: String,
        enum: ['Open', 'In Progress', 'Closed'],
        default: 'Open'
    },
    adminReply: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Ticket', ticketSchema);
