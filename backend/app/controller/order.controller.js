const Order = require("../models/order");
const Cart = require("../models/cart");
const Product = require("../models/product");
const User = require("../models/user");
const httpStatusCode = require("../utils/httpStatusCode");


class OrderController {

    async createOrder(req, res) {
        try {
            const userId = req.user.id;
            const { shippingAddress } = req.body;

            if (!shippingAddress) {
                return res.status(httpStatusCode.BAD_REQUEST).json({
                    success: false,
                    message: "Shipping address is required"
                });
            }

            const cartItems = await Cart.find({ userId });
            const userDetails = await User.findById(userId);

            if (!cartItems.length) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Cart is empty"
                });
            }

            let totalAmount = 0;

            const orderProducts = await Promise.all(
                cartItems.map(async (item) => {

                    const product = await Product.findById(item.productId);

                    if (!product) {
                        throw new Error("Product not found");
                    }

                    const price = product.price;

                    totalAmount += price * item.quantity;

                    return {
                        product: item.productId,
                        quantity: item.quantity,
                        product: product
                    };
                })
            );
            const order = await Order.create({
                userId: userId,
                products: orderProducts,
                totalAmount,
                shippingAddress,
                status: "pending",
                paymentStatus: "pending"
            });

            await Cart.findOneAndDelete({ userId });

            return res.status(httpStatusCode.CREATED).json({
                success: true,
                message: "Order placed successfully",
                data: order,
                userDetails: userDetails
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    }

    async getOrders(req, res) {
        try {
            const userId = req.user.id;

            const orders = await Order.find({ userId: userId }).sort({ createdAt: -1 });

            const userDetails = await User.findById(userId);

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Orders fetched successfully",
                data: orders,
                userDetails: userDetails
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    }

    async updateOrderStatus(req, res) {
        try {
            
            const { id } = req.params;
            const { status, paymentStatus } = req.body;

            const order = await Order.findByIdAndUpdate(
                id,
                { status, paymentStatus },
                { new: true }
            );

            if (!order) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Order not found"
                });
            }

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Order updated successfully",
                data: order
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message
            });
        }
    }

    async cancelOrder(req, res) {
        try {
            const { id } = req.params;

            const order = await Order.findByIdAndUpdate(
                id,
                { status: "cancelled" },
                { new: true }
            );

            if (!order) {
                return res.status(404).json({
                    success: false,
                    message: "Order not found"
                });
            }

            if (order.status === "delivered") {
                return res.status(400).json({
                    success: false,
                    message: "Delivered orders cannot be cancelled"
                });
            }
            return res.status(200).json({
                success: true,
                message: "Order cancelled successfully",
                data: order
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}

module.exports = new OrderController();