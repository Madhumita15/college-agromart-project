const User = require("../models/user");
const Message = require("../models/message");
const authChek = require("../middleware/authCheck");
const roleCheck = require("../middleware/roleCheck");

const httpStatusCode = require("../utils/httpStatusCode");

class MessageController {
    async createMessage(req, res) {
        try {
            const { senderName, senderEmail, subject, message } = req.body;

            if (!senderName || !senderEmail || !subject || !message) {
                return res.status(httpStatusCode.BAD_REQUEST).json({
                    success: false,
                    message: "All fields are required",
                });
            }

            const existUser = await User.find({ email: senderEmail });

            if (existUser.length == 0) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "User doesn't exist",
                });
            }

            const newMessage = await Message.create({
                senderName,
                senderEmail,
                subject,
                message,
                userId: req.user.id
            });

            return res.status(httpStatusCode.CREATED).json({
                success: true,
                message: "Message sent successfully",
                data: newMessage,
            });
        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message,
            });
        }
    }

    async getMessages(req, res) {
        try {
            const messages = await Message.find();

            if (messages.length == 0) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Message not found",
                });
            }

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Messages get successfully",
                data: messages,
            });
        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message,
            });
        }
    }

    async getMessageById(req, res) {
        try {
            const messages = await Message.findById(req.params.id);

            if (!messages) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Message not found",
                });
            }

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Message gets successfully",
                data: messages,
            });
        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message,
            });
        }
    }

    async markAsRead(req, res) {
        try {
            const message = await Message.findByIdAndUpdate(
                req.params.id,
                { isRead: true },
                { new: true },
            );

            if (!message) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Message not found",
                });
            }

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Marked as read",
                data: message,
            });
        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message,
            });
        }
    }

    async updateMessage(req, res) {
        try {
            const userId = req.user.id;
            const userEmail = req.user.email;
            const { id } = req.params;

            const existMessage = await Message.findOne({
                _id: id,
                
            });

            if (!existMessage) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Message not found",
                });
            }

            if (existMessage.userId.toString() !== userId) {
                return res.status(httpStatusCode.UNAUTHORIZED).json({
                    success: false,
                    message: "Not authorized to Update"
                });
            }

            const allowedFields = ["subject", "message"];

            const updates = {};

            const isValid = (value) => {
                return value !== undefined &&
                    value !== null &&
                    value !== "" &&
                    value !== "string";
            };

            allowedFields.forEach((key) => {
                if (isValid(req.body[key])) {
                    updates[key] = req.body[key];
                }
            });

            if (Object.keys(updates).length === 0) {
                return res.status(httpStatusCode.BAD_REQUEST).json({
                    success: false,
                    message: "No valid fields provided for update",
                });
            }

            const message = await Message.findByIdAndUpdate(id, updates, {
                new: true,
            });

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Message updated successfully",
                data: message,
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message,
            });
        }
    }

    async deleteMessage(req, res) {
        try {
           
            const message = await Message.findById(req.params.id);

            if (!message) {
                return res.status(httpStatusCode.NOT_FOUND).json({
                    success: false,
                    message: "Message not found",
                });
            }

            const userId = req.user.id;

            if (message.userId.toString() !== userId) {
                return res.status(httpStatusCode.UNAUTHORIZED).json({
                    success: false,
                    message: "Not authorized"
                });
            }

            const deletemessage = await Message.findByIdAndDelete(req.params.id);

            return res.status(httpStatusCode.OK).json({
                success: true,
                message: "Message deleted successfully",
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message,
            });
        }
    }
}

module.exports = new MessageController();
