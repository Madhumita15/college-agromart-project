const Review = require("../models/Review");
const Product = require("../models/product");
const User = require("../models/user");
const httpStatusCode = require("../utils/httpStatusCode");
const mongoose = require("mongoose");


class ReviewController {

    async createReview(req, res) {
        try {
            const userId = req.user.id;
            const { productId, rating, review } = req.body;

            const product = await Product.findById(productId);
            if (!product) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Product not found"
                });
            }


            if (rating < 1 || rating > 5) {
                return res.status(httpStatusCode.BAD_REQUEST).json({
                    success: false,
                    message: "Rating must be between 1 and 5"
                });
            }


            const alreadyReviewed = await Review.findOne({
                user: userId,
                product: productId
            });

            if (alreadyReviewed) {
                return res.status(httpStatusCode.BAD_REQUEST).json({
                    success: false,
                    message: "You already reviewed this product"
                });
            }


            const newReview = await Review.create({
                userId: userId,
                productId: productId,
                rating,
                review
            });


            const stats = await Review.aggregate([
                { $match: { product: product._id } },
                {
                    $group: {
                        _id: "$product",
                        totalReviews: { $sum: 1 },
                        reviews: {
                            $push: "$review"
                        }
                    }
                }
            ]);

            if (stats.length > 0) {
                await Product.findByIdAndUpdate(productId, {
                    totalReviews: stats[0].totalReviews,
                    averageRating: stats[0].avgRating
                });
            }

            return res.status(httpStatusCode.CREATED).json({
                success: true,
                message: "Review created successfully",
                data: newReview,
                userDetails: req.user,
                product: product
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    };

    async getProductReviews(req, res) {
        try {
            const { productId } = req.params;

            const reviews = await Review.aggregate([
                {
                    $match: {
                        productId: new mongoose.Types.ObjectId(productId)
                    }
                },
                {
                    $sort: { rating: -1 }
                },
                {
                    $lookup: {
                        from: "users",
                        localField: "userId",
                        foreignField: "_id",
                        as: "user"
                    }
                },
                { $unwind: "$user" },

                {
                    $lookup: {
                        from: "products",
                        localField: "productId",
                        foreignField: "_id",
                        as: "product"
                    }
                },
                { $unwind: "$product" },

                {
                    $project: {
                        rating: 1,
                        review: 1,
                        createdAt: 1,
                        user: { name: 1, email: 1 },
                        product: { name: 1, price: 1 }
                    }
                }
                
            ]);

            if (reviews.length === 0) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "No review exist",

                });
            }

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "review gets successfully",
                data: reviews
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    };

    async deleteReview(req, res) {
        try {
            const userId = req.user.id;
            const { reviewId } = req.params;

            const review = await Review.findById(reviewId);

            if (!review) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Review not found"
                });
            }

            if (review.userId.toString() !== userId) {
                return res.status(httpStatusCode.UNAUTHORIZED).json({
                    success: false,
                    message: "Not authorized"
                });
            }

            await Review.findByIdAndDelete(reviewId);

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Review deleted successfully"
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    };
}

module.exports = new ReviewController();