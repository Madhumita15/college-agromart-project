const mongoose = require('mongoose');

const User = require("../models/user");
const Product = require('../models/product');
const Farmer = require("../models/farmer");
const httpStatusCode = require('../utils/httpStatusCode');
const sendEmail = require("../utils/sendEmail");

const fs = require('fs');
const path = require('path');


const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const cloudinary = require("../config/cloudinary");
const FarmerModel = require('../models/farmer');

class DashboardController {

    async farmerDashboard(req, res) {

        try {

            const farmerId = req.user.id;

            const farmer = await Farmer.findById(farmerId);

            if (!farmer) {
                return res.status(404).json({
                    success: false,
                    message: "Farmer not found"
                });
            }

            if (farmer.status !== "approved") {
                return res.status(403).json({
                    success: false,
                    message: "Your farmer account is not approved yet"
                });
            }


            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 5;
            const skip = (page - 1) * limit;

            const result = await Product.aggregate([
                {
                    $match: {
                        farmerId: new mongoose.Types.ObjectId(farmerId)
                    }
                },
                {
                    $lookup: {
                        from: "farmers",
                        localField: "farmerId",
                        foreignField: "_id",
                        as: "farmer"
                    }
                },
                {
                    $unwind: "$farmer"
                },
                {
                    $facet: {
                        products: [
                            { $skip: skip },
                            { $limit: limit }
                        ],
                        totalProducts: [
                            { $count: "count" }
                        ]
                    }
                }
            ]);

            return res.status(httpStatusCode.OK).json({
                success: true,
                page,
                limit,
                totalProducts: result[0].totalProducts[0]?.count || 0,
                data: result[0].products
            });

        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success: false,
                message: error.message,
            });
        }

    }

    async adminDashboard(req, res) {
        try {

            const page = Number(req.query.page) || 1;
            const limit = Number(req.query.limit) || 5;
            const skip = (page - 1) * limit;

            const totalUser = await User.find({ role: "user" })
            const totalPendingFarmer = await FarmerModel.find({ status: "pending" });
            const totalFarmer = await FarmerModel.find()
            


            const products = await Product.aggregate([
                {
                    $lookup: {
                        from: "farmers",
                        localField: "farmerId",
                        foreignField: "_id",
                        as: "farmer"
                    }
                },
                {
                    $unwind: "$farmer"
                },
                {
                    $project: {
                        name: 1,
                        price: 1,
                        image: 1,
                        averageRating: 1,
                        totalReviews: 1,
                        farmerName: "$farmer.name",
                        farmerEmail: "$farmer.email"
                    }
                },
                {
                    $skip: skip
                },
                {
                    $limit: limit
                }
            ]);

            const totalProducts = await Product.countDocuments();

            return res.status(200).json({
                success: true,
                data: {
                    totalUsers: totalUser,
                    totalFarmers: totalFarmer,
                    pendingFarmers: totalPendingFarmer,
                    totalProducts,
                    products
                }
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    async userDashboard(req, res) {
        try {

            const page = Number(req.query.page) || 2;
            const limit = Number(req.query.limit) || 2;

            const skip = (page - 1) * limit;

            const products = await Product.aggregate([
                {
                    $lookup: {
                        from: "farmers",
                        localField: "farmerId",
                        foreignField: "_id",
                        as: "farmer"
                    }
                },
                {
                    $unwind: "$farmer"
                },
                {
                    $project: {
                        name: 1,
                        price: 1,
                        image: 1,
                        averageRating: 1,
                        totalReviews: 1,
                        farmerName: "$farmer.name",
                        farmerEmail: "$farmer.email"
                    }
                },
                {
                    $skip: skip
                },
                {
                    $limit: limit
                }
            ]);

            const totalProducts = await Product.countDocuments();

            return res.status(200).json({
                success: true,
                data: {
                    userDetails: req.user,
                    totalProducts,
                    products
                }
            });

        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

}


module.exports = new DashboardController();
