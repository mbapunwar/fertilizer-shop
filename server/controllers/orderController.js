const Order = require('../models/orderModel');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res, next) => {
    try {
        const {
            orderItems,
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalAmount,
        } = req.body;

        if (orderItems && orderItems.length === 0) {
            res.status(400);
            throw new Error('No order items');
        } else {
            const order = new Order({
                user: req.user._id,
                products: orderItems.map(item => ({
                    product: item._id,
                    name: item.productName,
                    quantity: item.qty,
                    image: item.images && item.images[0] ? item.images[0].url : 'https://via.placeholder.com/300',
                    price: item.price
                })),
                shippingAddress: {
                    street: shippingAddress.address || 'N/A',
                    city: shippingAddress.city,
                    state: shippingAddress.state || 'N/A',
                    zipCode: shippingAddress.postalCode,
                    country: shippingAddress.country
                },
                paymentMethod,
                itemsPrice,
                taxPrice,
                shippingPrice,
                totalAmount,
            });

            const createdOrder = await order.save();
            res.status(201).json(createdOrder);
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id).populate(
            'user',
            'name email'
        );

        if (order) {
            res.json(order);
        } else {
            res.status(404);
            throw new Error('Order not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);

        if (order) {
            order.paymentStatus = 'Completed';
            order.transactionId = req.body.id || `TXN-${Date.now()}`;

            const updatedOrder = await order.save();
            res.json(updatedOrder);
        } else {
            res.status(404);
            throw new Error('Order not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);

        if (order) {
            order.orderStatus = 'Delivered';
            order.deliveredAt = Date.now();

            const updatedOrder = await order.save();
            res.json(updatedOrder);
        } else {
            res.status(404);
            throw new Error('Order not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user._id });
        res.json(orders);
    } catch (error) {
        next(error);
    }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({}).populate('user', 'id name');
        res.json(orders);
    } catch (error) {
        next(error);
    }
};

// @desc    Create manual order (POS)
// @route   POST /api/orders/manual
// @access  Private/Admin
const createManualOrder = async (req, res, next) => {
    try {
        const { farmerName, farmerPhone, farmerAddress, products, totalAmount } = req.body;
        
        if (!products || products.length === 0) {
            res.status(400);
            throw new Error('No products selected');
        }

        const User = require('../models/userModel');
        const Product = require('../models/productModel');

        // Check if farmer exists by phone, if not, create a placeholder user
        let user = await User.findOne({ phone: farmerPhone });
        if (!user) {
            const bcrypt = require('bcryptjs');
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(`Farmer@${farmerPhone}`, salt);
            
            user = await User.create({
                name: farmerName || 'Walk-in Farmer',
                email: `farmer_${farmerPhone}@pos.com`,
                phone: farmerPhone,
                password: hashedPassword
            });
        }

        const order = new Order({
            user: user._id,
            products: products,
            shippingAddress: {
                street: farmerAddress || 'Shop Counter',
                city: 'Local',
                state: 'Local',
                zipCode: '000000',
                country: 'India'
            },
            paymentMethod: 'Cash/Offline',
            paymentStatus: 'Completed', // POS assumes paid
            itemsPrice: totalAmount,
            taxPrice: 0,
            shippingPrice: 0,
            totalAmount: totalAmount,
            orderStatus: 'Delivered', // POS assumes fulfilled instantly
            deliveredAt: Date.now()
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    addOrderItems,
    getOrderById,
    updateOrderToPaid,
    updateOrderToDelivered,
    getMyOrders,
    getOrders,
    createManualOrder,
};
