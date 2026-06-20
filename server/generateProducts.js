const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/productModel');
const Category = require('./models/categoryModel');

dotenv.config();

const brands = ['Shivam KSK', 'AgroTech', 'EcoGrow', 'GreenYield', 'Kisan King', 'Bharat Fert', 'BioMax', 'FarmLife'];
const types = ['Organic', 'Inorganic', 'Biofertilizer', 'Pesticides', 'Other'];

const baseImages = {
    // Fertilizers
    'Urea': { url: '/images/products/urea_fertilizer.png', public_id: 'urea_fertilizer' },
    'NPK 19:19:19': { url: '/images/products/npk_fertilizer.png', public_id: 'npk_fertilizer' },
    'NPK 20:20:20': { url: '/images/products/npk_fertilizer.png', public_id: 'npk_fertilizer' },
    'DAP': { url: '/images/products/dap_fertilizer.png', public_id: 'dap_fertilizer' },
    'MOP': { url: '/images/products/potash_fertilizer.png', public_id: 'potash_fertilizer' },
    'Potash': { url: '/images/products/potash_fertilizer.png', public_id: 'potash_fertilizer' },
    'Zinc Sulfate': { url: '/images/products/zinc_sulfate.png', public_id: 'zinc_sulfate' },
    'Compost': { url: '/images/products/organic_compost.png', public_id: 'organic_compost' },
    'Vermicompost': { url: '/images/products/vermicompost.png', public_id: 'vermicompost' },
    'Neem Cake': { url: '/images/products/neem_cake.png', public_id: 'neem_cake' },
    'Seaweed Extract': { url: '/images/products/liquid_seaweed.png', public_id: 'liquid_seaweed' },
    'Humic Acid': { url: '/images/products/humic_acid.png', public_id: 'humic_acid' },
    'SSP': { url: '/images/products/dap_fertilizer.png', public_id: 'ssp_fertilizer' },
    'Boron': { url: '/images/products/zinc_sulfate.png', public_id: 'boron_fertilizer' },
    
    // Pesticides
    'Neem Oil': { url: '/images/products/neem_oil.png', public_id: 'neem_oil' },
    'Chlorpyrifos': { url: '/images/products/pesticide_spray.png', public_id: 'chlorpyrifos' },
    'Cypermethrin': { url: '/images/products/pesticide_spray.png', public_id: 'cypermethrin' },
    'Imidacloprid': { url: '/images/products/pesticide_spray.png', public_id: 'imidacloprid' },
    'Mancozeb': { url: '/images/products/pesticide_spray.png', public_id: 'mancozeb' },
    'Glyphosate': { url: '/images/products/pesticide_spray.png', public_id: 'glyphosate' },
    'Fungicide Spray': { url: '/images/products/pesticide_spray.png', public_id: 'fungicide_spray' }
};

const baseCategories = {
    // Fertilizers
    'Urea': 'Chemical Fertilizers',
    'NPK 19:19:19': 'Chemical Fertilizers',
    'NPK 20:20:20': 'Chemical Fertilizers',
    'DAP': 'Chemical Fertilizers',
    'MOP': 'Chemical Fertilizers',
    'Potash': 'Chemical Fertilizers',
    'SSP': 'Chemical Fertilizers',
    'Zinc Sulfate': 'Micronutrients',
    'Boron': 'Micronutrients',
    'Compost': 'Organic Fertilizers',
    'Vermicompost': 'Organic Fertilizers',
    'Neem Cake': 'Organic Fertilizers',
    'Seaweed Extract': 'Bio Fertilizers',
    'Humic Acid': 'Bio Fertilizers',
    
    // Pesticides
    'Neem Oil': 'Pesticides',
    'Chlorpyrifos': 'Pesticides',
    'Cypermethrin': 'Pesticides',
    'Imidacloprid': 'Pesticides',
    'Mancozeb': 'Pesticides',
    'Glyphosate': 'Pesticides',
    'Fungicide Spray': 'Pesticides'
};

const prefixes = ['Premium', 'Advanced', 'Ultra', 'Super', 'Eco', 'Bio', 'Nano', 'Power', 'Maxi', 'Pro'];
const bases = Object.keys(baseCategories);

const generateProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for Seeding');

        // Clear existing products to ensure clean insertion
        await Product.deleteMany({});

        // Create categories
        const catNames = ['Organic Fertilizers', 'Chemical Fertilizers', 'Micronutrients', 'Bio Fertilizers', 'Pesticides'];
        const categoryMap = {};
        for (const name of catNames) {
            let cat = await Category.findOne({ name });
            if (!cat) {
                cat = await Category.create({ name, description: `High quality ${name.toLowerCase()}` });
            }
            categoryMap[name] = cat._id;
        }

        const newProducts = [];
        
        for (let i = 1; i <= 100; i++) {
            const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
            const randomBase = bases[Math.floor(Math.random() * bases.length)];
            const brand = brands[Math.floor(Math.random() * brands.length)];
            
            const categoryName = baseCategories[randomBase] || 'Organic Fertilizers';
            const catId = categoryMap[categoryName];
            
            const type = categoryName === 'Pesticides' ? 'Pesticides' : 
                         categoryName === 'Organic Fertilizers' ? 'Organic' :
                         categoryName === 'Chemical Fertilizers' ? 'Inorganic' :
                         categoryName === 'Bio Fertilizers' ? 'Biofertilizer' : 'Other';
                         
            const image = baseImages[randomBase] || { url: 'https://via.placeholder.com/500', public_id: 'default' };
            
            const price = Math.floor(Math.random() * 1500) + 200; // Between 200 and 1700
            const stock = Math.floor(Math.random() * 500) + 10;
            const rating = (Math.random() * 2 + 3).toFixed(1); // 3.0 to 5.0
            const numReviews = Math.floor(Math.random() * 50);

            const isLiquid = randomBase.toLowerCase().includes('liquid') || randomBase.toLowerCase().includes('oil') || randomBase.toLowerCase().includes('spray') || randomBase.toLowerCase().includes('extract');
            const unit = isLiquid ? 'L' : 'kg';
            const size = Math.floor(Math.random() * 25) + 1; // 1 to 25 kg/L

            newProducts.push({
                productName: `${randomPrefix} ${randomBase} - ${brand} (${size}${unit})`,
                price: price,
                description: `This is a premium ${randomBase} formulated by ${brand} for maximum crop yield and optimal protection. It provides essential support and excellent performance under all agricultural conditions.`,
                category: catId,
                brand: brand,
                stock: stock,
                SKU: `SKU-${categoryName.substring(0,3).toUpperCase()}-${Date.now()}-${i}-${Math.floor(Math.random() * 1000)}`,
                fertilizerType: type,
                images: [image],
                ratings: Number(rating),
                numReviews: numReviews,
                reviews: []
            });
        }

        await Product.insertMany(newProducts);
        console.log(`100 Products (Including Pesticides) Created Successfully!`);
        
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

generateProducts();
