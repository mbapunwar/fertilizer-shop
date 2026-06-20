// Native fetch will be used for API requests to avoid external dependencies

// Local agricultural fallback engine
const handleFallbackAI = (message) => {
    const text = message.toLowerCase();
    
    // Product descriptions and recommendation blocks
    const recommendations = [];
    let responseText = "";

    if (text.includes('urea') || text.includes('nitrogen') || text.includes('leaf') || text.includes('leaves')) {
        responseText += "For nitrogen deficiency and leafy growth, we highly recommend **Urea 46% Nitrogen Fertilizer**. It provides an instant nitrogen boost to plants, promoting lush green foliage and rapid growth. ";
        recommendations.push({
            name: "Urea 46% Nitrogen Fertilizer",
            url: "/images/products/urea_fertilizer.png",
            description: "High quality urea with 46% nitrogen content for green leafy growth."
        });
    }

    if (text.includes('npk') || text.includes('balanced') || text.includes('growth') || text.includes('flower')) {
        responseText += "For balanced plant nutrition, our **NPK 20-20-20 Water Soluble** or **NPK 19:19:19** fertilizers are excellent. They contain equal ratios of Nitrogen, Phosphorus, and Potassium, supporting overall crop health, root strength, and bloom. ";
        recommendations.push({
            name: "NPK 20-20-20 Water Soluble",
            url: "/images/products/npk_fertilizer.png",
            description: "Balanced multi-purpose fertilizer for foliar spray and greenhouse crops."
        });
    }

    if (text.includes('dap') || text.includes('phosphate') || text.includes('root') || text.includes('phosphorus')) {
        responseText += "For strong root system development and early crop establishment, **DAP (Diammonium Phosphate)** is the industry standard. It delivers highly concentrated phosphorus along with a starter dose of nitrogen. ";
        recommendations.push({
            name: "DAP (Diammonium Phosphate)",
            url: "/images/products/dap_fertilizer.png",
            description: "Phosphorus fertilizer to strengthen root development."
        });
    }

    if (text.includes('potash') || text.includes('potassium') || text.includes('fruit') || text.includes('disease') || text.includes('mop')) {
        responseText += "To improve fruit size, sweetness, and disease resistance, we recommend **MOP (Muriate of Potash)** or general **Potash**. Potassium regulates plant water pressure and activates essential plant growth enzymes. ";
        recommendations.push({
            name: "Potash MOP Fertilizer",
            url: "/images/products/potash_fertilizer.png",
            description: "Premium potash fertilizer to boost yield quality and crop resilience."
        });
    }

    if (text.includes('zinc') || text.includes('boron') || text.includes('micro') || text.includes('deficiency')) {
        responseText += "For micro-nutritional deficiencies, apply our **Zinc Sulfate** or **Boron**. These trace elements are critical for photosynthesis, hormone regulation, and cell wall structure in crops like rice, maize, and vegetables. ";
        recommendations.push({
            name: "Zinc Sulfate Micronutrient",
            url: "/images/products/zinc_sulfate.png",
            description: "Essential trace elements for cell structure and crop productivity."
        });
    }

    if (text.includes('compost') || text.includes('organic') || text.includes('manure') || text.includes('soil') || text.includes('earth')) {
        responseText += "To improve long-term soil structure, moisture retention, and beneficial microbes, apply our **Organic Compost Mix 50lb** or **Vermicompost**. These organic amendments release nutrients slowly and naturally. ";
        recommendations.push({
            name: "Organic Compost Mix 50lb",
            url: "/images/products/organic_compost.png",
            description: "Rich organic compost to improve soil microbiology and plant vitality."
        });
    }

    if (text.includes('neem cake') || text.includes('nematode') || text.includes('termite')) {
        responseText += "**Neem Cake Organic Manure** is double-action: it acts as a rich slow-release organic fertilizer and protects your crops' roots from underground pests, nematodes, and soil pathogens. ";
        recommendations.push({
            name: "Neem Cake Organic Manure 5kg",
            url: "/images/products/neem_cake.png",
            description: "Natural fertilizer and nematode protector in one."
        });
    }

    if (text.includes('seaweed') || text.includes('kelp') || text.includes('stimulant') || text.includes('stress')) {
        responseText += "**Liquid Seaweed Extract** is an outstanding organic bio-stimulant. It contains natural plant hormones that enhance seed germination, flower count, and protect crops from drought or thermal stress. ";
        recommendations.push({
            name: "Liquid Seaweed Extract 1L",
            url: "/images/products/liquid_seaweed.png",
            description: "Natural kelp bio-stimulant for stress tolerance and maximum yield."
        });
    }

    if (text.includes('humic') || text.includes('humus')) {
        responseText += "**Humic Acid** helps unlock bound nutrients in the soil, making them highly bio-available to roots. It also significantly enhances root elongation and soil structure. ";
        recommendations.push({
            name: "Liquid Humic Acid",
            url: "/images/products/humic_acid.png",
            description: "Concentrated organic bio-stimulant to boost nutrient uptake."
        });
    }

    if (text.includes('oil') || text.includes('neem oil') || text.includes('organic pest') || text.includes('natural pest')) {
        responseText += "**Neem Oil** is a fantastic organic, non-toxic bio-pesticide. It disrupts the life cycle of aphids, mites, whiteflies, and thrips without harming beneficial insects like bees when used correctly. ";
        recommendations.push({
            name: "Pure Neem Oil Insecticide",
            url: "/images/products/neem_oil.png",
            description: "100% cold-pressed organic neem oil spray for safe pest protection."
        });
    }

    if (text.includes('pest') || text.includes('bug') || text.includes('worm') || text.includes('insect') || text.includes('caterpillar') || text.includes('chemical pest')) {
        responseText += "For severe pest infestations, we recommend targeted chemical crop protection: **Chlorpyrifos** or **Cypermethrin** effectively control leaf-eating caterpillars, borers, and sucking pests. Use carefully according to instructions. ";
        recommendations.push({
            name: "CropShield Pesticide & Fungicide",
            url: "/images/products/pesticide_spray.png",
            description: "Powerful chemical insecticide to eliminate severe crop infestations."
        });
    }

    if (text.includes('weed') || text.includes('grass') || text.includes('herbicide')) {
        responseText += "To clear unwanted weeds and invasive grasses, apply **Glyphosate**. It is a highly effective, systemic, non-selective herbicide that eradicates weeds down to the root. ";
        recommendations.push({
            name: "Glyphosate Weed Control",
            url: "/images/products/pesticide_spray.png",
            description: "Systemic herbicide for complete eradication of weeds."
        });
    }

    if (text.includes('fungus') || text.includes('fungicide') || text.includes('blight') || text.includes('mildew') || text.includes('rot')) {
        responseText += "For fungal infections, blights, and leaf spot diseases, apply **Mancozeb** or our dedicated **Fungicide Spray**. It creates a protective layer on leaf surfaces to stop spore germination. ";
        recommendations.push({
            name: "Mancozeb Fungicide Spray",
            url: "/images/products/pesticide_spray.png",
            description: "Broad-spectrum contact fungicide for disease prevention."
        });
    }

    // Default response if no keywords matched
    if (responseText === "") {
        return {
            text: "Hello! I am your AI Soil & Fertilizer Advisor. 🌾\n\nI can help you select the perfect nutrients or crop protection for your farm or garden! Try asking me:\n\n* *'What fertilizer is best for green leafy growth?'*\n* *'How do I improve root development in my wheat crops?'*\n* *'How can I treat tomato pests organically?'*\n* *'What is Humic Acid used for?'*\n\nTell me about your crop, soil type, or symptoms, and I will recommend the exact products you need!",
            recommendations: []
        };
    } else {
        return {
            text: `### Expert Recommendation:\n\n${responseText}\n\nBelow are the matching products from our catalog that will solve this issue. You can click on them in our store for detailed instructions and application rates!`,
            recommendations
        };
    }
};

