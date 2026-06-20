const products = [
    {
        productName: 'Urea 46% Nitrogen Fertilizer',
        description: 'High quality urea fertilizer with 46% nitrogen content. Perfect for promoting green leafy growth in plants.',
        brand: 'AgroBoost',
        price: 25.99,
        stock: 150,
        SKU: 'FERT-UR-001',
        fertilizerType: 'Inorganic',
        images: [
            {
                url: '/images/products/urea_fertilizer.png',
                public_id: 'urea_fertilizer'
            }
        ]
    },
    {
        productName: 'Organic Compost Mix 50lb',
        description: 'Rich organic compost to improve soil health and provide slow-release nutrients for all types of vegetables and flowers.',
        brand: 'NatureGro',
        price: 18.50,
        stock: 200,
        SKU: 'FERT-ORG-002',
        fertilizerType: 'Organic',
        images: [
            {
                url: '/images/products/organic_compost.png',
                public_id: 'organic_compost'
            }
        ]
    },
    {
        productName: 'DAP (Diammonium Phosphate)',
        description: 'Highly concentrated phosphorus fertilizer to strengthen root development and early plant growth.',
        brand: 'PhosMax',
        price: 32.00,
        stock: 80,
        SKU: 'FERT-DAP-003',
        fertilizerType: 'Inorganic',
        images: [
            {
                url: '/images/products/dap_fertilizer.png',
                public_id: 'dap_fertilizer'
            }
        ]
    },
    {
        productName: 'Liquid Seaweed Extract 1L',
        description: 'Natural bio-stimulant made from kelp. Enhances plant resistance to stress and improves overall yield.',
        brand: 'OceanBloom',
        price: 15.75,
        stock: 120,
        SKU: 'FERT-BIO-004',
        fertilizerType: 'Biofertilizer',
        images: [
            {
                url: '/images/products/liquid_seaweed.png',
                public_id: 'liquid_seaweed'
            }
        ]
    },
    {
        productName: 'NPK 20-20-20 Water Soluble',
        description: 'Balanced multi-purpose fertilizer for foliar spray and fertigation. Ideal for greenhouse crops.',
        brand: 'AgroBoost',
        price: 45.00,
        stock: 50,
        SKU: 'FERT-NPK-005',
        fertilizerType: 'Inorganic',
        images: [
            {
                url: '/images/products/npk_fertilizer.png',
                public_id: 'npk_fertilizer'
            }
        ]
    },
    {
        productName: 'Neem Cake Organic Manure 5kg',
        description: 'Acts as both an organic fertilizer and a pest repellent. Rich in NPK and protects roots from nematodes.',
        brand: 'GreenEarth',
        price: 12.99,
        stock: 300,
        SKU: 'FERT-ORG-006',
        fertilizerType: 'Organic',
        images: [
            {
                url: '/images/products/neem_cake.png',
                public_id: 'neem_cake'
            }
        ]
    }
];

module.exports = products;
