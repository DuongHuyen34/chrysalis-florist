const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String },
}, { timestamps: true });

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, default: 0 },
    stock: { type: Number, default: 0 },
    imageUrl: { type: String, required: true },

    images: [
        { type: String } 
    ],
    
    shortDescription: { type: String },
    description: { type: String, required: true },

    plantingInstructions: { type: String },
    careInstructions: { type: String },

    specifications: {
        plantHeight: { type: String },
        potSize: { type: String },
        plantAge: { type: String },
        condition: { type: String },
        environment: { type: String }
    },

    isFeatured: { type: Boolean, default: false },
    isBestSeller: { type: Boolean, default: false },
    category: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Category', 
        required: true 
    },

    relatedProducts: [
        { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Product' 
        }
    ],

    model3dUrl: { type: String },
    qrCodeUrl: { type: String },
    reviews: [reviewSchema],
    averageRating: { 
        type: Number, 
        required: true, 
        default: 0 
    },
    numOfReviews: { 
        type: Number, 
        required: true, 
        default: 0 
    },
    
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);