// @desc    Process AI Advice request
// @route   POST /api/ai/chat
// @access  Public
const getAIAdvice = async (req, res) => {
    const { message, history } = req.body;

    if (!message) {
        return res.status(400).json({ message: 'Please provide a message' });
    }

    // Check if live Gemini API key is configured
    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey && apiKey !== 'your_gemini_api_key_here') {
        try {
            console.log('Sending request to Google Gemini API...');
            
            // Format conversation history for Gemini
            const contents = [];
            
            // System instruction to guide Gemini's persona and knowledge
            const systemInstruction = 
                "You are the expert Agricultural & Fertilizer Advisor for the 'Agro Fertilizer Shop'. " +
                "You are friendly, scientific, and practical. " +
                "Your goal is to diagnose user gardening or farming problems and recommend exact products from our catalog. " +
                "OUR CATALOG PRODUCTS:\n" +
                "1. Urea 46% Nitrogen Fertilizer (for green leafy foliage/growth)\n" +
                "2. NPK 20-20-20 or 19:19:19 Water Soluble (balanced overall growth)\n" +
                "3. DAP (Diammonium Phosphate) (for deep root development and early plant growth)\n" +
                "4. Potash MOP Fertilizer (for fruit size, sweet taste, yield weight, and disease resistance)\n" +
                "5. Organic Compost Mix / Vermicompost (improve soil health and biology)\n" +
                "6. Neem Cake Organic Manure (fertilizer + nematocide protection)\n" +
                "7. Liquid Seaweed Extract (kelp bio-stimulant for stress tolerance and germination)\n" +
                "8. Liquid Humic Acid (enhance root nutrient uptake)\n" +
                "9. Pure Neem Oil Insecticide (organic pest control for thrips, mites, aphids)\n" +
                "10. CropShield Pesticide / Chlorpyrifos / Cypermethrin (chemical pest control)\n" +
                "11. Mancozeb / Fungicide Spray (fungal prevention, leaf spot, mildew, rust)\n" +
                "12. Glyphosate Weed Control (non-selective systemic herbicide)\n\n" +
                "Always recommend relevant products from this list when applicable. Suggest proper dilution or application rates if relevant. Keep responses structured and concise using Markdown.";

            // Add history
            if (history && Array.isArray(history)) {
                history.forEach(chat => {
                    contents.push({
                        role: chat.sender === 'user' ? 'user' : 'model',
                        parts: [{ text: chat.text }]
                    });
                });
            }

            // Add the new user message
            contents.push({
                role: 'user',
                parts: [{ text: message }]
            });

            // Make the REST API call to Gemini using native fetch
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);
            
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents,
                        systemInstruction: {
                            parts: [{ text: systemInstruction }]
                        }
                    }),
                    signal: controller.signal
                }
            );
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`Gemini API returned status ${response.status}`);
            }
            
            const data = await response.json();

            if (data && data.candidates && data.candidates[0].content) {
                const aiText = data.candidates[0].content.parts[0].text;
                
                // Parse AI response to generate recommendations list automatically
                const recommendations = [];
                const lowerText = aiText.toLowerCase();

                if (lowerText.includes('urea')) {
                    recommendations.push({ name: "Urea 46% Nitrogen Fertilizer", url: "/images/products/urea_fertilizer.png" });
                }
                if (lowerText.includes('npk')) {
                    recommendations.push({ name: "NPK 20-20-20 Water Soluble", url: "/images/products/npk_fertilizer.png" });
                }
                if (lowerText.includes('dap') || lowerText.includes('phosphate')) {
                    recommendations.push({ name: "DAP (Diammonium Phosphate)", url: "/images/products/dap_fertilizer.png" });
                }
                if (lowerText.includes('potash') || lowerText.includes('mop')) {
                    recommendations.push({ name: "Potash MOP Fertilizer", url: "/images/products/potash_fertilizer.png" });
                }
                if (lowerText.includes('compost') || lowerText.includes('vermicompost')) {
                    recommendations.push({ name: "Organic Compost Mix 50lb", url: "/images/products/organic_compost.png" });
                }
                if (lowerText.includes('neem cake')) {
                    recommendations.push({ name: "Neem Cake Organic Manure 5kg", url: "/images/products/neem_cake.png" });
                }
                if (lowerText.includes('seaweed')) {
                    recommendations.push({ name: "Liquid Seaweed Extract 1L", url: "/images/products/liquid_seaweed.png" });
                }
                if (lowerText.includes('humic')) {
                    recommendations.push({ name: "Liquid Humic Acid", url: "/images/products/humic_acid.png" });
                }
                if (lowerText.includes('neem oil')) {
                    recommendations.push({ name: "Pure Neem Oil Insecticide", url: "/images/products/neem_oil.png" });
                }
                if (lowerText.includes('pest') || lowerText.includes('pesticide') || lowerText.includes('chlorpyrifos') || lowerText.includes('cypermethrin')) {
                    recommendations.push({ name: "CropShield Pesticide & Fungicide", url: "/images/products/pesticide_spray.png" });
                }

                return res.json({
                    text: aiText,
                    recommendations: recommendations.slice(0, 3) // Return top 3 matched products
                });
            } else {
                throw new Error('Invalid response structure from Gemini API');
            }
        } catch (error) {
            console.error('Gemini API call failed, falling back to local advisor:', error.message);
            // Fallback gracefully on API errors
            const fallbackResult = handleFallbackAI(message);
            return res.json(fallbackResult);
        }
    } else {
        // Safe, out-of-the-box local expert rules engine
        console.log('Gemini API key not configured. Using local agricultural expert fallback...');
        const fallbackResult = handleFallbackAI(message);
        return res.json(fallbackResult);
    }
};

module.exports = { getAIAdvice };
