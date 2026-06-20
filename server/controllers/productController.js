const Product = require('../models/productModel');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
    try {
        const pageSize = 12;
        const page = Number(req.query.pageNumber) || 1;

        const keyword = req.query.keyword
            ? {
                  $or: [
                      { productName: { $regex: req.query.keyword, $options: 'i' } },
                      { fertilizerType: { $regex: req.query.keyword, $options: 'i' } },
                      { brand: { $regex: req.query.keyword, $options: 'i' } }
                  ]
              }
            : {};

        const count = await Product.countDocuments({ ...keyword });
        const products = await Product.find({ ...keyword })
            .sort({ createdAt: -1 })
            .limit(pageSize)
            .skip(pageSize * (page - 1))
            .populate('category', 'name');

        res.json({ products, page, pages: Math.ceil(count / pageSize), count });
    } catch (error) {
        next(error);
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id).populate('category', 'name');

        if (product) {
            res.json(product);
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
    try {
        const Category = require('../models/categoryModel');
        let categoryId = req.body.category;
        
        if (!categoryId) {
            let defaultCat = await Category.findOne();
            if (!defaultCat) {
                defaultCat = await Category.create({ name: 'General', description: 'General Category' });
            }
            categoryId = defaultCat._id;
        }

        const product = new Product({
            productName: req.body.productName || 'Sample name',
            price: req.body.price || 0,
            description: req.body.description || 'Sample description',
            category: categoryId, // ObjectId
            brand: req.body.brand || 'Sample brand',
            stock: req.body.stock || 0,
            SKU: req.body.SKU || `SKU-${Date.now()}`,
            fertilizerType: req.body.fertilizerType || 'Organic',
            images: req.body.images || []
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        next(error);
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
    try {
        const {
            productName,
            price,
            description,
            category,
            brand,
            stock,
            SKU,
            fertilizerType,
            images
        } = req.body;

        const product = await Product.findById(req.params.id);

        if (product) {
            product.productName = productName || product.productName;
            product.price = price || product.price;
            product.description = description || product.description;
            product.category = category || product.category;
            product.brand = brand || product.brand;
            product.stock = stock || product.stock;
            product.SKU = SKU || product.SKU;
            product.fertilizerType = fertilizerType || product.fertilizerType;
            if (images) product.images = images;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            await Product.deleteOne({ _id: product._id });
            res.json({ message: 'Product removed' });
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

// @desc    Create new review
// @route   POST /api/products/:id/reviews
// @access  Private
const createProductReview = async (req, res, next) => {
    try {
        const { rating, comment } = req.body;

        const product = await Product.findById(req.params.id);

        if (product) {
            const alreadyReviewed = product.reviews.find(
                (r) => r.user.toString() === req.user._id.toString()
            );

            if (alreadyReviewed) {
                res.status(400);
                throw new Error('Product already reviewed');
            }

            const review = {
                name: req.user.name,
                rating: Number(rating),
                comment,
                user: req.user._id,
            };

            product.reviews.push(review);

            product.numReviews = product.reviews.length;

            product.ratings =
                product.reviews.reduce((acc, item) => item.rating + acc, 0) /
                product.reviews.length;

            await product.save();
            res.status(201).json({ message: 'Review added' });
        } else {
            res.status(404);
            throw new Error('Product not found');
        }
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    createProductReview
};
