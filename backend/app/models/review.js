const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const ReviewSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "user"
    },

    productId: {
        type: Schema.Types.ObjectId,
        ref: "product"
    },

    rating: {
        type: Number,
        min: 1,
        max: 5
    },

    review: String
},
{
    timestamps: true,
    versionKey: false
});

const ReviewModel = mongoose.model('review', ReviewSchema);

module.exports = ReviewModel

