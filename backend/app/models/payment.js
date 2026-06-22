const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const PaymentSchema = new Schema({
    order: {
        type: Schema.Types.ObjectId,
        ref: "order"
    },

    user: {
        type: Schema.Types.ObjectId,
        ref: "user"
    },

    amount: Number,

    paymentMethod: {
        type: String,
        enum: [ "Razorpay", "Stripe", "PayPal", "COD" ]
    },

    transactionId: String,

    paymentStatus: {
        type: String,
        enum: [ "pending", "success", "failed" ]
    }
},
{
    timestamps: true,
    versionKey: false
});


const PaymentModel = mongoose.model('payment', PaymentSchema);

module.exports = PaymentModel;