const Wishlist = require("../models/wishlist");
const Product = require("../models/product");
const User = require("../models/user");
const httpStatusCode = require("../utils/httpStatusCode");


class WishlistController {

    async addToWishlist(req, res) {
        try {
            const userId = req.user.id;
            const { productId } = req.body;

            if (!productId) {
                return res.status(httpStatusCode.BAD_REQUEST).json({
                    success: false,
                    message: "Product ID is required"
                });
            }

            let wishlist = await Wishlist.findOne({ userId: userId });

            if (!wishlist) {
                wishlist = await Wishlist.create({
                    userId: userId,
                    products: [productId]
                });
            } else {

                if (wishlist.products.includes(productId)) {
                    return res.status(httpStatusCode.BAD_REQUEST).json({
                        success: false,
                        message: "Product already in wishlist"
                    });
                }

                wishlist.products.push(productId);
                await wishlist.save();
            }

            const userDetails = await User.findById(userId);
            const productDetails = await User.findById(productId);

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Added to wishlist",
                data: wishlist,
                userDetails: userDetails,
                productDetails: productDetails

            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    }

    async getWishlist(req, res) {
        try {
            const userId = req.user.id;

            const wishlist = await Wishlist.findOne({ userId: userId });

            if (!wishlist || wishlist.products.length === 0) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Wishlist is empty"
                });
            }

            const userDetails = await User.findById(userId);
            const productDetails = await Product.find({
                _id: { $in: wishlist.products }
            });

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Wishlist fetched successfully",
                data: wishlist,
                userDetails: userDetails,
                productDetails: productDetails
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    }

    async clearWishlist(req, res) {
        try {
            const userId = req.user.id;

            const wishlist = await Wishlist.findOneAndUpdate(
                { userId: userId },
                { products: [] },
                { new: true }
            );

            const userDetails = await User.findById(userId);

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Wishlist cleared",
                data: wishlist,
                userDetails: userDetails,
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    }

    async removeFromWishlist(req, res) {
        try {
            const userId = req.user.id;
            const { productId } = req.params;

            const wishlist = await Wishlist.findOne({ userId: userId });

            if (!wishlist) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Wishlist not found"
                });
            }

            wishlist.products = wishlist.products.filter((id) => {
                console.log(id);
            return id.toString() !== productId.toString();
        });

            await wishlist.save();

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Removed from wishlist",
                data: wishlist,
                userDetails: req.user
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new WishlistController();