const Product = require("../models/product");
const Category = require("../models/category");

const path = require("path");
const fs = require("fs");

const cloudinary = require("../config/cloudinary");
const httpStatusCode = require("../utils/httpStatusCode");
const mongoose = require("mongoose");

class ProductController {
  async createProduct(req, res) {
    try {
      const {
        name,
        description,
        price,
        categoryId,
        inStock,
        averageRating,
        totalReviews,
      } = req.body;

      const newProduct = await new Product({
        name,
        description,
        price,
        categoryId,
        inStock,
        farmerId: req.user.id,
        averageRating,
        totalReviews,
      });

      if (req.file) {
        newProduct.image = req.file.path;
        newProduct.cloudinaryid = req.file.filename;
      }

      const result = await newProduct.save();

      if (result) {
        return res.status(httpStatusCode.CREATED).json({
          success: true,
          message: "Product created successfully",
          data: result,
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async readAllProducts(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;

      const limit = 10;

      const skip = (page - 1) * limit;

      const allProducts = await Product.aggregate([
        {
          $match: {
            isDelete: false,
          },
        },
        {
          $lookup: {
            from: "categories",
            localField: "categoryId",
            foreignField: "_id",
            as: "categoryList",
          },
        },
        { $unwind: "$categoryList" },
        {
          $lookup: {
            from: "farmers",
            localField: "farmerId",
            foreignField: "_id",
            as: "farmerList",
          },
        },
        { $unwind: "$farmerList" },

        {
          $skip: skip,
        },

        {
          $limit: limit,
        },
      ]);

      console.log("all products", allProducts);

      const totalProducts = await Product.countDocuments({
        isDelete: false,
      });

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Products get successfully",
        userdata: req.user,
        data: allProducts,
        currentPage: page,
        totalPages: Math.ceil(totalProducts / limit),
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async readSingleProduct(req, res) {
    try {
      const id = req.params.id;

      const singleProduct = await Product.findById(id);

      if (!singleProduct) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Product gets successfully",
        data: singleProduct,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async vegetableProduct(req, res) {
    try {
      const products = await Product.aggregate([
        {
          $lookup: {
            from: "categories",
            localField: "categoryId",
            foreignField: "_id",
            as: "categories",
          },
        },
        {
          $unwind: "$categories",
        },

        {
          $match: {
            "categories.name": { $eq: "Vegetables" },
          },
        },
      ]);

      if (products.length == 0) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Product get successfully",
        data: products,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async riceProduct(req, res) {
    try {
      const products = await Product.aggregate([
        {
          $lookup: {
            from: "categories",
            localField: "categoryId",
            foreignField: "_id",
            as: "categories",
          },
        },
        {
          $unwind: "$categories",
        },

        {
          $match: {
            "categories.name": { $eq: "Rice" },
          },
        },
      ]);

      if (products.length == 0) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Product get successfully",
        data: products,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async cropsProduct(req, res) {
    try {
      const products = await Product.aggregate([
        {
          $lookup: {
            from: "categories",
            localField: "categoryId",
            foreignField: "_id",
            as: "Crops",
          },
        },
        {
          $unwind: "$categories",
        },

        {
          $match: {
            "categories.name": { $eq: "Rice" },
          },
        },
      ]);

      if (products.length == 0) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Product get successfully",
        data: products,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async nutsProduct(req, res) {
    try {
      const products = await Product.aggregate([
        {
          $lookup: {
            from: "categories",
            localField: "categoryId",
            foreignField: "_id",
            as: "categories",
          },
        },
        {
          $unwind: "$categories",
        },

        {
          $match: {
            "categories.name": { $eq: "Nuts" },
          },
        },
      ]);

      if (products.length == 0) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Product get successfully",
        data: products,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateProduct(req, res) {
    try {
      const id = req.params.id;

      const existingProduct = await Product.findById(id);

      if (!existingProduct) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      const {
        name,
        description,
        price,
        categoryId,
        inStock,
        farmer,
        averageRating,
        totalReviews,
      } = req.body;

      if (name && name !== "string") {
        existingProduct.name = name;
      }

      if (description && description !== "string") {
        existingProduct.description = description;
      }

      if (price !== undefined && price !== "") {
        existingProduct.price = price;
      }

      if (inStock !== undefined && inStock !== "") {
        existingProduct.inStock = inStock;
      }

      if (categoryId && mongoose.Types.ObjectId.isValid(categoryId)) {
        existingProduct.categoryId = new mongoose.Types.ObjectId(categoryId);
      }

      const updatedProduct = await existingProduct.save();

      if (updatedProduct) {
        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "Product updated successfully",
          data: updatedProduct,
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteProduct(req, res) {
    try {
      const id = req.params.id;

      const existingProduct = await Product.findById(id);

      if (!existingProduct) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Product not found",
        });
      }

      if (existingProduct.cloudinaryId) {
        await cloudinary.uploader.destroy(existingProduct.cloudinaryId);
      }

      const deletedProduct = await Product.findByIdAndDelete(id);

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Product deleted successfully",
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new ProductController();
