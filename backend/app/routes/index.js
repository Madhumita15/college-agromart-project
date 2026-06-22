const express = require('express');
const productRouter = require('../routes/product');
const categoryRouter = require('../routes/category');
const userRouter = require('../routes/user');
const dashboardRouter = require('../routes/dashboard');
const cartRouter = require('../routes/cart');
const messageRouter = require('../routes/message');
const orderRouter = require('../routes/order');
const wishlistRouter = require('../routes/wishlist');
const reviewRouter = require('../routes/review');


const router = express.Router();

router.use('/api/products', productRouter);

router.use('/api/users', userRouter);

router.use('/api/category', categoryRouter);

router.use('/api/dashboard', dashboardRouter);

router.use('/api/cart', cartRouter);

router.use('/api/message', messageRouter);

router.use('/api/order', orderRouter);

router.use('/api/wishlist', wishlistRouter);

router.use('/api/review', reviewRouter);



module.exports = router;