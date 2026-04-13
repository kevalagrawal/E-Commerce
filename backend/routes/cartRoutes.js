const express = require('express');
const router = express.Router();
const { getCart, syncCart, addItem, updateQuantity, removeItem, clearCart } = require('../controllers/cartController');
const { protect } = require('../middleware/auth');

router.use(protect); // All cart routes expect a logged in user

router.route('/')
    .get(getCart)
    .post(addItem)
    .delete(clearCart);

router.post('/sync', syncCart);

router.route('/:id')
    .put(updateQuantity)
    .delete(removeItem);

module.exports = router;
