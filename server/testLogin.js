const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/userModel');

dotenv.config();

const testLogin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const user = await User.findOne({ email: 'admin@agrofert.com' }).select('+password');
        if (!user) {
            console.log('User not found!');
        } else {
            console.log('User found:', user.email, 'Role:', user.role);
            const isMatch = await bcrypt.compare('123456', user.password);
            console.log('Password Match for 123456:', isMatch);
        }
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

testLogin();
