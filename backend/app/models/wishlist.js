const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const WishlistSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    products: [{
        type: Schema.Types.ObjectId,
        ref: "product"
    }]
},
{
    timestamps: true,
    versionKey: false
});


const WishlistModel = mongoose.model('wishlist', WishlistSchema);

module.exports = WishlistModel;