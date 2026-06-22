const mongoose = require('mongoose')
const Schema = mongoose.Schema;

const ProductSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            trim: true,
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        categoryId: {
            type: Schema.Types.ObjectId,
            ref: "category",
            required: true
        },

        inStock: {
            type: Boolean,
            default: true,
           
        },

        image: {
            type: String,
            required: true,
        },

        cloudinaryId: {
            type: String,
        },

        farmerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "farmer",
            required: true,
        },

        averageRating: {
            type: Number,
            default: 0,
        },

        totalReviews: {
            type: Number,
            default: 0,
        },

        isDelete: {
            type: Boolean,
            default: false,
        },

        createdAt: {
            type: Date,
            default: Date.now
        }
        
    },
    {
        timestamps: true,
        versionKey: false
    }
);


const ProductModel = mongoose.model('product', ProductSchema);

module.exports = ProductModel;