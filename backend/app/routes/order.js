const express = require('express');
const orderController = require('../controller/order.controller');

const authChek = require('../middleware/authCheck');
const roleCheck = require("../middleware/roleCheck");

const router = express.Router();


/**
 * @swagger
 * /api/order/create:
 *   post:
 *     summary: Create a new order from cart
 *     tags:
 *       - Order
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - shippingAddress
 *             properties:
 *               shippingAddress:
 *                 type: string
 *                 example: "123, MG Road, Kolkata"
 *     responses:
 *       201:
 *         description: Order placed successfully
 *       400:
 *         description: Shipping address required
 *       404:
 *         description: Cart is empty
 *       500:
 *         description: Server error
 */
router.post('/create', authChek, roleCheck('user'), orderController.createOrder);

/**
 * @swagger
 * /api/order/get:
 *   get:
 *     summary: Get all orders of logged-in user
 *     tags:
 *       - Order
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Orders fetched successfully
 *       500:
 *         description: Server error
 */
router.get('/get', authChek, roleCheck('user'), orderController.getOrders);

/**
 * @swagger
 * /api/order/{id}/status:
 *   patch:
 *     summary: Update order status and payment status
 *     tags:
 *       - Order
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Order ID
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, processing, shipped, delivered, cancelled]
 *                 example: shipped
 *               paymentStatus:
 *                 type: string
 *                 enum: [pending, paid, failed]
 *                 example: paid
 *     responses:
 *       200:
 *         description: Order updated successfully
 *       404:
 *         description: Order not found
 *       500:
 *         description: Server error
 */
router.patch('/:id/status', authChek, roleCheck('user', 'admin'), orderController.updateOrderStatus);

/**
 * @swagger
 * /api/order/{id}/cancel:
 *   patch:
 *     summary: Cancel an order
 *     tags:
 *       - Order
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Order ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order cancelled successfully
 *       404:
 *         description: Order not found
 *       500:
 *         description: Server error
 */
router.patch('/:id/cancel', authChek, roleCheck('user', 'admin'), orderController.cancelOrder);


module.exports = router;