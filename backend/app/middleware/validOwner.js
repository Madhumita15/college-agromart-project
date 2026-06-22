const Product = require('../models/product');


const isOwner = async (req, res, next) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
        return res.status(404).json({ message: "Not found" });
    }

    if (product.farmerId.toString() !== req.user.id.toString()) {
        return res.status(403).json({ message: "Not allowed" });
    }

    req.product = product;
    next();
};


module.exports = isOwner;