const express = require('express');
const wishlistController = require('../controller/wishlist.controller');
const authChek = require('../middleware/authCheck');
const roleCheck = require("../middleware/roleCheck");


const router = express.Router();



/**
 * @swagger
 * /api/wishlist/add:
 *   post:
 *     summary: Add product to wishlist
 *     tags: [Wishlist]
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
 *         description: Added to wishlist
 *       400:
 *         description: Bad request 
 *       500:
 *         description: Server error
 */
router.post("/add", authChek, roleCheck('user'), wishlistController.addToWishlist);

/**
 * @swagger
 * /api/wishlist/get:
 *   get:
 *     summary: Get user wishlist
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Wishlist fetched successfully
 *       404:
 *         description: Wishlist is empty
 *       500:
 *         description: Server error
 */
router.get("/get", authChek, roleCheck('user'), wishlistController.getWishlist);

/**
 * @swagger
 * /api/wishlist/clear:
 *   delete:
 *     summary: Clear wishlist
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Wishlist cleared successfully
 *       500:
 *         description: Server error
 */
router.delete("/clear", authChek, roleCheck('user'), wishlistController.clearWishlist);

/**
 * @swagger
 * /api/wishlist/{productId}:
 *   delete:
 *     summary: Remove product from wishlist
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: productId
 *         in: path
 *         required: true
 *         description: Product ID to remove
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Removed from wishlist
 *       404:
 *         description: Wishlist not found
 *       500:
 *         description: Server error
 */
router.delete("/:productId", authChek, roleCheck('user'), wishlistController.removeFromWishlist);




module.exports = router;