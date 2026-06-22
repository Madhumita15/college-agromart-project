const express = require('express');
const cartController = require('../controller/cart.controller');

const authChek = require('../middleware/authCheck');
const roleCheck = require("../middleware/roleCheck");

const router = express.Router();


/**
 * @swagger
 * /api/cart/add:
 *   post:
 *     summary: Add product to cart
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *             properties:
 *               productId:
 *                 type: string               
 *               quantity:
 *                 type: number                 
 *     responses:
 *       200:
 *         description: Product added to cart successfully
 *       400:
 *         description: Product ID is required
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal Server Error
 */
router.post('/add', authChek, roleCheck('user'), cartController.addToCart);

/**
 * @swagger
 * /api/cart/increase:
 *   patch:
 *     summary: Increase product quantity in cart
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *             properties:
 *               productId:
 *                 type: string              
 *     responses:
 *       200:
 *         description: Quantity increased successfully       
 *       400:
 *         description: Product ID is required
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product not found in cart
 *       500:
 *         description: Internal server error
 */
router.patch('/increase', authChek, roleCheck('user'), cartController.increaseQuantity);

/**
 * @swagger
 * /api/cart/decrease:
 *   patch:
 *     summary: Increase product quantity in cart
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *             properties:
 *               productId:
 *                 type: string               
 *     responses:
 *       200:
 *         description: Quantity decreased successfully
 *       400:
 *         description: Product ID is required
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product not found in cart
 *       500:
 *         description: Internal Server Error
 */
router.patch('/decrease', authChek, roleCheck('user'), cartController.decreaseQuantity);

/**
 * @swagger
 * /api/cart/remove/{id}:
 *   delete:
 *     summary: Remove product from cart
 *     tags:
 *       - Cart
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: product id
 *         required: true
 *         schema:
 *           type: string        
 *     responses:
 *       200:
 *         description: Product removed successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Product not found in cart
 *       500:
 *         description: Internal server error
 */
router.delete('/remove/:id', authChek, roleCheck('user'), cartController.removeFromCart);




module.exports = router;