const express = require('express');
const dashboardController = require('../controller/dashboard.controller');
const authChek = require('../middleware/authCheck');
const roleCheck = require("../middleware/roleCheck");


const router = express.Router();


/**
 * @swagger
 * /api/dashboard/farmer:
 *   get:
 *     summary: Farmer Dashboard
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard fetched successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal Server Error
 */
router.get("/farmer", authChek, roleCheck('farmer'), dashboardController.farmerDashboard);

/**
 * @swagger
 * /api/dashboard/admin:
 *   get:
 *     summary: Admin Dashboard
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin dashboard fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access only
 *       500:
 *         description: Internal Server Error
 */
router.get("/admin", authChek, roleCheck("admin"), dashboardController.adminDashboard);

/**
 * @swagger
 * /api/dashboard/user:
 *   get:
 *     summary: User Dashboard
 *     tags: [Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard fetched successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal Server Error
 */
router.get("/user", authChek, roleCheck('user'), dashboardController.userDashboard);


module.exports = router;