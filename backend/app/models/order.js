const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const OrderSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "user"
    },

    products: [{
        product: {
            type: Schema.Types.ObjectId,
            ref: "product"
        },

        quantity: Number,

        price: Number
    }],

    totalAmount: Number,

    status: {
        type: String,
        enum: [ "pending", "processing", "shipped", "delivered", "cancelled" ],
        default: "pending"
    },

    paymentStatus: {
        type: String,
        enum: [ "pending", "paid", "failed" ],
        default: "pending"
    },

    shippingAddress: String
},
{
    timestamps: true,
    versionKey: false
});

const OrderModel = mongoose.model('order', OrderSchema);

module.exports = OrderModel;