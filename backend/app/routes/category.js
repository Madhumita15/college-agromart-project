const express = require('express');
const categoryController = require('../controller/category.controller');

const authChek = require('../middleware/authCheck');
const roleCheck = require("../middleware/roleCheck");


const router = express.Router();


/**
 * @swagger
 * /api/category/create:
 *   post:
 *     summary: Create Category
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: category name
 *     responses:
 *       201:
 *         description: Category created successfully
 *       400:
 *         description: Bad Request
 *       500:
 *         description: Internal Server Error
 */
router.post("/create", authChek, roleCheck('farmer'), categoryController.createCategory);

/**
 * @swagger
 * /api/category/:
 *   get:
 *     summary: Get Category
 *     tags: [Category]
 *     responses:
 *       200:
 *         description: Category fetched successfully
 *       400:
 *         description: Category fetched successfully
 *       500:
 *         description: Internal Server Error
 */
router.get("/", categoryController.readAllCategory);

/**
 * @swagger
 * /api/category/{id}:
 *   get:
 *     summary: Get single category
 *     tags: [Category]
 *     parameters:
 *       - in: path
 *         name: category id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Category fetched successfully
 *       404:
 *         description: Category not found
 *       500:
 *         description: Internal Server Error
 */
router.get('/:id', categoryController.readSingleCategory);

/**
 * @swagger
 * /api/category/{id}:
 *   put:
 *     summary: Update category
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Category ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Vegetables
 *     responses:
 *       200:
 *         description: Category updated successfully
 *       400:
 *         description: Category already exist
 *       404:
 *         description: Category not found
 *       500:
 *         description: Internal Server Error
 */
router.put("/:id", authChek, roleCheck('farmer'), categoryController.updateCategory);



/**
 * @swagger
 * /api/category/{id}:
 *   delete:
 *     summary: Delete Category
 *     tags: [Category]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Category deleted successfully
 *       404:
 *         description: Category not found
 *       500:
 *         description: Internal Server Error
 */
router.delete('/:id', authChek, roleCheck('farmer'), categoryController.deleteCategory);


module.exports = router;