const express = require('express');
const messageController = require('../controller/message.controller');

const authChek = require('../middleware/authCheck');
const roleCheck = require("../middleware/roleCheck");

const router = express.Router();

/**
 * @swagger
 * /api/message/create:
 *   post:
 *     summary: Create a new message
 *     tags:
 *       - Message
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - senderName
 *               - senderEmail
 *               - subject
 *               - message
 *             properties:
 *               senderName:
 *                 type: string                
 *               senderEmail:
 *                 type: string
 *               subject:
 *                 type: string
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Message sent successfully
 *       400:
 *         description: Bad Request - Missing fields
 *       404:
 *         description: User not found
 *       500:
 *         description: Server error
 */
router.post('/create', authChek, roleCheck('user', 'farmer'), messageController.createMessage);

/**
 * @swagger
 * /api/message/get:
 *   get:
 *     summary: Get all messages
 *     tags:
 *       - Message
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Messages fetched successfully
 *       404:
 *         description: No messages found
 *       500:
 *         description: Server error
 */
router.get('/get', authChek, roleCheck('admin'), messageController.getMessages);

/**
 * @swagger
 * /api/message/{id}:
 *   get:
 *     summary: Get message by ID
 *     tags:
 *       - Message
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Message ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Message fetched successfully
 *       404:
 *         description: Message not found
 *       500:
 *         description: Server error
 */
router.get('/:id', authChek, roleCheck('admin','user'), messageController.getMessageById);

/**
 * @swagger
 * /api/message/{id}:
 *   put:
 *     summary: Update a message (only owner can update)
 *     tags:
 *       - Message
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Message ID
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Only allowed fields can be updated
 *             properties:
 *               subject:
 *                 type: string             
 *               message:
 *                 type: string             
 *     responses:
 *       200:
 *         description: Message updated successfully
 *       400:
 *         description: No valid fields provided
 *       401:
 *         description: Unauthorized (no token or invalid token)
 *       404:
 *         description: Message not found or not owned by user
 *       500:
 *         description: Server error
 */
router.put('/:id', authChek, roleCheck('user'), messageController.updateMessage);

/**
 * @swagger
 * /api/message/{id}/read:
 *   patch:
 *     summary: Mark a message as read
 *     tags:
 *       - Message
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Message ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Message marked as read successfully
 *       404:
 *         description: Message not found
 *       500:
 *         description: Server error
 */
router.patch('/:id/read', authChek, roleCheck('admin'), messageController.markAsRead);

/**
 * @swagger
 * /api/message/{id}:
 *   delete:
 *     summary: Delete a message by ID
 *     tags:
 *       - Message
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: Message ID
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Message deleted successfully
 *       401:
 *         description: Unauthorized (no token or invalid token)
 *       404:
 *         description: Message not found
 *       500:
 *         description: Server error
 */
router.delete('/:id', authChek, roleCheck('user', 'admin'), messageController.deleteMessage);




module.exports = router;