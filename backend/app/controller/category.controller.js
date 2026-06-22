const mongoose = require("mongoose");
const Category = require("../models/category");

const httpStatusCode = require("../utils/httpStatusCode");

class CategoryController {
  async createCategory(req, res) {
    try {
      const { name, farmerId } = req.body;
    //   console.log(req.user)

      if (!name) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "All fields are required",
        });
      }

      const existingCategory = await Category.findOne({ name });

      if (existingCategory) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Category already exist",
        });
      }

      const newCategory = await Category({ name, farmerId:req.user.id });

      const result = await newCategory.save();

      if (result) {
        return res.status(httpStatusCode.CREATED).json({
          success: true,
          message: "Category created successfully",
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

  async readAllCategory(req, res) {
    try {
      const allCategory = await Category.find();

      if (allCategory.length === 0) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Category cann't find",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Category get successfully",
        // userdata: req.user,
        data: allCategory,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async readSingleCategory(req, res) {
    try {
      const id = req.params.id;

      const singleCategory = await Category.findById(id);

      if (!singleCategory) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Category not found",
        });
      }

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Category gets successfully",
        data: singleCategory,
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async updateCategory(req, res) {
    try {
      const id = req.params.id;

      const existingCategory = await Category.findById(id);

      if (!existingCategory) {
        return res.status(httpStatusCode.NOT_FOUND).json({
          success: false,
          message: "Category can not find",
        });
      }

      const { name } = req.body;

      const existCategory = await Category.findOne({ name });

      if (existCategory) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Category already exist",
        });
      }

      const updatedCategory = await Category.findByIdAndUpdate(id, req.body, {
        new: true,
      });

      if (updatedCategory) {
        return res.status(httpStatusCode.OK).json({
          success: true,
          message: "Category updated successfully",
          data: updatedCategory,
        });
      }
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }

  async deleteCategory(req, res) {
    try {
      const id = req.params.id;

      console.log(req.params);

      const existingCategory = await Category.findById(id);

      if (!existingCategory) {
        return res.status(httpStatusCode.BAD_REQUEST).json({
          success: false,
          message: "Category cann't find",
        });
      }

      const deleteCategory = await Category.findByIdAndDelete(id);

      return res.status(httpStatusCode.OK).json({
        success: true,
        message: "Category deleted successfully",
      });
    } catch (error) {
      return res.status(httpStatusCode.SERVER_ERROR).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = new CategoryController();
