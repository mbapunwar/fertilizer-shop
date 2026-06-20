const User = require('../models/userModel');
const generateToken = require('../utils/generateToken');
const bcrypt = require('bcryptjs');
const sendEmail = require('../utils/sendEmail');

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = async (req, res, next) => {
    try {
        const { name, email, password, phone, otp } = req.body;

        if (otp) {
            const Otp = require('../models/otpModel');
            const validOtp = await Otp.findOne({ phone, otp });

            if (!validOtp) {
                res.status(400);
                throw new Error('Invalid or expired OTP');
            }
            // Delete OTP after successful use
            await Otp.deleteOne({ _id: validOtp._id });
        }

        const userExists = await User.findOne({ $or: [{ email }, { phone }] });

        if (userExists) {
            res.status(400);
            throw new Error('User already exists with this email or phone');
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            phone
        });

        if (user) {
            generateToken(res, user._id);
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            });
        } else {
            res.status(400);
            throw new Error('Invalid user data');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Auth user & get token
// @route   POST /api/users/login
// @access  Public
const authUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ 
            $or: [{ email: email }, { phone: email }] 
        }).select('+password');

        if (user && (await bcrypt.compare(password, user.password))) {
            generateToken(res, user._id);
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            });
        } else {
            res.status(401);
            throw new Error('Invalid email or password');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Request Mobile OTP
// @route   POST /api/users/request-otp
// @access  Public
const requestOtp = async (req, res, next) => {
    try {
        const { phone } = req.body;
        const isEmail = phone && phone.includes('@');
        
        const user = await User.findOne(isEmail ? { email: phone } : { phone });
        if (!user) {
            res.status(404);
            throw new Error(isEmail ? 'User not found with this email address' : 'User not found with this mobile number');
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        
        user.otp = otp;
        user.otpExpire = Date.now() + 10 * 60 * 1000;
        await user.save();

        if (isEmail) {
            const emailMessage = `Welcome to SHIVAM KSK (Premium Agro & Fertilizer Shop)!

Your Login Verification OTP is: ${otp}

This OTP is valid for 10 minutes. Please enter this code in the login page to verify your account.

--------------------------------------------------
About SHIVAM KSK (Premium Agro Shop)
--------------------------------------------------
We provide premium-grade organic and inorganic fertilizers, biofertilizers, pesticides, and high-quality farming inputs to maximize crop yield and healthy agricultural growth. Our AI-powered stock management and agronomy support are designed to help you get the best outcomes for your fields.

For support or questions, contact us via the Support Portal.

Thank you for choosing SHIVAM KSK!`;

            try {
                await sendEmail({
                    email: user.email,
                    subject: 'SHIVAM KSK - Login Verification OTP',
                    message: emailMessage
                });
            } catch (err) {
                console.error('Failed to send actual email, falling back to simulated output.', err.message);
            }
        } else {
            console.log(`\n\n======================================`);
            console.log(`SIMULATED SMS to ${phone}:`);
            console.log(`Your KrushiInventory Login OTP is: ${otp}`);
            console.log(`======================================\n\n`);
        }

        res.status(200).json({ message: isEmail ? 'OTP sent successfully to your email' : 'OTP sent successfully to your mobile' });
    } catch (error) {
        next(error);
    }
};

// @desc    Send OTP for registration
// @route   POST /api/users/send-register-otp
// @access  Public
const sendRegisterOtp = async (req, res, next) => {
    try {
        const { phone, email } = req.body;
        
        const userExists = await User.findOne({ $or: [{ email }, { phone }] });
        if (userExists) {
            res.status(400);
            throw new Error('User with this email or phone already exists');
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        
        const Otp = require('../models/otpModel');
        await Otp.findOneAndUpdate(
            { phone }, 
            { otp, createdAt: Date.now() }, 
            { upsert: true, new: true }
        );

        if (email) {
            const emailMessage = `Welcome to SHIVAM KSK (Premium Agro & Fertilizer Shop)!

Your Account Registration Verification OTP is: ${otp}

This OTP is valid for 10 minutes. Please enter this code in the registration form to verify and complete your account creation.

--------------------------------------------------
About SHIVAM KSK (Premium Agro Shop)
--------------------------------------------------
We provide premium-grade organic and inorganic fertilizers, biofertilizers, pesticides, and high-quality farming inputs to maximize crop yield and healthy agricultural growth. Our AI-powered stock management and agronomy support are designed to help you get the best outcomes for your fields.

For support or questions, contact us via the Support Portal.

Thank you for choosing SHIVAM KSK!`;

            try {
                await sendEmail({
                    email,
                    subject: 'SHIVAM KSK - Registration Verification OTP',
                    message: emailMessage
                });
            } catch (err) {
                console.error('Failed to send actual email, falling back to simulated output.', err.message);
            }
        } else {
            console.log(`\n\n======================================`);
            console.log(`SIMULATED REGISTRATION SMS to ${phone}:`);
            console.log(`Your KrushiInventory Verification OTP is: ${otp}`);
            console.log(`======================================\n\n`);
        }

        res.status(200).json({ message: 'Verification OTP sent successfully' });
    } catch (error) {
        next(error);
    }
};

// @desc    Verify Mobile OTP and Login
// @route   POST /api/users/verify-otp
// @access  Public
const verifyOtp = async (req, res, next) => {
    try {
        const { phone, otp } = req.body;
        const isEmail = phone && phone.includes('@');
        
        const user = await User.findOne({ 
            ...(isEmail ? { email: phone } : { phone }), 
            otp,
            otpExpire: { $gt: Date.now() } 
        });

        if (!user) {
            res.status(401);
            throw new Error('Invalid or expired OTP');
        }

        user.otp = undefined;
        user.otpExpire = undefined;
        await user.save();

        generateToken(res, user._id);
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Logout user / clear cookie
// @route   POST /api/users/logout
// @access  Public
const logoutUser = (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0)
    });
    res.status(200).json({ message: 'Logged out successfully' });
};

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                role: user.role
            });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            const { name, email, phone, password } = req.body;

            if (email && email !== user.email) {
                const emailExists = await User.findOne({ email });
                if (emailExists) {
                    res.status(400);
                    throw new Error('User already exists with this email');
                }
                user.email = email;
            }

            if (phone && phone !== user.phone) {
                const phoneExists = await User.findOne({ phone });
                if (phoneExists) {
                    res.status(400);
                    throw new Error('User already exists with this phone number');
                }
                user.phone = phone;
            }

            user.name = name || user.name;

            if (password) {
                const salt = await bcrypt.genSalt(10);
                user.password = await bcrypt.hash(password, salt);
            }

            const updatedUser = await user.save();

            generateToken(res, updatedUser._id);
            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                phone: updatedUser.phone,
                address: updatedUser.address,
                role: updatedUser.role
            });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};


// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
const getUsers = async (req, res, next) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            if (user.role === 'admin') {
                res.status(400);
                throw new Error('Cannot delete admin user');
            }
            await User.deleteOne({ _id: user._id });
            res.json({ message: 'User removed' });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private/Admin
const getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (user) {
            res.json(user);
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Update user
// @route   PUT /api/users/:id
// @access  Private/Admin
const updateUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            user.role = req.body.role || user.role;

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
            });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get user wishlist
// @route   GET /api/users/wishlist
// @access  Private
const getWishlist = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id).populate('wishlist');
        if (user) {
            res.json(user.wishlist);
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Add product to wishlist
// @route   POST /api/users/wishlist
// @access  Private
const addToWishlist = async (req, res, next) => {
    try {
        const { productId } = req.body;
        const user = await User.findById(req.user._id);
        
        if (user) {
            if (!user.wishlist.includes(productId)) {
                user.wishlist.push(productId);
                await user.save();
            }
            res.json({ message: 'Added to wishlist', wishlist: user.wishlist });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Remove product from wishlist
// @route   DELETE /api/users/wishlist/:productId
// @access  Private
const removeFromWishlist = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);
        
        if (user) {
            user.wishlist = user.wishlist.filter(id => id.toString() !== req.params.productId);
            await user.save();
            res.json({ message: 'Removed from wishlist', wishlist: user.wishlist });
        } else {
            res.status(404);
            throw new Error('User not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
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
};
