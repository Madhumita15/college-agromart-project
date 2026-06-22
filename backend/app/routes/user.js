const express = require('express');
const projectImage = require('../utils/cloudinary');
const userController = require('../controller/user.controller');
const authChek = require('../middleware/authCheck');
const roleCheck = require("../middleware/roleCheck");

const { userregisterSchema, loginSchema, farmerSchema } = require('../utils/userValidate');
const validate = require('../middleware/joiValidate');
const attachImage = require('../middleware/attachImage');


const router = express.Router();


/**
 * @swagger
 * /api/users/register:
 *   post:
 *     summary: user register
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               phone:
 *                 type: string
 *               image:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: User created successfully
 *       400:
 *         description: BAD_REQUEST
 *       500:
 *         description: Internal Server Error
 */
router.post("/register", validate(userregisterSchema), projectImage.single("image"), userController.userregister);

/**
 * @swagger
 * /api/users/farmerregister:
 *   post:
 *     summary: Register as Farmer 
 *     tags: [Farmer]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:                       
 *               - address
 *               - nidNumber
 *               - paymentMethod
 *             properties:                
 *               address:
 *                 type: string                 
 *               nidNumber:
 *                 type: string                
 *               paymentMethod:
 *                 type: string
 *                 enum:
 *                   - Cash
 *                   - UPI
 *                 example: UPI
 *     responses:
 *       201:
 *         description: Farmer registration request sent successfully
 *       400:
 *         description: Bad Request
 *       409:
 *         description: User already exists
 *       500:
 *         description: Internal Server Error
 */
router.post("/farmerregister", authChek, roleCheck('user'), projectImage.single("image"), validate(farmerSchema), userController.farmerregister);

/**
 * @swagger
 * /api/users/pendingfarmer:
 *   get:
 *     summary: Get all pending farmer requests
 *     tags: [Farmer]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of pending farmer requests fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied. Admin only
 *       404:
 *         description: No pending farmer requests found
 *       500:
 *         description: Internal Server Error
 */
router.get("/pendingfarmer", authChek, roleCheck('admin'), userController.getfarmerrequest);

/**
 * @swagger
 * /api/users/farmerapprove/{id}:
 *   patch:
 *     summary: Approve a farmer request
 *     tags: [Farmer]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Farmer User ID
 *     responses:
 *       200:
 *         description: Farmer approved successfully
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal Server Error
 */
router.patch("/farmerapprove/:id", authChek, roleCheck('admin'), userController.farmerapprove);

/**
 * @swagger
 * /api/users/farmerreject/{id}:
 *   patch:
 *     summary: Reject a farmer request
 *     tags: [Farmer]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Farmer User ID
 *     responses:
 *       200:
 *         description: Farmer approved successfully
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal Server Error
 */
router.patch("/farmerreject/:id", authChek, roleCheck('admin'), userController.farmerreject);

/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: user login
 *     tags: [User]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: User logged successfully
 *       400:
 *         description: All fields required
 *       401:
 *         description: Invalid Credentials
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal Server Error
 */
router.post("/login", validate(loginSchema), userController.login);

/**
 * @swagger
 * /api/users/get:
 *   get:
 *     summary: Get all Users(admin only)
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User fetched successfully
 *       404:
 *         description: User not found
 *       500:
 *         description: Internal Server Error
 */
router.get('/get', authChek, roleCheck('admin'), userController.getUsers);

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get single Users
 *     tags: [User]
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
router.get('/:id', userController.getUserById);

/**
 * @swagger
 * /api/users/logout:
 *   post:
 *     summary: Logout User
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logged out successfully
 *       500:
 *         description: Internal Server Error
 */
router.post("/logout", authChek, roleCheck('farmer', 'user', 'admin'), userController.logout);



module.exports = router;