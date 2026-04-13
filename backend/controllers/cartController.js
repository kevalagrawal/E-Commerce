const Cart = require('../models/Cart');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
exports.getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = await Cart.create({ user: req.user._id, items: [] });
        }
        res.json({ success: true, cart: cart.items });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Sync user cart (replace entirely or merge)
// @route   POST /api/cart/sync
// @access  Private
exports.syncCart = async (req, res) => {
    try {
        const { items } = req.body;
        
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = await Cart.create({ user: req.user._id, items });
        } else {
            // For simplicity, we just replace the items with the ones sent
            cart.items = items;
            await cart.save();
        }
        res.json({ success: true, cart: cart.items });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
exports.addItem = async (req, res) => {
    try {
        const { id, title, price, thumbnail, category, quantity } = req.body;

        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) {
            cart = await Cart.create({ user: req.user._id, items: [] });
        }

        const itemIndex = cart.items.findIndex(item => item.id === id);

        if (itemIndex > -1) {
            // Item exists, update quantity
            cart.items[itemIndex].quantity += quantity || 1;
        } else {
            // Add new item
            cart.items.push({ id, title, price, thumbnail, category, quantity: quantity || 1 });
        }

        await cart.save();
        res.json({ success: true, cart: cart.items });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update item quantity
// @route   PUT /api/cart/:id
// @access  Private
exports.updateQuantity = async (req, res) => {
    try {
        const { quantity } = req.body;
        const productId = parseInt(req.params.id);

        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

        const itemIndex = cart.items.findIndex(item => item.id === productId);

        if (itemIndex > -1) {
            cart.items[itemIndex].quantity = quantity;
            await cart.save();
        }

        res.json({ success: true, cart: cart.items });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
exports.removeItem = async (req, res) => {
    try {
        const productId = parseInt(req.params.id);

        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

        cart.items = cart.items.filter(item => item.id !== productId);
        await cart.save();

        res.json({ success: true, cart: cart.items });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
exports.clearCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id });
        if (!cart) return res.status(404).json({ success: false, message: 'Cart not found' });

        cart.items = [];
        await cart.save();

        res.json({ success: true, cart: cart.items });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
