const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const CartSchema = new Schema({
    
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true
    },

    quantity: {
        type: Number,
        default: 1
    }
},
{
    timestamps: true,
    versionKey: false
});


const CartModel = mongoose.model('cart', CartSchema);

module.exports = CartModel;