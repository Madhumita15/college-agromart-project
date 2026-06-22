const express = require('express');
const productController = require('../controller/product.controller');
const projectImage = require('../utils/cloudinary');
const authChek = require('../middleware/authCheck');
const roleCheck = require("../middleware/roleCheck");
const { createProduct, updateProduct } = require('../utils/productValidation');
const validate = require('../middleware/joiValidate');
const attachImage = require('../middleware/attachImage');
const validOwner = require('../middleware/validOwner');



const router = express.Router();



/**
 * @swagger
 * /api/products/create:
 *   post:
 *     summary: Create Product (Farmer Only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *               - price
 *               - categoryId
 *               - image
 *             properties:
 *               name:
 *                 type: string                 
 *               description:
 *                 type: string          
 *               price:
 *                 type: number
 *               categoryId:
 *                 type: string
 *                 description: Category ObjectId
 *               image:
 *                 type: string
 *                 format: binary
 *               inStock:
 *                 type: boolean
 *                 default: true
 *               averageRating:
 *                 type: number
 *                 default: 0
 *               totalReviews:
 *                 type: number
 *                 default: 0
 *     responses:
 *       201:
 *         description: Product created successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Only farmers can create products
 *       500:
 *         description: Internal Server Error
 */
router.post("/create", authChek, roleCheck('farmer'), validate(createProduct), projectImage.single("image"), productController.createProduct);

/**
 * @swagger
 * /api/products/:
 *   get:
 *     summary: Get products with pagination
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Products fetched successfully
 *       500:
 *         description: Internal Server Error
 */
router.get("/", productController.readAllProducts);

/**
 * @swagger
 * /api/products/vegetable:
 *   get:
 *     summary: Get vegetable products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Products fetched successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal Server Error
 */
router.get('/vegetable', productController.vegetableProduct);

/**
 * @swagger
 * /api/products/rice:
 *   get:
 *     summary: Get rice products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Products fetched successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal Server Error
 */
router.get('/rice', productController.riceProduct);

/**
 * @swagger
 * /api/products/crops:
 *   get:
 *     summary: Get crops products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Products fetched successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal Server Error
 */
router.get('/crops', productController.cropsProduct);

/**
 * @swagger
 * /api/products/nuts:
 *   get:
 *     summary: Get nuts products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Products fetched successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal Server Error
 */
router.get('/nuts', productController.nutsProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get single product
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product fetched successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal Server Error
 */
router.get('/:id', productController.readSingleProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Update product (Farmer Only)
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               categoryId:
 *                 type: string
 *               inStock:
 *                 type: boolean
 *                 default: true
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Only farmer can update product
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal Server Error
 */
router.put("/:id", authChek, roleCheck('farmer'), validOwner, validate(updateProduct), projectImage.single("image"), attachImage, productController.updateProduct);

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Delete product
 *     tags: [Products]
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
 *         description: Product deleted successfully
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal Server Error
 */
router.delete('/:id', authChek, roleCheck('farmer'), validOwner, productController.deleteProduct);




module.exports = router;