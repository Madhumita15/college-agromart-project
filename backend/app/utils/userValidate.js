const Joi = require("joi");


const userregisterSchema = Joi.object({

    name: Joi.string()
        .min(2)
        .max(50)
        .trim()
        .required()
        .messages({
            "string.empty": "Name is required",
            "string.min": "Name must be at least 2 characters",
            "string.max": "Name must be at most 50 characters"
        }),

    email: Joi.string()
        .email()
        .lowercase()
        .required()
        .messages({
            "string.email": "Invalid email format",
            "any.required": "Email is required"
        }),

    password: Joi.string()
        .min(6)
        .max(20)
        .required()
        .messages({
            "string.min": "Password must be at least 6 characters",
            "string.max": "Password must be at most 20 characters"
        }),

    phone: Joi.string()
        .pattern(/^[0-9]{10}$/)
        .required()
        .messages({
            "string.pattern.base": "Phone must be 10 digits",
            "any.required": "Phone is required"
        }),

    image: Joi.string().allow("").optional(),

    role: Joi.string()
        .valid("user", "farmer", "admin")
        .default("user")
        .optional()
});



const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
});



// const farmerSchema = Joi.object({
//     name: Joi.string()
//         .min(2)
//         .max(50)
//         .trim()
//         .required()
//         .messages({
//             "string.empty": "Name is required"
//         }),

//     email: Joi.string()
//         .email()
//         .lowercase()
//         .required()
//         .messages({
//             "string.email": "Invalid email format",
//             "any.required": "Email is required"
//         }),

//     password: Joi.string()
//         .min(6)
//         .max(20)
//         .required()
//         .messages({
//             "string.min": "Password must be at least 6 characters",
//             "string.max": "Password must be at most 20 characters"
//         }),

//     phone: Joi.string()
//         .pattern(/^[0-9]{10}$/)
//         .required()
//         .messages({
//             "string.pattern.base": "Phone must be 10 digits"
//         }),

//     image: Joi.string().allow("").optional(),

//     role: Joi.string()
//         .valid("user", "farmer", "admin")
//         .default("user"),

//     status: Joi.string()
//         .valid("pending", "approved", "rejected")
//         .default("pending"),

//     address: Joi.string()
//         .min(5)
//         .max(200)
//         .required()
//         .messages({
//             "string.empty": "Address is required"
//         }),

//     nidNumber: Joi.string()
//         .min(6)
//         .max(20)
//         .required()
//         .messages({
//             "string.empty": "NID number is required"
//         }),

//     paymentMethod: Joi.string()
//         .valid("Cash", "UPI")
//         .required()
//         .messages({
//             "any.only": "Payment method must be Cash or UPI"
//         })
// });


const farmerSchema = Joi.object({

    role: Joi.string()
        .valid("user", "farmer", "admin")
        .default("user"),
        
    address: Joi.string()
        .min(5)
        .max(200)
        .required()
        .messages({
            "string.empty": "Address is required"
        }),

    nidNumber: Joi.string()
        .min(6)
        .max(20)
        .required()
        .messages({
            "string.empty": "NID number is required"
        }),

    paymentMethod: Joi.string()
        .valid("Cash", "UPI")
        .required()
        .messages({
            "any.only": "Payment method must be Cash or UPI"
        })
});



module.exports = { userregisterSchema, loginSchema, farmerSchema };