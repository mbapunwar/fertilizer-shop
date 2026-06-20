const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a category name'],
        unique: true,
        trim: true,
        minlength: [2, 'Category name must be at least 2 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    image: {
        url: String,
        public_id: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Category', categorySchema);
