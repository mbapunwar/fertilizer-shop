const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/userModel');

dotenv.config();

const resetAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        let admin = await User.findOne({ email: 'admin@agrofert.com' });
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('123456', salt);
        
        if (admin) {
            admin.password = hashedPassword;
            await admin.save();
            console.log('Admin password reset to 123456 successfully!');
        } else {
            admin = new User({
                name: 'Admin User',
                email: 'admin@agrofert.com',
                password: hashedPassword,
                phone: '1234567890',
                role: 'admin'
            });
            await admin.save();
            console.log('Admin user created successfully with password 123456!');
        }
        
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

resetAdmin();
