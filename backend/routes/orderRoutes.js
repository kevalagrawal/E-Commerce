const express = require('express');
const router = express.Router();
const { createOrder, getMyOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

router.use(protect); // All order routes expect an authenticated user

router.route('/')
    .post(createOrder)
    .get(getMyOrders);

router.put('/:id/status', updateOrderStatus);

module.exports = router;
