const User = require("../models/user");
const Product = require("../models/product");
const Cart = require("../models/cart");
const mongoose = require("mongoose");

const httpStatusCode = require("../utils/httpStatusCode");

class CartController {

    async addToCart(req, res) {
        try {
            const userId = req.user.id;
            const { productId, quantity } = req.body;

            if (!productId) {
                return res.status(httpStatusCode.BAD_REQUEST).json({
                    success: false,
                    message: "Product ID is required",
                });
            }

            const product = await Product.findById(productId);

            if (!product) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Product not found",
                });
            }

            const getCartDetails = async (userId) => {
                const cartData = await Cart.aggregate([
                    {
                        $match: {
                            userId: new mongoose.Types.ObjectId(userId),
                        },
                    },
                    {
                        $lookup: {
                            from: "products",
                            localField: "productId",
                            foreignField: "_id",
                            as: "product",
                        },
                    },
                    {
                        $unwind: "$product",
                    },
                    {
                        $lookup: {
                            from: "farmers",
                            localField: "product.farmerId",
                            foreignField: "_id",
                            as: "farmer",
                        },
                    },
                    {
                        $unwind: "$farmer",
                    },
                    {
                        $facet: {
                            items: [
                                {
                                    $project: {
                                        quantity: 1,
                                        productName: "$product.name",
                                        productPrice: "$product.price",
                                        productImage: "$product.image",
                                        farmerName: "$farmer.name",
                                        farmerEmail: "$farmer.email",
                                    },
                                },
                            ],
                            summary: [
                                {
                                    $group: {
                                        _id: null,
                                        totalAmount: {
                                            $sum: {
                                                $multiply: ["$quantity", "$product.price"],
                                            },
                                        },
                                    },
                                },
                            ],
                        },
                    },
                ]);

                return {
                    items: cartData[0]?.items || [],
                    totalAmount: cartData[0]?.summary[0]?.totalAmount || 0,
                };
            };

            const existingCart = await Cart.findOne({
                userId,
                productId,
            });

            if (existingCart) {
                existingCart.quantity += quantity || 1;

                await existingCart.save();

                const totalAmount = await getCartDetails(userId);

                const cartDetails = await getCartDetails(userId);

                return res.status(httpStatusCode.OK).json({
                    success: true,
                    message: "Cart updated successfully",
                    data: existingCart,
                    items: cartDetails.items,
                    totalAmount: cartDetails.totalAmount,
                });
            }

            const cart = await Cart.create({
                userId,
                productId,
                quantity: quantity || 1,
            });

            const cartDetails = await getCartDetails(userId);

            return res.status(httpStatusCode.CREATED).json({
                success: true,
                message: "Cart created successfully",
                data: cart,
                items: cartDetails.items,
                totalAmount: cartDetails.totalAmount,
            });
        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message,
            });
        }
    }

    async increaseQuantity(req, res) {
        try {

            const userId = req.user.id;
            const { productId } = req.body;

            const cartItem = await Cart.findOne({
                userId,
                productId
            });

            if (!cartItem) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Product not found in cart"
                });
            }

            cartItem.quantity += 1;
            await cartItem.save();

            const totalData = await Cart.aggregate([
                {
                    $match: {
                        userId: new mongoose.Types.ObjectId(userId)
                    }
                },
                {
                    $lookup: {
                        from: "products",
                        localField: "productId",
                        foreignField: "_id",
                        as: "product"
                    }
                },
                {
                    $unwind: "$product"
                },
                {
                    $group: {
                        _id: null,
                        totalAmount: {
                            $sum: {
                                $multiply: [
                                    "$quantity",
                                    "$product.price"
                                ]
                            }
                        }
                    }
                }
            ]);

            const totalAmount = totalData[0]?.totalAmount || 0;

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Quantity increased successfully",
                data: cartItem,
                totalAmount
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    }

    async decreaseQuantity(req, res) {
    try {

        const userId = req.user.id;
        const { productId } = req.body;

        if (!productId) {
            return res.status(httpStatusCode.BAD_REQUEST).json({
                success: false,
                message: "Product ID is required"
            });
        }

        const cartItem = await Cart.findOne({
            userId,
            productId
        });

        if (!cartItem) {
            return res.status(httpStatusCode.NOT_FOUND).json({
                success: false,
                message: "Product not found in cart"
            });
        }

        if (cartItem.quantity > 1) {
            cartItem.quantity -= 1;
            await cartItem.save();
        } else {
            await cartItem.save();
        }

        const cartData = await Cart.aggregate([
            {
                $match: {
                    userId: new mongoose.Types.ObjectId(userId)
                }
            },
            {
                $lookup: {
                    from: "products",
                    localField: "productId",
                    foreignField: "_id",
                    as: "product"
                }
            },
            {
                $unwind: "$product"
            },
            {
                $lookup: {
                    from: "farmers",
                    localField: "product.farmerId",
                    foreignField: "_id",
                    as: "farmer"
                }
            },
            {
                $unwind: {
                    path: "$farmer",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $facet: {
                    items: [
                        {
                            $project: {
                                _id: 1,
                                quantity: 1,
                                productId: "$product._id",
                                productName: "$product.name",
                                productPrice: "$product.price",
                                productImage: "$product.image",
                                farmerName: "$farmer.name",
                                farmerEmail: "$farmer.email",
                                itemTotal: {
                                    $multiply: [
                                        "$quantity",
                                        "$product.price"
                                    ]
                                }
                            }
                        }
                    ],
                    summary: [
                        {
                            $group: {
                                _id: null,
                                totalAmount: {
                                    $sum: {
                                        $multiply: [
                                            "$quantity",
                                            "$product.price"
                                        ]
                                    }
                                }
                            }
                        }
                    ]
                }
            }
        ]);

        const items = cartData[0]?.items || [];
        const totalAmount =
            cartData[0]?.summary[0]?.totalAmount || 0;

        return res.status(httpStatusCode.OK).json({
            success: true,
            message: "Quantity decreased successfully",
            items,
            totalAmount
        });

    } catch (error) {
        return res.status(httpStatusCode.SERVER_ERROR).json({
            success: false,
            message: error.message
        });
    }
    }

    async removeFromCart(req, res) {
        try {

            const userId = req.user.id;
            const { id } = req.params.id;

            const cartItem = await Cart.findOneAndDelete({
                userId,
                id,
            });      
            
            if (!cartItem) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Product not found in cart",
                });
            }

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Product removed successfully",
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message,
            });
        }
    }
}

module.exports = new CartController();
