const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/productModel');
const Category = require('./models/categoryModel');

dotenv.config();

const brands = ['Shivam KSK', 'AgroTech', 'EcoGrow', 'GreenYield', 'Kisan King', 'Bharat Fert', 'BioMax', 'FarmLife'];

const typeConfigs = [
    {
        name: 'Organic',
        bases: ['Compost', 'Vermicompost', 'Neem Cake', 'Cow Dung Manure', 'Bone Meal', 'Blood Meal', 'Fish Emulsion'],
        images: [
            { url: 'https://images.unsplash.com/photo-1592982537447-6f296d9b24b4?w=500', public_id: 'org1' },
            { url: 'https://images.unsplash.com/photo-1530507629858-e4977d30e9e0?w=500', public_id: 'org2' }
        ]
    },
    {
        name: 'Inorganic',
        bases: ['Urea', 'NPK 19:19:19', 'NPK 20:20:20', 'DAP', 'MOP', 'Potash', 'SSP', 'Ammonium Sulfate'],
        images: [
            { url: 'https://images.unsplash.com/photo-1628187847424-3404bbdfcb05?w=500', public_id: 'inorg1' },
            { url: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=500', public_id: 'inorg2' }
        ]
    },
    {
        name: 'Biofertilizer',
        bases: ['Rhizobium', 'Azotobacter', 'Azospirillum', 'Mycorrhiza', 'PSB', 'Blue Green Algae', 'Trichoderma'],
        images: [
            { url: 'https://images.unsplash.com/photo-1588600878108-578307a3cc9d?w=500', public_id: 'bio1' },
            { url: 'https://images.unsplash.com/photo-1592424001833-289d3d3a04b1?w=500', public_id: 'bio2' }
        ]
    },
    {
        name: 'Pesticides',
        bases: ['Neem Oil', 'Chlorpyrifos', 'Cypermethrin', 'Imidacloprid', 'Mancozeb', 'Glyphosate', 'Fungicide Spray'],
        images: [
            { url: 'https://images.unsplash.com/photo-1635048423528-98e6a1006509?w=500', public_id: 'pest1' },
            { url: 'https://images.unsplash.com/photo-1601633512961-0081bf4cc338?w=500', public_id: 'pest2' }
        ]
    }
];

const prefixes = ['Premium', 'Advanced', 'Ultra', 'Super', 'Eco', 'Bio', 'Nano', 'Power', 'Maxi', 'Pro'];

const generate400Products = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for 400 Product Seeding');

        // Clear existing products to ensure clean insertion
        await Product.deleteMany({});
        await Category.deleteMany({});

        const newProducts = [];
        
        for (const typeConf of typeConfigs) {
            const cat = await Category.create({ 
                name: typeConf.name, 
                description: `High quality ${typeConf.name} products for maximum agricultural yield.` 
            });

            console.log(`Generating 100 products for ${typeConf.name}...`);
            
            for (let i = 1; i <= 100; i++) {
                const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
                const randomBase = typeConf.bases[Math.floor(Math.random() * typeConf.bases.length)];
                const brand = brands[Math.floor(Math.random() * brands.length)];
                const image = typeConf.images[Math.floor(Math.random() * typeConf.images.length)];
                
                const price = Math.floor(Math.random() * 2000) + 150; 
                const stock = Math.floor(Math.random() * 500) + 20;
                const rating = (Math.random() * 2 + 3).toFixed(1); 
                const numReviews = Math.floor(Math.random() * 100);

                newProducts.push({
                    productName: `${randomPrefix} ${randomBase} - ${brand} (${i})`,
                    price: price,
                    description: `This is a premium ${typeConf.name.toLowerCase()} formulated by ${brand}. It contains ${randomBase} to provide essential nutrients and protection for robust plant growth. Perfect for all soil types.`,
                    category: cat._id,
                    brand: brand,
                    stock: stock,
                    SKU: `SKU-${typeConf.name.substring(0,3).toUpperCase()}-${Date.now()}-${i}`,
                    fertilizerType: typeConf.name,
                    images: [image],
                    ratings: Number(rating),
                    numReviews: numReviews,
                    reviews: []
                });
            }
        }

        await Product.insertMany(newProducts);
        console.log(`Successfully created exactly 400 diverse products (100 per category)!`);
        
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

generate400Products();
