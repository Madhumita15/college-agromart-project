const Joi = require("joi");

// Create Product

const createProduct = Joi.object({
    name: Joi.string().trim().required(),

    description: Joi.string().trim().allow("").optional(),

    price: Joi.number().min(0).required(),

    categoryId: Joi.string().required(),   // ObjectId as string

    inStock: Joi.boolean().optional(),

    image: Joi.string().required(),

    cloudinaryId: Joi.string().optional(),

    farmerId: Joi.string().optional(),

    averageRating: Joi.number().min(1).max(5).optional(),

    totalReviews: Joi.number().min(1).max(5).optional(),
});

// Update Product

const updateProduct = Joi.object({
    name: Joi.string().trim().optional(),

    description: Joi.string().trim().allow("").optional(),

    price: Joi.number().min(0).optional(),

    categoryId: Joi.string().required(), 
    
    inStock: Joi.boolean().optional(),

    image: Joi.string().optional(),

    cloudinaryId: Joi.string().optional(),

    farmerId: Joi.string().optional(),

    averageRating: Joi.number().optional(),

    totalReviews: Joi.number().optional(),

    isDelete: Joi.boolean().optional()
});

module.exports = {
    createProduct,
    updateProduct
};