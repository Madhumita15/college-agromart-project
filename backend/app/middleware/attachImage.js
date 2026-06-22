const Product = require("../models/product");
const cloudinary = require("../config/cloudinary");
const httpStatusCode = require("../utils/httpStatusCode");


const attachImage = async (req, res, next) => {
    try {

        const existingProduct = await Product.findById(req.params.id);

        if (!existingProduct) {
            return res.status(httpStatusCode.NOT_FOUND).json({
                success: false,
                message: "Not found"
            });
        }

        if (req.file) {

            if (existingProduct.cloudinaryId) {
                await cloudinary.uploader.destroy(existingProduct.cloudinaryId);

            }

            existingProduct.image = req.file.path;
            existingProduct.cloudinaryId = req.file.filename;

            await existingProduct.save();
        }

        next();
        
    } catch (error) {

        return res.status(httpStatusCode.SERVER_ERROR).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = attachImage;