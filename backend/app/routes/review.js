const express = require('express');
const reviewController = require('../controller/review.controller');

const authChek = require('../middleware/authCheck');
const roleCheck = require("../middleware/roleCheck");

const router = express.Router();



/**
 * @swagger
 * /api/review/create:
 *   post:
 *     summary: Create a product review
 *     description: User can add rating and review for a product (only once per product)
 *     tags: [Reviews]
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
 *               - rating
 *             properties:
 *               productId:
 *                 type: string
 *               rating:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 5
 *               review:
 *                 type: string
 *     responses:
 *       201:
 *         description: Review created successfully
 *       400:
 *         description: Bad request
 *       404:
 *         description: Product not found
 *       500:
 *         description: Server error
 */
router.post('/create', authChek, roleCheck('user'), reviewController.createReview);

 /**
  * @swagger
  * /api/review/{productId}:
  *   get:
  *     summary: Get all reviews for a product
  *     description: Fetch all reviews of a specific product 
  *     tags: [Reviews]
  *     parameters:
  *       - in: path
  *         name: productId
  *         required: true
  *         description: Product ID 
  *         schema:
  *           type: string
  *     responses:
  *       200:
  *         description: Reviews fetched successfully
  *       404:
  *         description: No reviews found
  *       500:
  *         description: Server error
  */
router.get("/:productId", reviewController.getProductReviews);

 /**
  * @swagger
  * /api/review/{reviewId}:
  *   delete:
  *     summary: Delete a review
  *     description: Delete a review only by the user who created it
  *     tags: [Reviews]
  *     security:
  *       - bearerAuth: []
  *     parameters:
  *       - in: path
  *         name: reviewId
  *         required: true
  *         description: Review ID to remove
  *         schema:
  *           type: string
  *     responses:
  *       200:
  *         description: Review deleted successfully
  *       403:
  *         description: Not authorized to delete this review
  *       404:
  *         description: Review not found
  *       500:
  *         description: Server error
  */
router.delete("/:reviewId", authChek, roleCheck('user'), reviewController.deleteReview);



module.exports = router;